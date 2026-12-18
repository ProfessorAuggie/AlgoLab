import { course, topics, index, lessonUrl, topicById } from './course.js'
import { result, status, positions, daily, dateStamp, done, logResult } from './records.js'
import { icon, escape as h } from './art.js'
import { diagram } from './diagram.js'
import { matchesLesson } from './translate.js'

const stamp = n => String(n).padStart(2,'0')
export function codeBlock(item,line=0) {
  return `<pre class="source" dir="ltr"><code>${item.code.map((s,i)=>
    `<span class="${line===i+1?'lit':''}"><i>${i+1}</i>${h(s)}</span>`).join('')}</code></pre>`
}
export function costs(item,t) {
  return `<div class="costs">${icon('clock',16)} ${t.time} <b dir="ltr" lang="en">${h(item.time)}</b>
    ${icon('layers',16)} ${t.space} <b dir="ltr" lang="en">${h(item.space)}</b></div>`
}
function choose(names, t, value) {
  return `<select aria-label="${t.topics}" id="group"><option value="all">${t.all}</option>`+
    topics.map((topic,i) => `<option value="${topic.id}" ${value===topic.id?'selected':''}>${names[i]}</option>`).join('')+'</select>'
}
function shuffle(items) {
  const list = items.slice()
  for (let i=list.length-1;i>0;i--) {
    const n = Math.floor(Math.random()*(i+1))
    ;[list[i],list[n]] = [list[n],list[i]]
  }
  return list
}
function questions(group, mode, first) {
  const items=topicById(group)?.items || course
  const round = shuffle(items.filter(item=>item!==first))
  if(first) round.unshift(first)
  return round.slice(0,5).map(item=>{
    const [question,answer,b,c,why]=item.quiz
    if (mode==='challenges') return {item, prompt:question, correct:answer, opts:shuffle([answer,b,c]), why}
    const choices = shuffle(topics[item.topic].items.filter(x=>x!==item)).slice(0,3)
    return {item, prompt:item.summary, correct:item.title,
      opts:shuffle([item,...choices].map(x=>x.title)), why:item.steps[0][1]}
  })
}

export function quiz(root, mode, start, t, names, localize) {
  let first = index.get(start)
  let group = first ? topics[first.topic].id : (topicById(start)?.id || 'all')
  let questionsList=questions(group,mode,first)
  let at=0, score=0, selected=null
  function render() {
    const q=questionsList[at], n=questionsList.length, last=at===n-1
    const answered=selected!==null, right=selected===q.correct
    const best=result(mode,group)
    const challenge=mode==='challenges'
    root.innerHTML=`<div class="wrap focused">
      <div class="titlebar"><h1>${t[mode]}</h1>${choose(names,t,group)}</div>
      <section class="surface attempt">
        <div class="quiz-status"><strong>${t.round} ${at+1} / ${n}</strong><span>${t.score} <b>${score} / ${n}</b></span></div>
        <div class="meter"><span style="width:${100*(at+Number(answered))/n}%"></span></div>
        <div class="quiz-copy">
        <p class="eyebrow">${challenge? `<span data-translate>${h(q.item.title)}</span>` : t.which}</p>
        <h2 data-translate>${h(q.prompt)}</h2></div>
        ${challenge?'':diagram(q.item.steps[0][2],q.item.id)}
        <div class="choices">${q.opts.map((o,i)=>`<button data-option="${i}" ${answered?'disabled':''} class="${!answered?'':o===q.correct?'right':selected===o?'wrong':''}"><b>${'ABCD'[i]}</b><span data-translate>${h(o)}</span>${answered && (o===q.correct || selected===o)?icon(o===q.correct?'check':'x'):''}</button>`).join('')}</div>
        ${!answered?'':`<div class="response" role="status"><strong>${right?t.correct:t.incorrect}</strong>
          <p data-translate>${h(q.why)}</p><a href="${lessonUrl(q.item,positions.get(q.item.id))}">${t.lesson} · <span data-translate>${h(q.item.title)}</span> ${icon('right',15)}</a></div>
          <div class="actions">${last?`<b>${t.completedRound} · ${score} / ${n}</b><button class="btn" id="retry">${t.retry}</button>`:''}<button class="btn primary" id="advance">${t.next} ${last?t.round:''} ${icon('right',16)}</button></div>`}
      </section>
      <div class="quiz-foot">${t.best} · ${best.rounds?best.best+' / '+best.total:'—'} &nbsp; ${t.round} × ${best.rounds}</div>
    </div>`
    root.querySelector('#group').onchange = e=>{
      group=e.target.value
      first=null
      renew()
    }
    if(!answered) {
      root.querySelectorAll('[data-option]').forEach(btn=>btn.onclick=()=>{
        if(selected!==null) return
        selected=q.opts[Number(btn.dataset.option)]
        if (selected===q.correct) score++
        if (last) logResult(mode,group,score,n)
        render()
        root.querySelector('#advance').focus({preventScroll:true})
        root.querySelector('.actions').scrollIntoView({block:'nearest'})
      })
    } else {
      root.querySelector('#advance').onclick=()=>{
        if(last) return renew()
        at++
        selected=null
        render()
        window.scrollTo(0,0)
      }
      if(last) root.querySelector('#retry').onclick=()=>renew(true)
    }
    localize()
  }
  function renew(retry=false) {
    questionsList=retry?questionsList.map(q=>({...q,opts:shuffle(q.opts)})):questions(group,mode,first)
    at=score=0
    selected=null
    render()
    window.scrollTo(0,0)
  }
  render()
}

export function library(root,progress,t,names,resetDialog,localize) {
  let group='all', filter='all', week=false, query=''
  const states=['done','active','new']
  const percent=Math.round(100*done.size/course.length)
  const filters=()=>`<div class="states">${states.map(key=>
    `<button data-state="${key}" aria-pressed="${filter===key}"><i class="${key}"></i>${t[key]} <strong>${course.filter(item=>status(item)===key).length}</strong></button>`).join('')}</div>`
  function chart() {
    const data = week ? Array.from({length:7},(_,i)=>{
      const d=new Date()
      d.setDate(d.getDate()+i-6)
      return {label:d.toLocaleDateString(document.documentElement.lang,{weekday:'short'}),name:d.toLocaleDateString(),n:daily.get(dateStamp(d)) || 0}
    }):topics.map(({items,i,id})=>({label:stamp(i+1),name:names[i],id,
      n:items.filter(x=>status(x)==='done').length,
      started:items.filter(x=>status(x)==='active').length, total:items.length}))
    const max=Math.max(1,...data.map(d=>d.total||d.n))
    return `<div class="titlebar"><h2>${t.course}</h2><div class="switch">
      <button data-time="topic" aria-pressed="${!week}">${t.byTopic}</button><button data-time="week" aria-pressed="${week}">${t.week}</button>
      </div></div><div class="barplot">${data.map(d=>{
      const hint = d.name+' · '+t.done+' '+d.n+(week?'':' / '+d.total+' · '+t.active+' '+d.started)
      return `<button ${week?'disabled':`data-group="${d.id}" aria-pressed="${group===d.id}"`} title="${h(hint)}" aria-label="${h(hint)}">
        <b>${d.n}</b><div class="column" style="height:${100*(d.total||max)/max}%">
        <div class="done" style="height:${100*d.n/(d.total||max)}%"></div>${week?'':`<div class="active" style="height:${100*d.started/d.total}%"></div>`}</div><small>${d.label}</small></button>`
    }).join('')}</div>`
  }
  root.innerHTML=`<div class="wrap">
    <div class="titlebar"><h1>${progress?t.progress:t.reference}</h1>
    <button class="btn" id="action">${icon(progress?'reset':'print',17)}${progress?t.reset:t.print}</button></div>
    ${progress?`<div class="dashboard">
      <div class="surface completion">
      <div class="dial" style="--value:${percent}%"><div><b>${percent}%</b><small>${done.size} / ${course.length}</small></div></div>
      <div id="legend"></div></div>
      <section class="surface charts"></section></div>
      <div class="scores">${['practice','challenges'].map(key=>{
        const score=result(key)
        return `<a class="surface" href="#/${key}">${icon(key==='practice'?'pulse':'flag')}<strong>${t[key]}</strong><span>${t.best} · ${score.rounds?score.best+' / '+score.total:'—'} &nbsp; ${t.round} × ${score.rounds}</span>${icon('right')}</a>`
      }).join('')}</div>`:''}
      <div class="tools">${choose(names,t,group)}<label class="query">${icon('search',18)}<input type="search" id="filter" placeholder="${t.search}" aria-label="${t.search}"></label><b id="count"></b></div>
      <div id="library"></div></div>`
  const $ = s=>root.querySelector(s)
  function draw(){
    if(progress) {
      $('#legend').innerHTML=filters()
      $('.charts').innerHTML=chart()
      root.querySelectorAll('[data-state]').forEach(b=>b.onclick=()=>{filter=filter===b.dataset.state?'all':b.dataset.state;draw()})
      root.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{group=group===b.dataset.group?'all':b.dataset.group;draw()})
      root.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{week=b.dataset.time==='week';draw()})
    }
    $('#group').value=group
    let count=0
    $('#library').innerHTML=topics.map(({id,i,items})=>{
      if(group!=='all' && id!==group) return ''
      const matches=items.filter(item=>(filter==='all'||status(item)===filter) &&
        matchesLesson(item,names,query))
      if (!matches.length) return ''
      count+=matches.length
      return `<section class="surface sheets"><h2>${stamp(i+1)} &nbsp;${names[i]}</h2>${matches.map(item=>{
        const state=status(item), href=lessonUrl(item,positions.get(item.id))
        return progress ? `<a class="history" href="${href}"><i class="${state}"></i><strong data-translate>${h(item.title)}</strong>
          <small>${t[state]} ${state==='active'?(positions.get(item.id)+1)+'/'+item.steps.length:''}</small>${icon('chevron',16)}</a>`:
          `<details><summary><b data-translate>${h(item.title)}</b>${icon('expand',17)}</summary>
            <p data-translate>${h(item.summary)}</p>${costs(item,t)}${codeBlock(item)}
            <a class="text-link" href="${href}">${t.lesson} ${icon('right',16)}</a></details>`
      }).join('')}</section>`
    }).join('') || `<p class="empty">${t.noResults}</p>`
    $('#count').textContent=count+' / '+course.length
    localize()
  }
  $('#group').onchange=e=>{group=e.target.value;draw()}
  $('#filter').oninput=e=>{query=e.target.value.toLowerCase().trim();draw()}
  $('#action').onclick = progress?resetDialog:()=>{
    const closed=[...root.querySelectorAll('details:not([open])')]
    closed.forEach(el=>el.open=true)
    window.addEventListener('afterprint',()=>closed.forEach(el=>el.open=false),{once:true})
    window.print()
  }
  draw()
}

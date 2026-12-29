import { course, topics, index, lessonUrl, topicById } from './course.js'
import { canRead } from './access.js'
import { result, status, positions, daily, dateStamp, done, logResult } from './records.js'
import { icon, escape as h } from './art.js'
import { diagram } from './diagram.js'
import { insights } from './insights.js'
import { matchesLesson } from './translate.js'

const stamp = n => String(n).padStart(2,'0')
function highlight(source) {
  return h(source).replace(/\b(if|else|for|in|to|while|do|return|break|continue|then|repeat|until|true|false|null|and|or)\b/g,
    '<em>$1</em>')
}
export function codeBlock(item,line=0) {
  return `<pre class="source" dir="ltr"><code>${item.code.map((s,i)=>
    `<span class="${line===i+1?'lit':''}"><i>${i+1}</i><bdi dir="ltr">${highlight(s)}</bdi></span>`).join('')}</code></pre>`
}
export function costs(item,t) {
  return `<div class="costs">${icon('clock',16)} ${t.time} <b dir="ltr" lang="en">${h(item.time)}</b>
    ${icon('layers',16)} ${t.space} <b dir="ltr" lang="en">${h(item.space)}</b></div>`
}
const studyTopics = () => topics.filter(topic=>canRead(topic.i))
function choose(names, t, value, groups=studyTopics()) {
  return `<select aria-label="${t.topics}" id="group"><option value="all">${t.all}</option>`+
    groups.map(topic => `<option value="${topic.id}" ${value===topic.id?'selected':''}>${names[topic.i]}</option>`).join('')+'</select>'
}
const studyIcons={practice:'pulse',challenges:'flag',progress:'chart',reference:'file'}
// Mixed and topic-specific rounds are saved separately. Compare fractions
// because some topics contain only four lessons.
export function roundResults(mode, group) {
  if (group!=='all') return result(mode,group)
  let best=result(mode,'all')
  let rounds=best.rounds
  for (const {id} of topics) {
    const current=result(mode,id)
    rounds+=current.rounds
    if (!current.rounds) continue
    const delta=current.best*best.total - best.best*current.total
    if (!best.rounds || delta>0 || (delta===0 && current.total>best.total)) best=current
  }
  return {...best,rounds}
}
function studyHeading(key,t,controls) {
  return `<div class="titlebar"><h1>${icon(studyIcons[key],28)}${t[key]}</h1>${controls}</div>`
}
function shuffle(items) {
  const list = items.slice()
  for (let i=list.length-1;i>0;i--) {
    const n = Math.floor(Math.random()*(i+1))
    ;[list[i],list[n]] = [list[n],list[i]]
  }
  return list
}
export function questions(group, mode, first, allowed=canRead) {
  const items=(topicById(group)?.items || course).filter(item=>allowed(item.topic))
  const round = shuffle(items.filter(item=>item!==first))
  if(items.includes(first)) round.unshift(first)
  return round.slice(0,5).map(item=>{
    const [question,answer,b,c,why]=item.quiz
    if (mode==='challenges') return {item, prompt:question, correct:answer, opts:shuffle([answer,b,c]), why}
    const choices = shuffle(topics[item.topic].items.filter(x=>x!==item)).slice(0,3)
    return {item, prompt:item.summary, correct:item.title,
      opts:shuffle([item,...choices].map(x=>x.title)), why:insights[item.id]}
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
    const best=roundResults(mode,group)
    const challenge=mode==='challenges'
    root.innerHTML=`<div class="wrap study ${mode}">
      ${studyHeading(mode,t,choose(names,t,group))}
      <section class="surface attempt">
        <div class="quiz-status"><strong>${t.round} ${at+1} / ${n}</strong><span>${t.score} <b>${score} / ${n}</b></span></div>
        <div class="meter" aria-hidden="true">${questionsList.map((item,i)=>
          `<span class="${i<at || (i===at && answered)?'scored':i===at?'current':''}"></span>`).join('')}</div>
        <p class="quiz-label">${challenge? `<span data-translate>${h(q.item.title)}</span>` : t.which}</p>
        <div class="quiz-copy">
        ${challenge?'':`<div class="quiz-scene">${diagram(q.item.steps[0][2],q.item.id)}</div>`}
        <h2 data-translate>${h(q.prompt)}</h2></div>
        <div class="choices">${q.opts.map((o,i)=>`<button data-option="${i}" ${answered?'disabled':''} class="${!answered?'':o===q.correct?'right':selected===o?'wrong':''}"><b>${'ABCD'[i]}</b><span data-translate>${h(o)}</span>${answered && (o===q.correct || selected===o)?icon(o===q.correct?'check':'x'):''}</button>`).join('')}</div>
        ${!answered?'':`<div class="response" role="status">
          <strong class="${right?'correct':'incorrect'}">${icon(right?'check':'info',18)}${right?t.correct:t.incorrect}</strong>
          <p data-translate>${h(q.why)}</p></div>
          <div class="actions">
          <a class="review" href="${lessonUrl(q.item,positions.get(q.item.id))}">${icon('book',16)} <span data-translate>${h(q.item.title)}</span></a>
          ${last?`<b>${t.completedRound} · ${score} / ${n}</b><button class="btn" id="retry">${t.retry}</button>`:''}
          <button class="btn primary" id="advance">${t.next} ${last?t.round:''} ${icon('right',16)}</button></div>`}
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

function totals(items) {
  const counts = {done:0,active:0,new:0}
  for (const item of items) counts[status(item)]++
  return counts
}

function scores(t, group) {
  return ['practice','challenges'].map(key=>{
    const score=roundResults(key,group)
    const best=score.rounds ? score.best+' / '+score.total : '—'
    return `<a class="surface" href="#/${key}${group==='all'?'':'/'+group}">
      <strong>${icon(studyIcons[key],18)}${t[key]}</strong>
      <b>${best}</b><small>${t.best} &nbsp; · &nbsp; ${t.round} × ${score.rounds}</small>
      <div class="study-track"><div style="width:${score.total ? 100*score.best/score.total : 0}%"></div></div>
    </a>`
  }).join('')
}

function weeklyCounts() {
  const locale=document.documentElement.lang
  return Array.from({length:7},(_,i)=>{
    const day=new Date()
    day.setDate(day.getDate()+i-6)
    return {
      label:day.toLocaleDateString(locale,{weekday:'short'}),
      name:day.toLocaleDateString(locale,{month:'long',day:'numeric'}),
      done:daily.get(dateStamp(day)) || 0
    }
  })
}

export function library(root,progress,t,names,resetDialog,localize) {
  let group='all', filter='all', week=false, query=''
  // Keep previous progress visible. Only render printable content for accessible lessons.
  const groups=progress ? topics : studyTopics()
  const lessonCount=groups.reduce((count,topic)=>count+topic.items.length,0)
  const states=['done','active','new']
  const overall=totals(course)
  const summary=topics.map(({id,i,items})=>({
    id, name:names[i],label:stamp(i+1),total:items.length,...totals(items)
  }))
  const percent=100*overall.done/course.length
  const started=100*(overall.done+overall.active)/course.length
  const action=`<button class="btn" id="action">${icon(progress?'reset':'print',17)}${progress?t.reset:t.print}</button>`
  root.innerHTML=`<div class="wrap study ${progress?'progress-view':'sheets-view'}">
    ${studyHeading(progress?'progress':'reference',t,action)}
    ${progress?'':'<p class="tools" data-translate>Review these extra examples or open a lesson for the animated walkthrough.</p>'}
    ${progress?`<div class="dashboard">
      <section class="surface completion">
        <h2>${t.untitled}</h2>
        <div class="dial" style="--value:${percent}%;--started:${started}%"><div><b>${Math.round(percent)}%</b><small>${overall.done} / ${course.length}</small></div></div>
        <div class="states" id="legend">${states.map(key=>
          `<button data-state="${key}" aria-pressed="false"><i class="${key}"></i>${t[key]} <strong>${overall[key]}</strong></button>`).join('')}</div>
      </section>
      <section class="surface charts">
        <div class="titlebar"><h2>${t.course}</h2><div class="switch">
          <button data-time="topic" aria-pressed="true">${t.byTopic}</button>
          <button data-time="week" aria-pressed="false">${t.week}</button>
        </div></div>
        <div class="barplot"></div><div class="chart-caption"></div>
      </section></div><div class="scores"></div>`:''}
      <div class="tools"><label class="query">${icon('search',18)}<input type="search" id="filter" placeholder="${t.search}" aria-label="${t.search}"></label>
        ${choose(names,t,group,groups)}
        ${progress?`<select id="state" aria-label="${h(t.progress)}">
          <option value="all">${document.documentElement.lang==='en'?'All lessons':t.course}</option>
          ${states.map(key=>`<option value="${key}">${t[key]}</option>`).join('')}</select>`:''}
        <b id="count" aria-live="polite"></b></div>
      <div id="library"></div></div>`
  const $ = s=>root.querySelector(s)

  function drawChart() {
    const rows=week?weeklyCounts():summary
    const max=Math.max(1,...rows.map(row=>week?row.done:row.total))
    const plot=$('.barplot')
    const counts=row=>week?`${t.done} ${row.done}`:`${t.done} ${row.done}/${row.total} · ${t.active} ${row.active}`
    let current=week?6:Math.max(0,rows.findIndex(row=>row.id===group))
    function caption(i) {
      const row=rows[i]
      $('.chart-caption').innerHTML=`<strong>${week?'':row.label+' · '}${h(row.name)}</strong><span>${counts(row)}</span>`
    }
    plot.classList.toggle('week',week)
    plot.innerHTML=rows.map(row=>{
      // Each block represents one lesson. Daily columns use a continuous scale.
      const segments=week?'<i class="done"></i>':states.map(state=>`<i class="${state}"></i>`.repeat(row[state])).join('')
      const size=100*(week?row.done:row.total)/max
      return `<button ${week?'':`data-group="${row.id}" aria-pressed="${row.id===group}"`} aria-label="${h(row.name+' · '+counts(row))}">
        <b>${row.done}</b><span class="column" style="height:${size}%">${segments}</span><small>${row.label}</small></button>`
    }).join('')
    const buttons=plot.querySelectorAll('button')
    buttons.forEach((button,i)=>{
      button.onpointerenter=button.onfocus=()=>caption(i)
      button.onblur=()=>caption(current)
      button.onclick=()=>{
        if(week) {
          current=i
          buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
        } else {
          group=group===rows[i].id?'all':rows[i].id
          current=group==='all'?0:i
          draw()
        }
        caption(i)
      }
    })
    plot.onpointerleave=()=>caption(current)
    caption(current)
  }
  function draw() {
    if(progress) {
      $('#state').value=filter
      root.querySelectorAll('#legend [data-state]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.state))
      root.querySelectorAll('.barplot [data-group]').forEach(b=>b.setAttribute('aria-pressed',group===b.dataset.group))
      $('.scores').innerHTML=scores(t,group)
    }
    $('#group').value=group
    let count=0
    $('#library').innerHTML=groups.map(({id,i,items})=>{
      if(group!=='all' && id!==group) return ''
      const matches=items.filter(item=>(filter==='all'||status(item)===filter) && matchesLesson(item,names,query))
      if (!matches.length) return ''
      count+=matches.length
      const {done,total}=summary[i]
      return `<section class="surface sheets"><h2><span>${stamp(i+1)}</span>${names[i]}
        ${progress?`<small><span class="study-track"><span style="width:${100*done/total}%"></span></span>${done} / ${total}</small>`:''}
      </h2>${matches.map(item=>{
        const state=status(item), href=lessonUrl(item,positions.get(item.id))
        const locked=!canRead(item.topic)
        return progress ? `<a class="history" href="${href}" ${locked?'aria-description="Sign in to open this lesson"':''}><i class="${state}"></i><strong data-translate>${h(item.title)}</strong>
          <small>${t[state]} ${state==='active'?(positions.get(item.id)+1)+'/'+(item.frameCount ?? item.steps.length):''}</small>${icon(locked?'lock':'chevron',16)}</a>`:
          `<article class="study-entry">
            <div class="study-title"><h3 data-translate>${h(item.title)}</h3>
              <a class="text-link" href="${href}">${t.lesson} ${icon('right',16)}</a></div>
            <p data-translate>${h(item.summary)}</p>
            ${costs(item,t)}
            <details><summary>${icon('expand',16)}${t.code}</summary>${codeBlock(item)}</details>
          </article>`
      }).join('')}</section>`
    }).join('') || `<p class="empty">${t.noResults}</p>`
    $('#count').textContent=count+' / '+lessonCount
    localize()
  }
  if(progress) {
    root.querySelectorAll('#legend [data-state]').forEach(b=>b.onclick=()=>{
      filter=filter===b.dataset.state?'all':b.dataset.state
      draw()
    })
    $('#state').onchange=e=>{filter=e.target.value; draw()}
    const periods=root.querySelectorAll('.charts [data-time]')
    periods.forEach(b=>b.onclick=()=>{
      week=b.dataset.time==='week'
      periods.forEach(toggle=>toggle.setAttribute('aria-pressed',toggle===b))
      drawChart()
    })
    drawChart()
  }
  $('#group').onchange=e=>{
    group=e.target.value
    if(progress && !week) drawChart()
    draw()
  }
  $('#filter').oninput=e=>{query=e.target.value.toLowerCase().trim();draw()}
  $('#action').onclick = progress?resetDialog:()=>{
    const closed=[...root.querySelectorAll('#library details:not([open])')]
    closed.forEach(el=>el.open=true)
    window.addEventListener('afterprint',()=>closed.forEach(el=>el.open=false),{once:true})
    window.print()
  }
  draw()
}

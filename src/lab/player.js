import { lessonEngine } from './access.js'
import {course, topics, lessonUrl} from './course.js'
import {escape as h, icon} from './art.js'
import {showDiagram, parseRows} from './diagram.js'
import {insights} from './insights.js'
import {examples} from './examples.js'
import {done} from './records.js'
import {codeBlock} from './study.js'
import hindi from './hindi.js'

// The six additional lessons use the same cards and step controls as the
// other lessons. Their scenes still read the DSAlgo Lab diagram notation.
function extraLesson(item, engine, language, speed) {
  return {
    id:item.id,
    title:language==='hi'?hindi[item.id][0]:item.title,
    cards:[engine.textCard, engine.codeCard(item.code.join('\n')),engine.valueCard('Current values')],
    steps:item.steps.map(([label,body,state,line])=>({
      label:h(label), body:[h(body)], lines:[line], state,
      note:{title:'Key idea',text:h(insights[item.id])},
      facts:{
        rows:parseRows(state).map(({label,items})=>({
          label:h(label),active:items.some(i=>i.state==='focus'),
          chips:items.map(i=>({text:h(i.text)}))
        })),
        note:item.time+' time · '+item.space+' space'
      }
    })),
    createScene(stage) {
      stage.classList.add('extra-scene')
      return {show(state){showDiagram(stage,state,item.id,speed())}}
    }
  }
}

function addExample(rail,item,example,t) {
  const details=document.createElement('details')
  details.className='card example'
  details.innerHTML=`<summary>${h(example.title)}</summary><div class="sample"></div>`
  rail.append(details)
  const sample=details.querySelector('.sample')
  function draw(k) {
    const [heading,body,data,line]=example.steps[k]
    sample.innerHTML=`<h3>${h(heading)}</h3><p>${h(body)}</p><div class="sample-field"></div>
      ${codeBlock(example,line)}
      <div class="sample-controls"><button class="btn" ${k===0?'disabled':''}>${t.previous}</button>
      <span>${k+1} / ${example.steps.length}</span>
      <button class="btn btn--primary" ${k===example.steps.length-1?'disabled':''}>${t.next}</button></div>`
    showDiagram(sample.querySelector('.sample-field'),data,'example-'+item.id,2400)
    sample.querySelector('button').onclick=()=>draw(k-1)
    sample.querySelector('button:last-child').onclick=()=>draw(k+1)
  }
  details.ontoggle=()=>{if(details.open&&!sample.children.length)draw(0)}
}

// The earlier walkthrough uses different inputs and step counts. Keep its
// position independent so exploring it never changes the main bookmark.
function addWorkedExample(rail,item,t,stop) {
  const trigger=document.createElement('button')
  trigger.className='btn worked-trigger'
  trigger.setAttribute('aria-haspopup','dialog')
  trigger.innerHTML=icon('layers',18)+'<span lang="en">Worked example</span>'+icon('diagonal',16)
  const dialog=document.createElement('dialog')
  dialog.className='worked'
  dialog.setAttribute('aria-labelledby','worked-title')
  rail.append(trigger,dialog)
  let frame=0
  function draw(index) {
    if(index<0 || index>=item.steps.length)return
    frame=index
    const [heading,body,data,line]=item.steps[index]
    const find=selector=>dialog.querySelector(selector)
    showDiagram(find('.sample-field'),data,item.id,2400)
    find('h3').textContent=heading
    find('p').textContent=body
    find('.sample-controls span').textContent=(index+1)+' / '+item.steps.length
    find('[data-prev]').disabled=index===0
    find('[data-next]').disabled=index===item.steps.length-1
    find('.source .lit')?.classList.remove('lit')
    find('.source span:nth-child('+line+')').classList.add('lit')
    find('.worked-body').scrollTop=0
  }
  trigger.onclick=()=>{
    stop()
    if(!dialog.children.length) {
      dialog.innerHTML=`<header><h2 lang="en" id="worked-title">${h(item.title)}</h2>
          <button class="btn" aria-label="${h(t.close)}" autofocus>${icon('x',18)}</button></header>
        <section class="worked-body sample" lang="en" dir="ltr">
          <div class="sample-field"></div>
          <article aria-live="polite"><h3></h3><p></p>${codeBlock(item)}</article>
        </section>
        <footer class="sample-controls">
          <button class="btn" data-prev>${t.previous}</button>
          <span dir="ltr"></span><button class="btn btn--primary" data-next>${t.next}</button>
        </footer>`
      dialog.querySelector('header button').onclick=()=>dialog.close()
      dialog.querySelector('[data-prev]').onclick=()=>draw(frame-1)
      dialog.querySelector('[data-next]').onclick=()=>draw(frame+1)
      dialog.onkeydown=e=>{
        e.stopPropagation()
        if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
          e.preventDefault()
          draw(frame+(e.key==='ArrowRight'?1:-1))
        }
      }
      draw(0)
    }
    dialog.showModal()
  }
}

function stylesheet(root,url) {
  return new Promise((resolve,reject)=>{
    const link=document.createElement('link')
    link.rel='stylesheet'
    link.href=url
    link.onload=resolve
    link.onerror=()=>reject(new Error('Could not load '+url))
    root.append(link)
  })
}

let speed=2400
export function mountLesson(host,item,initial,{lang,t,names,onStep}) {
  const root=host.attachShadow({mode:'open'})
  const find=selector=>root.querySelector(selector)
  const topic=topics[item.topic]
  const position=topic.items.indexOf(item)
  const next=course[course.indexOf(item)+1] || course[0]
  let frame=initial, timer, observer, scene, lesson, engine, cards=[], destroyed=false
  const current=()=>!destroyed && host.isConnected
  const context={
    get lesson(){return lesson},
    get scene(){return scene},
    go:i=>go(i),
    next:()=>go(frame+1),
    back:()=>go(frame-1),
    open:()=>{location.hash=lessonUrl(next)},
    nextLesson:()=>({lesson:{id:next.id,title:engine.translate(next.title)},wrapped:next===course[0]})
  }
  function setPlaying(active) {
    const play=find('#play')
    if(!play)return
    play.title=active?t.pause:t.play
    play.setAttribute('aria-label',play.title)
    play.innerHTML=icon(active?'pause':'play',17)
  }
  function stop(){
    clearTimeout(timer)
    timer=null
    setPlaying(false)
  }
  function play(){
    clearTimeout(timer)
    timer=setTimeout(()=>go(frame+1,true),speed)
    setPlaying(true)
  }
  function toggle(){
    if(!scene)return
    if(timer)return stop()
    if(frame===lesson.steps.length-1)go(0)
    play()
  }
  function go(i,automatic=false,first=false) {
    if(!scene || !current())return
    if(!automatic)stop()
    if(i<0 || i>=lesson.steps.length)return
    frame=i
    scene.show(lesson.steps[i].state,{intro:first})
    engine.highlight(find('.steps'),i,{instant:first})
    for(const card of cards)card.update(i)
    onStep(i,automatic)
    if(i===lesson.steps.length-1 || first){
      find('.chapter-icon').innerHTML=engine.stairs({
        count:topic.items.length,current:position,done:topic.items.map(entry=>done.has(entry.id))
      })
    }
    if(i===lesson.steps.length-1)stop()
    else if(automatic)play()
  }
  function destroy(){
    destroyed=true
    stop()
    observer?.disconnect()
    cards.forEach(card=>card.destroy?.())
    scene?.destroy?.()
  }
  async function start() {
    const resources = Promise.all([
      stylesheet(root,'./assets/style.css'),
      stylesheet(root,'./lab/diagram.css'),
      stylesheet(root,'./lab/player.css')
    ])
    async function prepare() {
      engine=await lessonEngine(item,lang)
      if(current())await engine.prepareLesson(item.id,lang)
    }
    await resources
    try {await prepare()}
    catch(error){
      if(!current())return
      if(lang==='en')throw error
      lang='en'
      await prepare()
    }
    if(!current())return
    const primary=engine.selectLesson(item.id,lang)
    lesson=primary || extraLesson(item,engine,lang,()=>speed)
    if(lesson.steps.length!==item.frameCount)throw new Error('Unexpected walkthrough length for '+item.id)
    const content=document.createElement('div')
    content.className='workspace'
    content.innerHTML=`
      <article class="card lesson">
        <header class="lesson__head">
          <h1>${h(lesson.title)}</h1>
          <a class="trail" href="#/lessons/${topic.id}">
            <span class="trail__text">
              <span class="trail__chapter"><span class="trail__num">${String(topic.i+1).padStart(2,'0')}</span>${h(names[item.topic])}</span>
              <span class="trail__lesson eyebrow">${t.lesson} ${position+1} / ${topic.items.length}</span>
            </span>
            <span class="chapter-icon" aria-hidden="true"></span>
          </a>
        </header>
        <section class="panel system-view" aria-label="${h(engine.translate('Diagram'))}">
          <div class="system-view__stage" id="field" dir="ltr"></div>
        </section>
        <section class="panel steps">${engine.timeline(lesson.steps)}</section>
      </article>
      <aside class="rail"></aside>`
    root.append(content)
    document.title=lesson.title+' · DSAlgo Lab'
    const steps=find('.steps'),rail=find('.rail')
    const tools=document.createElement('div')
    tools.className='playback'
    tools.innerHTML=`<button id="restart" type="button" aria-label="${h(t.restart)}" title="${h(t.restart)}">${icon('reset',17)}</button>
      <button type="button" id="play"></button>
      <select id="speed" aria-label="Playback speed" dir="ltr">${[4800,2400,1200,600].map(ms=>
        `<option value="${ms}" ${ms===speed?'selected':''}>${2400/ms}×</option>`).join('')}</select>`
    find('.steps__keys').remove()
    find('.steps__head').append(tools)
    find('#restart').onclick=()=>go(0)
    find('#play').onclick=toggle
    find('#speed').onchange=e=>{speed=Number(e.target.value); if(timer)play()}
    steps.onclick=e=>{
      const step=e.target.closest('[data-step]')
      if(step)go(Number(step.dataset.step))
      const control=e.target.closest('[data-scroll]')
      if(control){
        const tape=find('.steps__rail')
        tape.scrollBy({left:Number(control.dataset.scroll)*Math.max(140,tape.clientWidth-150),
          behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
      }
    }
    steps.addEventListener('scroll',()=>engine.scrollButtons(steps),true)
    observer=new ResizeObserver(()=>{if(current())engine.scrollButtons(steps)})
    observer.observe(steps)
    scene=lesson.createScene(find('#field'))
    cards=lesson.cards.map(make=>make(context))
    rail.append(...cards.map(card=>card.el))
    rail.insertAdjacentHTML('beforeend',`<a class="study-link" href="#/challenges/${item.id}">${icon('trophy',18)}${t.challenges}${icon('right',16)}</a>`)
    if(primary)addWorkedExample(rail,item,t,stop)
    const example=examples.get(item.id)
    if(example)addExample(rail,item,example,t)
    go(initial,false,true)
    host.removeAttribute('aria-busy')
  }
  start().catch(error=>{
    if(!current())return
    console.error(error)
    destroy()
    host.removeAttribute('aria-busy')
    root.innerHTML='<p role="alert">This lesson could not load. <button>Try again</button></p>'
    find('button').onclick=()=>location.reload()
  })
  return {move:delta=>go(frame+delta),toggle,stop,destroy}
}

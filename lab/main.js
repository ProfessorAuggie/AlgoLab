import { examples } from './examples.js'
import { miniature } from './miniatures.js'
import { mountSort } from './sort-demo.js'
import { insights } from './insights.js'
import { outline, bindOutline, refreshOutline, revealCurrent } from './outline.js'
import { course, topics, index, lessonUrl, topicById } from './course.js'
import { languageMenu, searchMenu, confirmReset, popup, dismiss } from './menus.js'
import { visit, stepIndex, done, positions, last, save, setting, watch, reset } from './records.js'
import { icon, escape as h, network } from './art.js'
import { showDiagram, parseRows, growthSeries } from './diagram.js'
import { library, quiz, codeBlock, costs } from './study.js'
import { words, languages } from './languages.js'
import { topicNames } from './topicNames.js'
import { setLocale, translateVisible, startTranslation, enabled } from './translate.js'

const $ = selector=>document.querySelector(selector)
const main=$('#body')
const mast=$('#mast')
const doc=document.documentElement
const system=matchMedia('(prefers-color-scheme: dark)')
const parts = () => location.hash.replace(/^#\/?/,'').split('/')
const num = n=>String(n).padStart(2,'0')
const browserLocale = new Intl.Locale(navigator.language).maximize()
let lang = setting('lang') || (browserLocale.language === 'zh'
  ? (browserLocale.script === 'Hant' ? 'zh-Hant' : 'zh-Hans')
  : browserLocale.language)
if (!Object.hasOwn(languages,lang)) lang = 'en'
let t,names, timer=0, delay=2400, target=6
const keys = ['course','practice','reference','challenges','progress']
const routes = ['lessons','practice','cheatsheets','challenges','progress']
const icons = ['book','code','file','trophy','chart']
const brand = `<a class="identity" href="#/"><img src="./lab/mark.svg" width="34" height="34" alt="">
  <span>DSAlgo <b>Lab</b><small lang="en">By Vaibhav Kushwaha</small></span></a>`
let disposeDemo, demo=0
const rail = $('#rail')
new ResizeObserver(()=>doc.style.setProperty('--bar-height',mast.offsetHeight+'px')).observe(mast)

function button(key, label, action, extra='') {
  return `<button type="button" class="square ${extra}" id="${action}" aria-label="${h(label)}" title="${h(label)}">${icon(key,20)}</button>`
}
function chooseLanguage(locale) {
  save('lang',locale)
  lang=locale
  dismiss()
  stop()
  render()
}
function openSearch() {
  stop()
  searchMenu(t,names)
  translateVisible()
}
function applyMode(mode) {
  doc.dataset.mode=mode
  $('[name="theme-color"]').content=getComputedStyle(doc).getPropertyValue('--page').trim()
  const theme=$('#theme')
  if(theme) {
    theme.innerHTML=icon(mode==='dark'?'sun':'moon')
    theme.setAttribute('aria-pressed',String(mode==='dark'))
  }
}
system.addEventListener('change',e=>{
  if (!setting('theme')) applyMode(e.matches?'dark':'light')
})

function shell(section, sub) {
  setLocale(lang)
  doc.lang=lang
  doc.dir=['he','ar'].includes(lang)?'rtl':'ltr'
  t=words(lang)
  names=topicNames(lang)
  mast.classList.toggle('localized',lang!=='en')
  const current = index.has(section) ? 'lessons' : section
  document.body.dataset.view = index.has(section)?'lesson':routes.includes(current)?current:'home'
  const links = keys.map((key,i)=>`<a href="#/${routes[i]}" ${current===routes[i]?'aria-current="page"':''}>
     ${icon(icons[i],18)}<span>${key==='course' && lang==='en'?'Learn':t[key]}</span></a>`).join('')
  mast.innerHTML=`<div class="wrap bar"><button id="menu" class="square" type="button" aria-haspopup="dialog" aria-controls="dialog"
    aria-label="${lang==='en'?'Open navigation':h(t.course)}" title="${lang==='en'?'Open navigation':h(t.course)}">${icon('menu',20)}</button>${brand}
    <nav>${links}</nav>
    <div class="utilities">
    <button type="button" id="search" aria-label="${h(t.search)} (Ctrl K)" title="${h(t.search)} (Ctrl K)">
      ${icon('search',18)}<span>${lang==='en'?'Search topics, algorithms…':h(t.search)}</span></button>
    <button id="language" title="${t.language}" aria-label="${t.language}">${icon('globe',16)} <span>${lang.slice(0,2).toUpperCase()}</span>${icon('expand',13)}</button>
    <button type="button" class="square projects-trigger" popovertarget="projects-list" title="Projects" aria-label="Projects">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/></svg>
      <span>Projects</span>
    </button>
    <div id="projects-list" popover="auto" role="navigation" aria-label="All projects" lang="en" dir="ltr">
      <strong>Projects</strong>
      <a href="https://algohub-auggie.vercel.app/"><span>AlgoHub<small>Explore the collection</small></span><b aria-hidden="true">→</b></a>
      <div aria-current="true"><span>DSAlgo Lab<small>Learn data structures</small></span><b>Current</b></div>
      <a href="https://codenerve.vercel.app/"><span>CodeNerve<small>Practice coding problems</small></span><b aria-hidden="true">→</b></a>
      <a href="https://algonerve.vercel.app/"><span>AlgoNerve<small>Visualize algorithms</small></span><b aria-hidden="true">→</b></a>
    </div>
    ${button('moon',t.theme,'theme')}
    </div></div>
    ${lang!=='en' && !enabled() ? `<div class="notice"><span lang="en">English · ${course.length} lessons</span><button id="translate">${t.translation} ${icon('down',14)}</button></div>`:''}`
  $('#end').innerHTML=`<div class="wrap foot">
    <span>DSAlgo Lab <i>•</i> <span lang="en">A project by <strong>Vaibhav Kushwaha</strong> <a class="rights" href="./LICENSE.txt" aria-label="Copyright notice">©</a></span></span>
    <a href="#/progress">${t.progress} · ${done.size} / ${course.length}${icon('right',16)}</a>
    <nav lang="en" dir="ltr" aria-label="Other projects">
      <a href="https://algohub-auggie.vercel.app/">AlgoHub</a>
      <a href="https://codenerve.vercel.app/">CodeNerve</a>
      <a href="https://algonerve.vercel.app/">AlgoNerve</a>
    </nav>
  </div>`
  rail.innerHTML=document.body.dataset.view==='home'?'':outline(section,sub,names,t)
  bindOutline(rail,names)
  applyMode(doc.dataset.mode)
  $('#theme').onclick=()=>{
    const next=doc.dataset.mode==='light'?'dark':'light'
    save('theme',next)
    applyMode(next)
  }
  $('#language').onclick=()=>{
    stop()
    languageMenu(lang,t,chooseLanguage)
  }
  $('#menu').onclick=()=>{
    stop()
    const start=last ?? course[0]
    const home=document.body.dataset.view==='home'
    popup('DSAlgo Lab',`
      <nav class="stacked">
        <a href="#/" ${home?'aria-current="page"':''}>${icon('home',18)}<span>${h(t.home)}</span></a>
        ${links}
      </nav>
      <a class="panel-resume" href="${lessonUrl(start,positions.get(start.id))}">
        ${icon('play',18)}<span><small>${last?t.resume:t.start} · ${t.step} ${(positions.get(start.id)??0)+1}</small>
        <strong data-translate>${h(start.title)}</strong></span>${icon('right',17)}
      </a>
      ${outline(section,sub,names,t)}`,t)
    bindOutline($('#dialog'),names)
    translateVisible()
  }
  $('#search').onclick=openSearch
  if($('#translate')) $('#translate').onclick=async e=>{
    const btn=e.currentTarget
    btn.textContent=t.translating
    btn.disabled=true
    try {
      if(await startTranslation()){ $('.notice')?.remove();return }
    } catch { /* Unsupported language, denied download or unavailable model. */ }
    if(btn.isConnected) btn.parentElement.textContent=t.unavailable
  }
}

function hero() {
  const title=lang==='en'?`Data structures<br>&amp; algorithms,<br><em>step by step.<svg aria-hidden="true" viewBox="0 0 400 19" preserveAspectRatio="none"><path d="M4 15Q158 -5 396 12Q384 15 333 14Q180 5 6 19Z"/></svg></em>`:h(t.headline)
  const start=last ?? course[0]
  const intro=lang==='en'?`Explore ${course.length} interactive lessons with visual walkthroughs, pseudocode, and practice questions.`:h(t.intro)
  return `<section class="hero">
    <div class="welcome">
      <h1>${title}</h1>
      <p>${intro}</p>
      <div class="actions"><a class="btn primary hero-btn" href="${lessonUrl(start,positions.get(start.id))}">${last?t.resume:t.start} ${icon('right',19)}</a>
        <button id="browse" class="btn">${lang==='en'?'Browse chapters':t.browse} ${icon('down',18)}</button></div>
    </div>
    <div class="demos">
      <div id="sort-demo"></div>
      <div class="map-wrap" hidden>
        <div id="network">${network(target)}</div>
        <a class="map-link" href="#/shortest-paths/1"><span data-translate>${h(index.get('shortest-paths').title)}</span> ${icon('chevron',14)}</a>
      </div>
      <div class="demo-selector">
        <button data-demo="0" aria-label="${h(index.get('simple-sorts').title)}" title="${h(index.get('simple-sorts').title)}"></button>
        <button data-demo="1" aria-label="${h(index.get('shortest-paths').title)}" title="${h(index.get('shortest-paths').title)}"></button>
      </div>
      <button id="switch-demo" aria-label="${t.next}" title="${t.next}">${icon('chevron',20)}</button>
    </div>
  </section>`
}
function bindDemos() {
  $('#browse').onclick=()=>$('#topics').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  const sort=$('#sort-demo'), map=$('.map-wrap'), wrap=$('#network')
  const switchTo=i=>{
    demo=i
    sort.hidden=demo===1
    map.hidden=demo===0
    if(!sort.hidden && !disposeDemo) disposeDemo=mountSort(sort,t)
    for (const button of main.querySelectorAll('[data-demo]')) {
      button.setAttribute('aria-pressed',String(Number(button.dataset.demo)===demo))
    }
    const title=$('[data-demo="'+(1-demo)+'"]').title
    $('#switch-demo').title=title
    $('#switch-demo').setAttribute('aria-label',title)
  }
  for (const btn of main.querySelectorAll('[data-demo]')) btn.onclick=()=>switchTo(Number(btn.dataset.demo))
  $('#switch-demo').onclick=()=>switchTo(1-demo)
  switchTo(demo)
  const update=e=>{
    const node=e.target.closest('[data-dest]')
    if (!node) return
    target = Number(node.dataset.dest)
    wrap.innerHTML=network(target)
    if(e.type==='keydown') wrap.querySelector('[data-dest="'+target+'"]').focus()
  }
  wrap.onclick=update
  wrap.onkeydown=e=>{ if(['Enter',' '].includes(e.key)){e.preventDefault();update(e)} }
}


function catalogue(home) {
  const layout=setting('layout')==='list'?'list':'grid'
  main.innerHTML=`<div class="wrap catalogue">${home?hero():''}
    <section id="topics">
      <div class="titlebar"><div><h${home?2:1}>${home?(lang==='en'?'Course chapters':t.topics):t.course} <small>${home?topics.length:course.length}</small></h${home?2:1}></div>
        <div class="topic-tools">
          <div class="switch">${button('grid',t.grid,'grid')}${button('list',t.list,'list')}</div></div></div>
      <div id="catalog" class="${layout}">${topics.map(({items,i,symbol,id})=>{
        const n=items.filter(item=>done.has(item.id)).length
        return `<a class="topic" href="#/lessons/${id}">
          <div class="tile"><small>${num(i+1)}</small>${miniature(symbol)}</div>
          <div class="topic-text"><strong>${h(names[i])}</strong>
            <span>${n?n+' / ':''}${items.length} ${t.course.toLocaleLowerCase(lang)}</span></div>
          ${icon(n===items.length?'check':'diagonal',18)}
          ${n?`<i style="width:${100*n/items.length}%"></i>`:''}
        </a>`
      }).join('')}</div>
    </section></div>`
  if(home) {
    bindDemos()
    for (const link of main.querySelectorAll('.topic')) {
      link.setAttribute('aria-haspopup','dialog')
      link.onclick=e=>{
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        chapterDialog(topicById(link.hash.split('/').at(-1)))
      }
    }
  }
  const setLayout=value=>{
    $('#catalog').className=value
    for(const mode of ['grid','list']) $('#'+mode).setAttribute('aria-pressed',String(mode===value))
  }
  setLayout(layout)
  for(const mode of ['grid','list']) $('#'+mode).onclick=()=>{save('layout',mode); setLayout(mode)}
}
function chapterDialog(topic) {
  const {i,items,symbol,id}=topic
  const count=items.filter(item=>done.has(item.id)).length
  popup(names[i],`<section class="chapter-picker">
      <div class="chapter-summary">${miniature(symbol)}
        <div><strong>${num(i+1)} / ${topics.length}</strong>
        <p>${t.done} · ${count} / ${items.length}</p></div></div>
      <div class="syllabus">${items.map((item,k)=>`<a href="${lessonUrl(item,positions.get(item.id))}">
        <b>${done.has(item.id)?icon('check',17):num(k+1)}</b>
        <span data-translate>${h(item.title)}</span>${icon('chevron',16)}
      </a>`).join('')}</div>
      <div class="actions"><a class="btn" href="#/practice/${id}">${icon('code',17)}${t.practice}</a>
        <a class="btn primary" href="#/challenges/${id}">${icon('trophy',17)}${t.challenges}</a></div>
    </section>`,t)
  translateVisible()
}

function topicPage(topic) {
  const {i, items, symbol,id}=topic
  main.innerHTML=`<div class="wrap focused">
    <a href="#/lessons" class="backlink">${icon('left',16)} ${t.course}</a>
    <div class="topic-intro"><div><div class="eyebrow">${num(i+1)} / ${topics.length}</div><h1>${h(names[i])}</h1><p>${items.length} ${t.course.toLocaleLowerCase(lang)}</p></div>${miniature(symbol)}</div>
    <section class="surface syllabus">${items.map((item,j)=>
      `<a href="${lessonUrl(item,positions.get(item.id))}"><b>${done.has(item.id)?icon('check',20):num(j+1)}</b><div><h3 data-translate>${h(item.title)}</h3><p data-translate>${h(item.summary)}</p></div>${icon('chevron',18)}</a>`).join('')}</section>
    <div class="actions"><a class="btn" href="#/practice/${id}">${icon('pulse')} ${t.practice}</a><a class="btn primary" href="#/challenges/${id}">${icon('flag')} ${t.challenges}</a></div>
  </div>`
}

function stop() {
  clearTimeout(timer)
  timer=0
  if($('#play')) {
    $('#play').innerHTML=icon('play',17)
    $('#play').setAttribute('aria-label',t.play)
    $('#play').title=t.play
  }
}
function go(item,i,auto=false) {
  if(!auto) stop()
  if(i<0 || i>=item.steps.length) return

  const url=lessonUrl(item,i)
  if(location.hash!==url) {
    if(auto) history.replaceState(null,'',url)
    else history.pushState(null,'',url)
  }
  showFrame(item,i)
}
function autoplay(item,i) {
  clearTimeout(timer)
  timer=setTimeout(()=>go(item,i+1,true),delay)
  $('#play').innerHTML=icon('pause',17)
  $('#play').setAttribute('aria-label',t.pause)
  $('#play').title=t.pause
}
function frameTable(data,id) {
  const rows=parseRows(data)
  if(id==='big-o') {
    const {n,series}=growthSeries(rows[0])
    return `<h2><span data-translate>Steps for</span> n = ${n}</h2><dl>${series.map(([label,name,count])=>
      `<div><dt dir="ltr">${label} <small data-translate>${name}</small></dt><dd><b>${count}</b></dd></div>`
    ).join('')}</dl>`
  }
  return `<h2 data-translate>Current values</h2><dl>${rows.map(({label,items})=>
    `<div><dt data-translate>${h(label)}</dt><dd dir="ltr">${items.map(({text,state})=>
      `<b class="${state}">${h(text)}</b>`).join('')}</dd></div>`
  ).join('')}</dl>`
}
function showFrame(item,i) {
  visit(item,i)
  const [name, explanation,data,line]=item.steps[i]
  const lastStep = i===item.steps.length-1
  const next = course[course.indexOf(item)+1]
  const field=$('#field')
  const codePanel=$('.coding')
  const anchored=matchMedia('(max-width:799px)').matches && field.getBoundingClientRect().top<=0 &&
    codePanel.getBoundingClientRect().top<innerHeight-64
  const before=anchored?codePanel.getBoundingClientRect().top:0
  showDiagram(field,data,item.id,delay)
  $('#values').innerHTML=frameTable(data,item.id)
  const counter=`${t.step} ${i+1} / ${item.steps.length}`
  $('#step-count').textContent=counter
  $('#narration').innerHTML=`<div class="eyebrow"><span>${counter}</span><span class="step-line">${icon('code',14)} ${line}</span></div>
    <h2 data-translate>${h(name)}</h2><p data-translate>${h(explanation)}</p>${item.id==='big-o'&&i===0?'<p data-translate>Each cube stands for one operation. Watch the four platforms as the collection grows from two recordings to eight.</p>':''}`
  $('#previous').disabled=i===0
  $('#previous').title=t.previous
  const forward=$('#next')
  const title=lastStep?next?.title:item.steps[i+1][0]
  const label=lastStep?(next?t.nextLesson:t.progress):t.next
  forward.title=title || label
  forward.innerHTML=`<span>${label}${title?`<span class="upcoming"> · <span data-translate>${h(title)}</span></span>`:''}</span>`+icon('right',16)
  forward.onclick=()=>{
    if(lastStep) location.hash=next?lessonUrl(next):'#/progress'
    else go(item,i+1)
  }
  refreshOutline(item,i)
  selectStep(i)
  $('#previous').onclick=()=>go(item,i-1)
  $('#restart').onclick=()=>go(item,0)
  $('#play').onclick=()=>{
    if(timer) return stop()
    if(lastStep) go(item,0)
    autoplay(item,lastStep?0:i)
  }
  $('#speed').onchange=e=>{
    delay=Number(e.target.value)
    if(timer) autoplay(item,i)
  }
  if(lastStep) stop()
  else if(timer) autoplay(item,i)
  const code=$('.coding .source')
  const rows=code.querySelectorAll('span')
  rows.forEach((row,k)=>row.classList.toggle('lit',k===line-1))
  const active=rows[line-1]
  if (active) code.scrollTop=active.offsetTop-code.clientHeight/2+active.offsetHeight/2
  if(anchored) window.scrollBy(0,codePanel.getBoundingClientRect().top-before)
  $('#end [href="#/progress"]').innerHTML=t.progress+' · '+done.size+' / '+course.length+icon('right',16)
  translateVisible()
}
function lesson(item,raw) {
  const topic=topics[item.topic]
  const requested = Number(raw)-1
  const i=Number.isInteger(requested)?stepIndex(item,requested):positions.get(item.id)||0
  if(location.hash!==lessonUrl(item,i)) history.replaceState(null,'',lessonUrl(item,i))
  const chapter=topic.items.indexOf(item)+1
  main.innerHTML=`<article class="lesson">
    <section class="surface experiment">
      <header class="lesson-intro">
        <h1 data-translate>${h(item.title)}</h1>
        <a href="#/lessons/${topic.id}">
          <span><strong><b>${num(topic.i+1)}</b> ${h(names[item.topic])}</strong>
            <small>${t.lesson} ${chapter} / ${topic.items.length}</small></span>
          ${miniature(topic.symbol)}
        </a>
      </header>
      <div id="field"></div>
      <div class="steps">
        <div class="toolbar">
          <strong>${lang==='en'?'In this lesson':t.lesson}</strong>
          <span class="shortcut"><kbd>←</kbd><kbd>→</kbd></span>
          <span id="step-count"></span>
          ${button('reset',t.restart,'restart')}${button('play',t.play,'play')}
          <select aria-label="Playback speed" dir="ltr" id="speed">${[4800,2400,1200,600].map(n=>`<option value="${n}" ${delay===n?'selected':''}>${2400/n}×</option>`).join('')}</select>
        </div>
        <div class="step-strip">
          ${button('chevron',t.previous,'earlier')}
          <div id="timeline" dir="ltr">${item.steps.map(([title],k)=>
            `<div class="step-mark"><button aria-label="${t.step} ${k+1} · ${h(title)}" title="${h(title)}" data-k="${k}">${k+1}</button><span data-translate>${h(title)}</span></div>`
          ).join('')}</div>
          ${button('chevron',t.next,'later')}
        </div>
      </div>
    </section>
    <section class="surface guidance">
      <div id="narration" aria-live="polite"></div>
      <div class="insight">${icon('bulb',19)}
        <div><strong>${lang==='en'?'Key idea':t.untitled}</strong><p data-translate>${h(insights[item.id])}</p></div>
      </div>
      <div class="frame-actions"><button class="btn" id="previous">${icon('left',16)} <span>${lang==='en'?'Back':t.previous}</span></button>
        <button class="btn primary" id="next"></button></div>
    </section>
    <aside class="lesson-notes">
      <section class="surface coding"><h2>${icon('code',18)}${t.code}</h2>${codeBlock(item)}</section>
      <section id="values" class="surface"></section>
      <section class="surface explanation"><h2>${icon('info',18)}${t.untitled}</h2>
        <p data-translate>${h(item.summary)}</p>${costs(item,t)}</section>
      <a class="challenge" href="#/challenges/${item.id}">${icon('trophy',18)}${t.challenges} ${icon('right',17)}</a>
    </aside>
  </article>`
  const example=examples.get(item.id)
  if(example) {
    const details=document.createElement('details')
    details.className='surface example'
    const title=example.title
    details.innerHTML=`<summary data-translate>${h(title)}</summary><div class="sample"></div>`
    $('.lesson-notes').append(details)
    const sample=details.querySelector('.sample')
    const draw=k=>{
      const [heading,body,data,line]=example.steps[k]
      sample.innerHTML=`<h3 data-translate>${h(heading)}</h3><p data-translate>${h(body)}</p>
        <div class="sample-field"></div>${codeBlock(example,line)}
        <div class="actions"><button class="btn" ${k===0?'disabled':''}>${t.previous}</button>
        <span>${k+1} / ${example.steps.length}</span>
        <button class="btn primary" ${k===example.steps.length-1?'disabled':''}>${t.next}</button></div>`
      showDiagram(sample.querySelector('.sample-field'),data,'example-'+item.id,delay)
      const activeLine=sample.querySelector('.lit')
      sample.querySelector('pre').scrollTop=activeLine.offsetTop-80
      sample.querySelector('button').onclick=()=>draw(k-1)
      sample.querySelector('button:last-child').onclick=()=>draw(k+1)
      translateVisible()
    }
    details.ontoggle=()=>{if(details.open&&!sample.children.length) draw(0)}
  }
  const tape=$('#timeline')
  const scrollSteps=dir=>tape.scrollBy({left:dir*tape.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  $('#earlier').onclick=()=>scrollSteps(-1)
  $('#later').onclick=()=>scrollSteps(1)
  tape.onscroll=updateScrollButtons
  tape.onclick=e=>{
    const btn=e.target.closest('.step-mark')?.querySelector('button')
    if(btn) go(item,Number(btn.dataset.k))
  }
  showFrame(item,i)
}
function updateScrollButtons() {
  const tape=$('#timeline')
  if(!tape) return
  $('#earlier').disabled=tape.scrollLeft<=1
  $('#later').disabled=tape.scrollLeft+tape.clientWidth>=tape.scrollWidth-1
}
function selectStep(i) {
  const tape=$('#timeline')
  const active=tape.children[i]
  for (const [k,btn] of tape.querySelectorAll('button').entries()) {
    if(i===k) btn.setAttribute('aria-current','step')
    else btn.removeAttribute('aria-current')
    btn.classList.toggle('passed',k<i)
  }
  if(active.offsetLeft<tape.scrollLeft || active.offsetLeft+active.offsetWidth>tape.scrollLeft+tape.clientWidth)
    tape.scrollLeft=active.offsetLeft+(active.offsetWidth-tape.clientWidth)/2
  updateScrollButtons()
}
window.addEventListener('resize',()=>{
  const step=$('#timeline [aria-current]')
  if(step) selectStep(Number(step.dataset.k))
  revealCurrent(rail)
})


function resetDialog() {
  confirmReset(t,()=>{reset();render()})
}
function render() {
  const [section,sub]=parts()
  if ($('#dialog').open) dismiss()
  disposeDemo?.()
  disposeDemo=null
  shell(section,sub)
  const item=index.get(section)
  if (item) lesson(item,sub)
  else if (['practice','challenges'].includes(section)) quiz(main,section,sub,t,names,translateVisible)
  else if (['cheatsheets','progress'].includes(section)) library(main,section==='progress',t,names,resetDialog,translateVisible)
  else if (section==='lessons') {
    const topic=topicById(sub)
    if(topic) topicPage(topic)
    else catalogue(false)
  } else {
    if(section) history.replaceState(null,'','#/')
    catalogue(true)
  }
  document.title=(item?.title || main.querySelector('h1')?.innerText.replace(/\s+/g,' ') || t.home)+' · DSAlgo Lab'
  translateVisible()
}
window.addEventListener('hashchange',()=>{
  stop()
  render()
  window.scrollTo(0,0)
})
window.addEventListener('keydown',e=>{
  if (e.defaultPrevented || $('#dialog').open) return
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k') {
    e.preventDefault()
    openSearch()
    return
  }
  if(e.target.closest('#mast,#rail,#end,.example')) return
  if(e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea') || !$('#timeline')) return
  const item=index.get(parts()[0]), i=Number(parts()[1])-1
  if(e.key==='ArrowLeft') go(item,i-1)
  else if(e.key==='ArrowRight') go(item,i+1)
  else if(e.key===' ' && !e.target.closest('button,a,summary')) $('#play').click()
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
watch(()=>{
  if(!['practice','challenges'].includes(parts()[0]) && !index.has(parts()[0]) && !$('#dialog').open) render()
})
render()

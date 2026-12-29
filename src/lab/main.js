import { canRead, guestChapters, isFree } from './access.js'
import { supabaseUrl } from './config.js'
import { mountLesson } from './player.js'
import { miniature } from './miniatures.js'
import { mountSort } from './sort-demo.js'
import { outline, bindOutline, refreshOutline, revealCurrent } from './outline.js'
import { course, topics, index, lessonUrl, topicById } from './course.js'
import { languageMenu, searchMenu, confirmReset, popup, dismiss } from './menus.js'
import { visit, stepIndex, done, positions, last, save, setting, watch, reset } from './records.js'
import { icon, escape as h, network } from './art.js'
import { library, quiz } from './study.js'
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
let t,names, player, target=6
const keys = ['course','practice','reference','challenges','progress']
const routes = ['lessons','practice','cheatsheets','challenges','progress']
const icons = ['book','code','file','trophy','chart']
const brand = `<a class="identity" href="#/"><img src="./lab/mark.svg" width="34" height="34" alt="">
  <span>DSAlgo <b>Lab</b></span></a>`
let disposeDemo, demo=0, account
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
  const stage=$('#walkthrough')
  if(stage) stage.dataset.mode=mode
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
    ${lang!=='en' && !enabled() && !index.has(section) ? `<div class="notice"><span lang="en">English · ${course.length} lessons</span><button id="translate">${t.translation} ${icon('down',14)}</button></div>`:''}`
  $('#end').innerHTML=`<div class="wrap foot">
    <span>DSAlgo Lab</span>
    <a href="#/progress">${t.progress} · ${done.size} / ${course.length}${icon('right',16)}</a>
    <nav lang="en" dir="ltr" aria-label="Other projects">
      <a href="https://algohub-auggie.vercel.app/">AlgoHub</a>
      <a href="https://codenerve.vercel.app/">CodeNerve</a>
      <a href="https://algonerve.vercel.app/">AlgoNerve</a>
    </nav>
  </div>`
  rail.innerHTML=document.body.dataset.view==='home'?'':outline(section,sub,names,t)
  bindOutline(rail,names)
  applyMode(['light','dark'].includes(setting('theme'))?setting('theme'):doc.dataset.mode)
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
    const start=last && canRead(last.topic) ? last : course[0]
    const home=document.body.dataset.view==='home'
    popup('DSAlgo Lab',`
      <nav class="stacked">
        <a href="#/" ${home?'aria-current="page"':''}>${icon('home',18)}<span>${h(t.home)}</span></a>
        ${links}
      </nav>
      <a class="panel-resume" href="${lessonUrl(start,positions.get(start.id))}">
        ${icon('play',18)}<span><small>${start===last?t.resume:t.start} · ${t.step} ${(positions.get(start.id)??0)+1}</small>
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
  const start=last && canRead(last.topic) ? last : course[0]
  const intro=lang==='en'?`Explore ${course.length} interactive lessons with visual walkthroughs, pseudocode, and practice questions.`:h(t.intro)
  return `<section class="hero">
    <div class="welcome">
      <h1>${title}</h1>
      <p>${intro}</p>
      <div class="actions"><a class="btn primary hero-btn" href="${lessonUrl(start,positions.get(start.id))}">${start===last?t.resume:t.start} ${icon('right',19)}</a>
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
      ${canRead(guestChapters)?'':`<p class="access-note" lang="en">${icon('book',17)}
        <span>${account?.courseState()==='failed'?'Full course unavailable. Open a locked chapter to retry.':
            account?.signedIn()?'Checking course access…':'The first two chapters are open to everyone. Sign in for the full course.'}</span></p>`}
      <div id="catalog" class="${layout}">${topics.map(({items,i,symbol,id})=>{
        const n=items.filter(item=>done.has(item.id)).length
        const locked=!canRead(i)
        return `<a class="topic" ${locked?'data-locked':''} href="#/lessons/${id}">
          <div class="tile"><small>${num(i+1)}</small>${miniature(symbol)}</div>
          <div class="topic-text"><strong>${h(names[i])}</strong>
            <span>${n?n+' / ':''}${items.length} ${t.course.toLocaleLowerCase(lang)}</span></div>
          ${icon(locked?'lock':n===items.length?'check':'diagonal',18)}
          ${n?`<i style="width:${100*n/items.length}%"></i>`:''}
        </a>`
      }).join('')}</div>
    </section></div>`
  if(home) {
    bindDemos()
    for (const link of main.querySelectorAll('.topic:not([data-locked])')) {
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
  player?.stop()
}
function lesson(item,raw) {
  const requested=Number(raw)-1
  const step=Number.isInteger(requested)?stepIndex(item,requested):positions.get(item.id)||0
  if(location.hash!==lessonUrl(item,step)) history.replaceState(null,'',lessonUrl(item,step))
  main.innerHTML='<div id="walkthrough" aria-busy="true"></div>'
  const host=$('#walkthrough')
  host.dataset.mode=doc.dataset.mode
  player=mountLesson(host,item,step,{lang,t,names,onStep(i,auto){
    const url=lessonUrl(item,i)
    if(location.hash!==url) {
      if(auto) history.replaceState(null,'',url)
      else history.pushState(null,'',url)
    }
    visit(item,i)
    refreshOutline(item,i)
    $('#end [href="#/progress"]').innerHTML=t.progress+' · '+done.size+' / '+course.length+icon('right',16)
  }})
}
window.addEventListener('resize',()=>revealCurrent(rail))

function restrictedTopic(section,sub) {
  const target=index.get(section) || (['practice','challenges'].includes(section) && index.get(sub))
  const topic=target ? topics[target.topic] :
    (['lessons','practice','challenges','cheatsheets'].includes(section) && topicById(sub))
  if(topic && !canRead(topic.i)) return topic
}
function lockedPage(topic,item) {
  document.body.dataset.view='locked'
  const state=account?.courseState()
  const loading=state==='loading', failed=state==='failed'
  const note=loading?'Checking your course access…':failed?
    'We couldn’t load the full course. Check your connection and try again.':
    `Sign in to unlock chapters ${guestChapters+1}–${topics.length}, including their practice questions and cheatsheets.`
  main.innerHTML=`<div class="wrap">
    <a class="backlink" href="#/lessons">${icon('left',16)} ${t.course}</a>
    <section class="surface chapter-gate">
      <div class="gate-visual">${miniature(topic.symbol)}<span>${icon('lock',22)}</span></div>
      <p class="gate-chapter">${item?num(topic.i+1)+' · '+h(names[topic.i]):`Chapter ${num(topic.i+1)} · ${topic.items.length} lessons`}</p>
      <h1 ${item?'data-translate':''}>${h(item?.title||names[topic.i])}</h1>
      <p lang="en" role="status">${note}</p>
      <div class="actions" lang="en">
        ${!loading && account?`<button class="btn primary" id="unlock">${icon(failed?'reset':'account',18)} ${failed?'Try again':'Sign in to unlock'}</button>`:''}
        <a class="btn" href="${lessonUrl(course[0])}">Start chapter 1 ${icon('right',16)}</a>
      </div>
    </section>
    <nav class="free-topics" aria-label="Free chapters">
      ${topics.filter(t=>isFree(t.i)).map(t=>`<a href="#/lessons/${t.id}">${num(t.i+1)} · ${h(names[t.i])} ${icon('chevron',14)}</a>`).join('')}
    </nav>
  </div>`
  const button=$('#unlock')
  if(button)button.onclick=failed?account.retryCourse:account.open
}

function resetDialog() {
  const copy=account?.signedIn()
    ? {...t, confirm:'Clear lessons, saved steps and quiz scores from this account on all devices? Guest progress will stay on this device.'}
    : t
  confirmReset(copy,()=>{reset();render()})
}
function render() {
  player?.destroy()
  player=null
  const [section,sub]=parts()
  if ($('#dialog').open) dismiss()
  disposeDemo?.()
  disposeDemo=null
  shell(section,sub)
  const item=index.get(section)
  const locked=restrictedTopic(section,sub)
  if (locked) lockedPage(locked,item)
  else if (item) lesson(item,sub)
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
  account?.mount()
  document.title=(item?.title || main.querySelector('h1')?.innerText.replace(/\s+/g,' ') || t.home)+' · DSAlgo Lab'
  translateVisible()
}
window.addEventListener('hashchange',()=>{
  stop()
  render()
  window.scrollTo(0,0)
})
window.addEventListener('keydown',e=>{
  if (e.defaultPrevented || $('dialog[open]')) return
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k') {
    e.preventDefault()
    openSearch()
    return
  }
  const origin=e.composedPath()[0]
  if(!player || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('#mast,#rail,#end') ||
    origin.closest('select,input,textarea,details')) return
  if(e.key==='ArrowLeft') player.move(-1)
  else if(e.key==='ArrowRight') player.move(1)
  else if(e.key===' ' && !origin.closest('button,a,summary')) player.toggle()
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
let refreshAfterDialog=false
$('#dialog').addEventListener('close',()=>{
  if(refreshAfterDialog){
    refreshAfterDialog=false
    refreshRecords()
  }
})
function refreshRecords(switched=false) {
  const [section,sub]=parts()
  if(!switched && $('#dialog').open){
    refreshAfterDialog=true
    return
  }
  if(switched && $('#dialog').open)dismiss()
  // Keep the current frame intact. Reopening it would record the former
  // learner's position in the new account. Preserve an active quiz on sync.
  if((player && index.has(section) && canRead(index.get(section).topic)) ||
    (!switched && ['practice','challenges'].includes(section) && !restrictedTopic(section,sub))){
    shell(section,sub)
    account?.mount()
    translateVisible()
  } else render()
}

if(supabaseUrl){
  try {
    const {initAccount}=await import('./account.js')
    account=await initAccount({stop,refresh:refreshRecords})
  } catch {
    console.error('DSAlgo Lab could not start account services. Guest mode is available.')
  }
}
watch(refreshRecords)
render()

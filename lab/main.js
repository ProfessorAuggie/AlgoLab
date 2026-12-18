import { course, topics, index, lessonUrl, topicById } from './course.js'
import { languageMenu, searchMenu, confirmReset, popup, dismiss } from './menus.js'
import { visit, stepIndex, done, positions, last, save, setting, watch, reset } from './records.js'
import { icon, escape as h, motif, network } from './art.js'
import { diagram } from './diagram.js'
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
const keys = ['home','course','practice','challenges','reference','progress']
const routes = ['','lessons','practice','challenges','cheatsheets','progress']
const icons = ['home','book','pulse','flag','file','chart']
const brand = `<a class="identity" href="#/"><img src="./lab/mark.svg" width="37" height="37" alt=""><span>DSAlgo <b>Lab</b></span></a>`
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

function shell(section) {
  setLocale(lang)
  doc.lang=lang
  doc.dir=['he','ar'].includes(lang)?'rtl':'ltr'
  t=words(lang)
  names=topicNames(lang)
  mast.classList.toggle('localized',lang!=='en')
  const current = index.has(section) ? 'lessons' : section
  const links = keys.map((key,i)=>`<a href="#/${routes[i]}" ${current===routes[i]?'aria-current="page"':''}>
     ${icon(icons[i],17)}<span>${t[key]}</span></a>`).join('')
  mast.innerHTML=`<div class="wrap bar">${brand}
    <nav>${links}</nav>
    <div class="utilities">
    ${button('search',t.search+' (Ctrl K)','search')}
    <button id="language" title="${t.language}" aria-label="${t.language}">${icon('globe',17)} <span>${lang.slice(0,2).toUpperCase()}</span></button>
    ${button('moon',t.theme,'theme')}
    ${button('menu',t.course,'menu')}
    </div></div>
    ${lang!=='en' && !enabled() ? `<div class="notice"><span lang="en">English · ${course.length} lessons</span><button id="translate">${t.translation} ${icon('down',14)}</button></div>`:''}`
  $('#end').innerHTML=`<div class="wrap foot"><span>DSAlgo Lab <i>•</i> <span lang="en">A project by <strong>Vaibhav Kushwaha</strong> <a class="rights" href="./LICENSE.txt" aria-label="Copyright notice">©</a></span></span><a href="#/progress">${t.progress} · ${done.size} / ${course.length} ${icon('right',16)}</a></div>`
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
    popup('DSAlgo Lab',`<nav class="stacked">${links}</nav>`,t)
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
  const title=lang==='en'?'Learn algorithms by<br><em>tracing every move.</em>':h(t.headline)
  const start=last ?? course[0]
  return `<section class="hero">
    <div class="welcome">
      <div class="details">${icon('layers',17)} ${course.length} ${t.course} <i></i> ${topics.length} ${t.topics}</div>
      <h1>${title}</h1>
      <p>${t.intro}</p>
      <div class="actions"><a class="btn hero-btn" href="${lessonUrl(start,positions.get(start.id))}">${last?t.resume:t.start} ${icon('right',18)}</a>
        <button id="browse" class="btn">${t.browse} ${icon('down',17)}</button></div>
    </div>
    <div class="map-wrap"><div id="network">${network(target)}</div>
      <a class="map-link" href="#/shortest-paths/1"><span data-translate>${h(index.get('shortest-paths').title)}</span> ${icon('chevron',14)}</a>
    </div>
  </section>`
}
function bindMap() {
  $('#browse').onclick=()=>$('#topics').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  const wrap=$('#network')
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
      <div class="titlebar"><div><h${home?2:1}>${home?t.topics:t.course} <small>${home?topics.length:course.length}</small></h${home?2:1}></div>
        <div class="topic-tools"><button class="quick-search" id="find">${icon('search',17)} <span>${t.search}</span><kbd>Ctrl K</kbd></button>
          <div class="switch">${button('grid',t.grid,'grid')}${button('list',t.list,'list')}</div></div></div>
      <div id="catalog" class="${layout}">${topics.map(({items,i,symbol,id})=>{
        const n=items.filter(item=>done.has(item.id)).length
        return `<a class="topic family-${i%6}" href="#/lessons/${id}">
          <div class="tile"><small>${num(i+1)}</small>${motif(symbol)}</div>
          <div class="topic-text"><strong>${h(names[i])}</strong>
            <span>${n?n+' / ':''}${items.length} ${t.course}</span></div>
          ${icon(n===items.length?'check':'chevron',18)}
          ${n?`<i style="width:${100*n/items.length}%"></i>`:''}
        </a>`
      }).join('')}</div>
    </section></div>`
  if(home) bindMap()
  $('#find').onclick=openSearch
  const setLayout=value=>{
    $('#catalog').className=value
    for(const mode of ['grid','list']) $('#'+mode).setAttribute('aria-pressed',String(mode===value))
  }
  setLayout(layout)
  for(const mode of ['grid','list']) $('#'+mode).onclick=()=>{save('layout',mode); setLayout(mode)}
}
function topicPage(topic) {
  const {i, items, symbol,id}=topic
  main.innerHTML=`<div class="wrap focused">
    <a href="#/lessons" class="backlink">${icon('left',16)} ${t.course}</a>
    <div class="topic-intro family-${i%6}"><div><div class="eyebrow">${num(i+1)} / ${topics.length}</div><h1>${h(names[i])}</h1><p>${items.length} ${t.course}</p></div>${motif(symbol)}</div>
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
function showFrame(item,i) {
  visit(item,i)
  const [name, explanation,data,line]=item.steps[i]
  const lastStep = i===item.steps.length-1
  const next = course[course.indexOf(item)+1]
  const field=$('#field')
  field.innerHTML=diagram(data,item.id)
  $('#narration').innerHTML=`<span class="eyebrow">${t.step} ${i+1} / ${item.steps.length}</span>
    <h2 data-translate>${h(name)}</h2><p data-translate>${h(explanation)}</p>`
  $('#previous').disabled=i===0
  const forward=$('#next')
  forward.innerHTML=(lastStep?(next?t.nextLesson:t.progress):t.next)+icon('right',16)
  forward.onclick=()=>{
    if(lastStep) location.hash=next?lessonUrl(next):'#/progress'
    else go(item,i+1)
  }
  $('#timeline').innerHTML=item.steps.map(([title],k)=>
    `<button aria-label="${t.step} ${k+1} · ${h(title)}" title="${h(title)}" ${k===i?'aria-current="step"':''} class="${k<i?'passed':''}" data-k="${k}">${k+1}</button>`
  ).join('')
  $('#timeline').onclick = e=>{const btn=e.target.closest('button'); if(btn) go(item,Number(btn.dataset.k))}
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
  const code=$('.source')
  const rows=code.querySelectorAll('span')
  rows.forEach((row,k)=>row.classList.toggle('lit',k===line-1))
  const active=rows[line-1]
  if (active) code.scrollTop=active.offsetTop-code.clientHeight/2+active.offsetHeight/2
  $('#end [href="#/progress"]').innerHTML=t.progress+' · '+done.size+' / '+course.length+icon('right',16)
  translateVisible()
}
function lesson(item,raw) {
  const topic=topics[item.topic]
  const requested = Number(raw)-1
  const i=Number.isInteger(requested)?stepIndex(item,requested):positions.get(item.id)||0
  if(location.hash!==lessonUrl(item,i)) history.replaceState(null,'',lessonUrl(item,i))
  main.innerHTML=`<article class="wrap lesson">
    <div class="breadcrumbs"><a href="#/lessons">${t.course}</a>${icon('chevron',15)}
    <a href="#/lessons/${topic.id}">${h(names[item.topic])}</a></div>
    <div class="titlebar"><h1 data-translate>${h(item.title)}</h1>
      <button id="jump" class="btn">${icon('list',18)}${t.course}</button></div>
    <div class="workbench">
      <section class="surface experiment">
        <div class="toolbar">${button('reset',t.restart,'restart')}${button('play',t.play,'play')}
        <select aria-label="Playback speed" dir="ltr" id="speed">${[4800,2400,1200,600].map(n=>`<option value="${n}" ${delay===n?'selected':''}>${2400/n}×</option>`).join('')}</select>
        <div id="timeline" dir="ltr"></div></div>
        <div id="field"></div>
        <section id="narration" aria-live="polite"></section>
        <div class="frame-actions"><button class="btn" id="previous">${icon('left',16)} ${t.previous}</button>
          <button class="btn primary" id="next"></button></div>
      </section>
      <aside><div class="surface explanation"><h2>${icon('info',18)}${t.untitled}</h2>
        <p data-translate>${h(item.summary)}</p>${costs(item,t)}</div>
        <section class="surface coding"><h2>${icon('code',18)}${t.code}</h2>${codeBlock(item)}</section>
        <a class="challenge" href="#/challenges/${item.id}">${icon('flag',18)}${t.challenges} ${icon('right',17)}</a></aside>
    </div></article>`
  $('#jump').onclick=openSearch
  showFrame(item,i)
}
function resetDialog() {
  confirmReset(t,()=>{reset();render()})
}
function render() {
  const [section,sub]=parts()
  if ($('#dialog').open) dismiss()
  shell(section)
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
  if(e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea') || !$('#timeline')) return
  const item=index.get(parts()[0]), i=Number(parts()[1])-1
  if(e.key==='ArrowLeft') go(item,i-1)
  else if(e.key==='ArrowRight') go(item,i+1)
  else if(e.key===' ' && !e.target.closest('button,a')) $('#play').click()
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
watch(()=>{
  if(!['practice','challenges'].includes(parts()[0]) && !index.has(parts()[0]) && !$('#dialog').open) render()
})
render()

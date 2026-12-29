import { course, topics, index, topicById, lessonUrl } from './course.js'
import { done, positions, last } from './records.js'
import { matchesLesson } from './translate.js'
import { icon, escape as h } from './art.js'
import { canRead } from './access.js'

const expanded = new Set()
const number = i => String(i+1).padStart(2,'0')
const completed = topic => topic.items.filter(item=>done.has(item.id)).length

// A topic stays open when navigating to a different lesson in the same session.
export function outline(section, sub, names, t) {
  const current = index.get(section)
  const topic = topicById(sub) || topics[(current || index.get(sub) || last || course[0]).topic]
  expanded.add(topic.id)
  const heading = document.documentElement.lang === 'en' ? 'Course' : t.course
  return `<div class="outline">
    <a class="outline-title" href="#/lessons">${icon('library',18)}<strong>${heading}</strong>
      <small>${course.length} ${t.course.toLocaleLowerCase(document.documentElement.lang)}</small></a>
    <label class="query chapter-search">${icon('search',16)}
      <input type="search" placeholder="${h(t.search)}" aria-label="${h(t.search)}" autocomplete="off">
    </label>
    <div class="chapters"><p class="empty" role="status" hidden>${h(t.noResults)}</p>${topics.map(group=>`<details data-topic="${group.id}" ${expanded.has(group.id)?'open':''}>
      <summary>${icon('chevron',13)}${icon(canRead(group.i)?'folder':'lock',16)}
        <span>${number(group.i)}. ${h(names[group.i])}</span>
        <small>${completed(group)}/${group.items.length}</small></summary>
      <div>${group.items.map(item=>`<a data-lesson="${item.id}" class="${canRead(item.topic)&&done.has(item.id)?'complete':''}"
        href="${lessonUrl(item,positions.get(item.id))}" ${current===item?'aria-current="page"':''}>
        ${icon(!canRead(item.topic)?'lock':done.has(item.id)?'check':'sheet',14)} <span data-translate>${h(item.title)}</span></a>`).join('')}</div>
    </details>`).join('')}</div>
    <a class="rail-meter" href="#/progress"><strong>${t.progress}</strong>
      <span><i style="width:${100*done.size/course.length}%"></i></span><b>${done.size} / ${course.length}</b></a>
    </div>`
}

export function bindOutline(container, names) {
  const list=container.querySelector('.chapters')
  if (!list) return
  const input=container.querySelector('.chapter-search input')
  const folders=[...list.querySelectorAll('details')]
  let saved
  input.oninput=()=>{
    const term=input.value.trim().toLowerCase()
    if (term && !saved) saved=folders.map(folder=>folder.open)
    let found=false
    folders.forEach((folder,i)=>{
      let visible=false
      for (const link of folder.querySelectorAll('a')) {
        const item=index.get(link.dataset.lesson)
        link.hidden=!!term && !matchesLesson(item,names,term) && !link.textContent.toLowerCase().includes(term)
        if (!link.hidden) visible=true
      }
      folder.hidden=!visible
      folder.open=term ? visible : saved?.[i] ?? folder.open
      if (visible) found=true
    })
    list.querySelector('.empty').hidden=found
    list.scrollTop=0
    if (!term) {
      saved=undefined
      revealCurrent(container)
    }
  }
  input.onkeydown=e=>{
    if(e.key==='Enter' && input.value.trim()) list.querySelector('details[open]:not([hidden]) a:not([hidden])')?.click()
    if(e.key==='Escape' && input.value) {
      e.preventDefault()
      input.value=''
      input.oninput()
    }
  }
  for (const folder of folders) {
    folder.ontoggle=()=>{
      if (!folder.isConnected || saved) return
      if (folder.open) expanded.add(folder.dataset.topic)
      else expanded.delete(folder.dataset.topic)
    }
  }
  revealCurrent(container)
}

// A drawer can become a desktop sidebar and vice versa after a window resize.
export function revealCurrent(container) {
  const list=container.querySelector('.chapters')
  const link=list?.querySelector('a[aria-current]')
  if (!link || !link.offsetHeight || !list.clientHeight) return
  const y=link.getBoundingClientRect().top-list.getBoundingClientRect().top
  if(y<0 || y+link.offsetHeight>list.clientHeight)
    list.scrollTop+=y-list.clientHeight*.45
}

export function refreshOutline(item, i) {
  if(!canRead(item.topic)) return
  const link=document.querySelector(`#rail [data-lesson="${item.id}"]`)
  if(!link) return
  link.href=lessonUrl(item,i)
  if(!done.has(item.id) || link.classList.contains('complete')) return
  link.classList.add('complete')
  link.querySelector('svg').outerHTML=icon('check',14)
  const group=topics[item.topic]
  link.closest('details').querySelector('summary small').textContent=completed(group)+'/'+group.items.length
  const meter=document.querySelector('#rail .rail-meter')
  meter.querySelector('i').style.width=100*done.size/course.length+'%'
  meter.querySelector('b').textContent=done.size+' / '+course.length
}

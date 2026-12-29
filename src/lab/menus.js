import { course, lessonUrl } from './course.js'
import { icon, escape as h } from './art.js'
import { positions, done } from './records.js'
import { languages } from './languages.js'
import { matchesLesson, translateVisible } from './translate.js'
import { canRead } from './access.js'

const dialog = document.querySelector('#dialog')
export function dismiss() {
  dialog.close()
  dialog.replaceChildren()
  dialog.onkeydown=null
}
dialog.addEventListener('click',e=>{
  if(e.target===dialog || e.target.closest('a,[data-close]')) dismiss()
})
export function popup(title,body,t) {
  dialog.onkeydown=null
  dialog.setAttribute('aria-label',title)
  dialog.innerHTML=`<div class="popup">
    <div class="titlebar"><h2>${h(title)}</h2><button class="square" data-close aria-label="${h(t.close)}">${icon('x')}</button></div>
    ${body}</div>`
  dialog.showModal()
}
export function languageMenu(lang,t,choose) {
  popup(t.language,`<div class="locales">${Object.entries(languages).map(([code,name])=>
    `<button data-lang="${code}" lang="${code}" aria-pressed="${code===lang}">${name} ${code===lang?icon('check',16):''}</button>`
  ).join('')}</div>`,t)
  dialog.querySelectorAll('[data-lang]').forEach(btn=>btn.onclick=()=>choose(btn.dataset.lang))
}
export function confirmReset(t,clear) {
  popup(t.reset,`<p>${t.confirm}</p>
    <div class="actions"><button class="btn" data-close autofocus>${t.cancel}</button>
    <button class="btn danger" id="erase">${t.resetAll}</button></div>`,t)
  dialog.querySelector('#erase').onclick=()=>{dismiss();clear()}
}
export function searchMenu(t,names) {
  popup(t.search,`<label class="query">${icon('search')}<input type="search" aria-label="${t.search}" placeholder="${t.search}" autocomplete="off"></label>
    <div id="matches"></div>`,t)
  const input=dialog.querySelector('input'), matches=dialog.querySelector('#matches')
  let row=0
  function show() {
    const query=input.value.toLowerCase().trim()
    const results=course.filter(item=>matchesLesson(item,names,query))
    const order=item=>item.title.toLowerCase().startsWith(query)?0:item.title.toLowerCase().includes(query)?1:2
    results.sort((a,b)=>order(a)-order(b))
    row=0
    matches.innerHTML=results.map(item=>`<a href="${lessonUrl(item,positions.get(item.id))}">
      <span><b data-translate>${h(item.title)}</b><small>${h(names[item.topic])}</small></span>
      ${icon(!canRead(item.topic)?'lock':done.has(item.id)?'check':'right',16)}</a>`).join('') || `<p class="empty">${t.noResults}</p>`
    matches.firstElementChild.classList.add('selected')
    matches.scrollTop=0
    translateVisible()
  }
  input.focus()
  input.oninput=show
  input.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();dismiss();return}
    const choices=matches.querySelectorAll('a')
    if(!choices.length) return
    if(e.key==='Enter') {e.preventDefault();choices[row].click();return}
    if(!['ArrowUp','ArrowDown'].includes(e.key)) return
    e.preventDefault()
    choices[row].classList.remove('selected')
    row=(row + (e.key==='ArrowDown'?1:-1) + choices.length)%choices.length
    choices[row].classList.add('selected')
    choices[row].scrollIntoView({block:'nearest'})
  }
  show()
}

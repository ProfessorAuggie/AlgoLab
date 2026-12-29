// The optional browser Translator API runs on the learner's device.
import { course } from './course.js'
import hindi from './hindi.js'

let hi
export function refreshTranslations() {
  memo.clear()
  hi = new Map(course.flatMap(item => {
    const local = hindi[item.id]
    return local ? [[item.title,local[0]], ...(item.summary ? [[item.summary,local[1]]] : [])] : []
  }))
}
export function matchesLesson(item, names, query) {
  const terms = [item.id, item.title, item.summary, names[item.topic], ...hindi[item.id]]
  return terms.join(' ').toLowerCase().includes(query)
}

let session = null
let current = 'en'
const memo = new Map()
refreshTranslations()

export function setLocale(code) {
  if (current===code) return
  session?.destroy()
  session = null
  current=code
  memo.clear()
}
export function translateVisible() {
  const instance=session, locale=current
  const fields = document.querySelectorAll('[data-translate]:not([data-localized])')
  for(const el of fields) {
    const source=el.textContent.trim()
    el.lang='en'
    el.dir='auto'
    if(current==='en') continue
    if(current==='hi' && hi.has(source)) {
      el.textContent=hi.get(source)
      el.lang=current
      el.dataset.localized='true'
      continue
    }
    if (!instance || !/[A-Za-z]{2}/.test(source)) continue
    el.dataset.localized='true'
    if (!memo.has(source)) memo.set(source,instance.translate(source))
    memo.get(source).then(text=>{
      if (el.isConnected && current===locale) {
        el.textContent=text
        el.lang=locale
      }
    }).catch(()=>{
      if (session===instance) {
        memo.delete(source)
        delete el.dataset.localized
      }
    })
  }
}
export const enabled = () => Boolean(session)
export async function startTranslation() {
  const code=current
  if (!('Translator' in globalThis)) return false
  const options={sourceLanguage:'en', targetLanguage:code}
  if (await Translator.availability(options)==='unavailable') return false
  const translator = await Translator.create(options)
  if(current!==code) { translator.destroy(); return false }
  session = translator
  translateVisible()
  return true
}

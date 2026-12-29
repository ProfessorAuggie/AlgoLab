import { course, index } from './course.js'
import { insights } from './insights.js'
import hindi from './hindi.js'
import { refreshTranslations } from './translate.js'

export const guestChapters = 2
export const isFree = i => Number.isInteger(i) && i >= 0 && i < guestChapters
export const canRead = i => isFree(i) || !!member

let member, pending
const skeleton = new Set(['id','title','topic','frameCount'])

export function clearAccess() {
  pending?.abort()
  pending = undefined
  if (!member) return
  member.controller.abort()
  member = undefined
  for (const item of course) {
    if (isFree(item.topic)) continue
    for (const field of Object.keys(item)) if (!skeleton.has(field)) delete item[field]
    delete insights[item.id]
    hindi[item.id].length = 1
  }
  refreshTranslations()
}

// Every request requires a server-verified session. No token in a URL or cookie.
async function privateFile(session, query='') {
  const token = await session.token()
  if (!token || session.controller.signal.aborted) throw Error('Sign in again')
  const response = await fetch('./api/chapters'+query, {
    headers:{Authorization:'Bearer '+token}, cache:'no-store', redirect:'error',
    signal:session.controller.signal
  })
  if (!response.ok) throw Error('Course unavailable')
  return response
}

export async function unlock(token) {
  clearAccess()
  const session = {token, controller:new AbortController(), languages:new Map()}
  pending = session.controller
  const timer = setTimeout(()=>session.controller.abort(), 18000)
  try {
    const [{default:integrity}, response] = await Promise.all([
      import('./course-digest.js'), privateFile(session)
    ])
    // Execute only the module paired with this build, even across deployments.
    const source = await response.arrayBuffer()
    const hash = await crypto.subtle.digest('SHA-256',source)
    if (btoa(String.fromCharCode(...new Uint8Array(hash))) !== integrity) throw Error('Course changed')
    const url = URL.createObjectURL(new Blob([source], {type:'text/javascript'}))
    let data
    try { data = await import(url) } finally { URL.revokeObjectURL(url) }
    if (session.controller.signal.aborted) return false
    member = {...session,renderer:data.renderer}
    for (const item of data.course) {
      if (isFree(item.topic)) continue
      Object.assign(index.get(item.id),item)
      insights[item.id] = data.insights[item.id]
      hindi[item.id] = [...data.hindi[item.id]]
    }
    refreshTranslations()
    return true
  } finally {
    clearTimeout(timer)
    if (pending===session.controller) pending=undefined
  }
}

export async function lessonEngine(item, locale) {
  if (isFree(item.topic)) return import('../assets/app.js')
  const current = member
  if (!current) throw Error('Sign in required')
  if (locale!=='en') {
    const {languages, renderer} = current
    if (!languages.has(locale)) {
      const load=privateFile(current,'?locale='+encodeURIComponent(locale))
        .then(response=>response.json())
        .then(pack=>renderer.installLanguage(locale,pack))
        .catch(error=>{ languages.delete(locale); throw error })
      languages.set(locale,load)
    }
    await languages.get(locale)
  }
  if (current !== member) throw Error('Session changed')
  return current.renderer
}

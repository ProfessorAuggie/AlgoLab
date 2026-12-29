import { index, course } from './course.js'
import { languages } from './languages.js'

const prefix = 'dsalgolab:'
const legacy = 'algolab:'
const cache = new Map()
const historyKeys = ['positions','recent','done','completedOn','practice','challenges']
// Keep guest keys and device preferences independent of account history.
// A mounted account supplies its own data and records edits in its outbox.
let account = null
export function useAccount(store) {
  account = store
  sync()
}
export function guestProgress() {
  return Object.fromEntries(historyKeys.map(k => [k, parse(setting(k))]))
}

function stored(key) {
  try { return localStorage.getItem(key) } catch { return null }
}
export function setting(k) {
  return cache.has(k) ? cache.get(k) : stored(prefix + k)
}
export function save(k, value) {
  try {
    localStorage.setItem(prefix + k, value)
    cache.delete(k)
  } catch { cache.set(k, value) }
}
function parse(value) {
  try { return JSON.parse(value) } catch { return null }
}
function read(k) { return account ? account.data[k] : parse(setting(k)) }
function record(k, data) { save(k, JSON.stringify(data)) }
const list = value => Array.isArray(value) ? value : []
const dictionary = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {}
const validVisit = v => index.has(v?.id) && Number.isInteger(v.step) && v.step >= 0

// The 86-lesson edition saved at most five recent positions and no dates.
// Import those bookmarks ahead of the earlier ones only once. Afterward a
// stale browser tab must not be able to replace a new bookmark or undo a reset.
const imported = 'importedAlgoLab'
function migrate() {
  if (setting(imported)) return
  const previous = k => stored(legacy + k)
  const from = k => parse(previous(k))
  const keys = [...historyKeys, 'theme', 'lang', 'layout']
  if (!keys.some(k => previous(k) !== null)) return

  const completed = new Set([...list(read('done')), ...list(from('done'))])
  record('done', [...completed].filter(id => index.has(id)))
  const recent = new Map()
  const oldPositions = {...dictionary(from('positions')), ...dictionary(read('positions'))}
  for (const visit of list(from('recent')).filter(validVisit)) {
    if (!recent.has(visit.id)) {
      recent.set(visit.id, visit)
      oldPositions[visit.id] = visit.step
    }
  }
  for (const visit of list(read('recent')).filter(validVisit)) {
    if (!recent.has(visit.id)) recent.set(visit.id, visit)
    oldPositions[visit.id] ??= visit.step
  }
  record('positions', oldPositions)
  record('recent', [...recent.values()].slice(0,5))
  for (const k of ['completedOn','practice','challenges']) {
    if (previous(k) !== null) record(k, {...dictionary(from(k)), ...dictionary(read(k))})
  }
  const theme = previous('theme')
  if (theme === 'light' || theme === 'dark') save('theme', theme)
  const lang = previous('lang')
  if (Object.hasOwn(languages, lang)) save('lang', lang)
  if (!setting('layout') && previous('layout')) save('layout', previous('layout'))
  // Retry next load if a full or disabled storage area prevented persistence.
  if (!keys.some(k => cache.has(k))) save(imported, '1')
}
migrate()

export function dateStamp(d = new Date()) {
  const pad = x => String(x).padStart(2,'0')
  return [d.getFullYear(), pad(d.getMonth()+1), pad(d.getDate())].join('-')
}
export const status = item => done.has(item.id) ? 'done' : positions.has(item.id) ? 'active' : 'new'
export const done = new Set()
export const positions = new Map()
export const daily = new Map()
export let last = null
const frameCount = item => item.frameCount ?? item.steps.length
export function stepIndex(item, requested) {
  const end = frameCount(item) - 1
  if (!Number.isInteger(requested) || requested < 0) return 0
  if (requested > end && !done.has(item.id)) return Math.max(0, end - 1)
  return Math.min(requested, end)
}
export function sync() {
  done.clear()
  positions.clear()
  daily.clear()
  const recent = list(read('recent')).filter(validVisit)
  last = index.get(recent[0]?.id) ?? null
  const completed = new Set(list(read('done')))
  const days = read('completedOn')
  const steps = read('positions')
  for (const item of course) {
    const key = item.id
    if (completed.has(key)) {
      done.add(key)
      const day = days?.[key]
      if (typeof day === 'string') daily.set(day, (daily.get(day) ?? 0) + 1)
    }
    const n = steps?.[key] ?? recent.find(r => r.id === key)?.step
    if (Number.isInteger(n) && n >= 0) {
      // A saved index from a longer lesson can now equal the final step.
      // Resume incomplete work one step earlier so it requires an explicit advance.
      const limit = frameCount(item) - (done.has(key) ? 1 : 2)
      positions.set(key, Math.min(n, Math.max(0, limit)))
    }
  }
}
sync()

export function visit(item, step) {
  sync()
  const id = item.id
  step = stepIndex(item, step)
  if (account) {
    account.edit({type:'visit', id, step, day:dateStamp()})
    sync()
    return
  }
  positions.set(id, step)
  record('positions', Object.fromEntries(positions))
  const others = list(read('recent')).filter(v => validVisit(v) && v.id !== id)
  record('recent', [{id, step}, ...others.slice(0, 4)])
  last = item
  if (step === frameCount(item) - 1 && !done.has(id)) {
    done.add(id)
    record('done', [...done])
    const day = dateStamp()
    record('completedOn', {...read('completedOn'),[id]:day})
    daily.set(day, (daily.get(day) || 0) + 1)
  }
}
export function result(mode, group = 'all') {
  const score = read(mode)?.[group]
  return Number.isInteger(score?.rounds) && Number.isInteger(score?.best) && score.total > 0
    ? score : {best:0,total:0,rounds:0}
}
export function logResult(mode, group, points, total) {
  if (account) return account.edit({type:'score', mode, group, points, total})
  const prev = result(mode,group)
  const best = Math.max(prev.best,points)
  record(mode,{...read(mode),[group]:{rounds:prev.rounds+1,best,total}})
}
export function reset() {
  if (account) {
    account.edit({type:'reset'})
    sync()
    return
  }
  for (const key of historyKeys) {
    cache.delete(key)
    try {
      localStorage.removeItem(prefix + key)
      localStorage.removeItem(legacy + key)
    } catch { cache.set(key,null) }
  }
  save(imported, '1')
  sync()
}
export function watch(fn) {
  window.addEventListener('storage', e => {
    if (!account && (e.key === null || historyKeys.some(k => e.key === prefix+k))) {
      sync()
      fn()
    }
  })
}

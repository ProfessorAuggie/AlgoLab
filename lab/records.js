import { index, course } from './course.js'

const prefix = 'dsalgolab:'
const cache = new Map()
const historyKeys = ['positions','recent','done','completedOn','practice','challenges']
export function setting(k) {
  if (cache.has(k)) return cache.get(k)
  try {
    const value = localStorage.getItem(prefix + k)
    return value ?? localStorage.getItem('algolab:' + k)
  } catch { return null }
}
export function save(k, value) {
  try {
    localStorage.setItem(prefix + k, value)
    cache.delete(k)
  } catch { cache.set(k, value) }
}
function read(k) {
  try { return JSON.parse(setting(k)) } catch { return null }
}
function record(k, data) { save(k, JSON.stringify(data)) }
export function dateStamp(d = new Date()) {
  const pad = x => String(x).padStart(2,'0')
  return [d.getFullYear(), pad(d.getMonth()+1), pad(d.getDate())].join('-')
}
export const status = item => done.has(item.id) ? 'done' : positions.has(item.id) ? 'active' : 'new'
export const done = new Set()
export const positions = new Map()
export const daily = new Map()
export let last = null
// A saved step from a longer lesson must not award completion on resume.
export function stepIndex(item, requested) {
  const end = item.steps.length - 1
  if (requested > end && !done.has(item.id)) return end - 1
  return Math.max(0, Math.min(requested, end))
}
export function sync() {
  done.clear()
  positions.clear()
  daily.clear()
  const visits = read('recent')
  const recent = (Array.isArray(visits) ? visits : []).filter(v => index.has(v?.id))
  last = index.get(recent[0]?.id)
  const completed = read('done')
  const days = read('completedOn')
  const steps = read('positions')
  for (const item of course) {
    const key = item.id
    if (Array.isArray(completed) && completed.includes(key)) {
      done.add(key)
      const day = days?.[key]
      if (typeof day === 'string') daily.set(day, (daily.get(day) ?? 0) + 1)
    }
    const n = steps?.[key] ?? recent.find(r => r.id === key)?.step
    if (Number.isInteger(n) && n >= 0) positions.set(key, stepIndex(item, n))
  }
}
sync()

export function visit(item, step) {
  sync()
  const id = item.id
  positions.set(id, step)
  record('positions', Object.fromEntries(positions))
  const visits = read('recent')
  const others = (Array.isArray(visits) ? visits : []).filter(v => index.has(v?.id) && v.id !== id)
  record('recent', [{id, step}, ...others.slice(0, 4)])
  last = item
  if (step === item.steps.length - 1 && !done.has(id)) {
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
  const prev = result(mode,group)
  const best = Math.max(prev.best,points)
  record(mode,{...read(mode),[group]:{rounds:prev.rounds+1,best,total}})
}
export function reset() {
  for (const key of historyKeys) {
    cache.delete(key)
    try {
      localStorage.removeItem('algolab:' + key)
      localStorage.removeItem(prefix + key)
    } catch { cache.set(key,null) }
  }
  sync()
}
export function watch(fn) {
  window.addEventListener('storage', e => {
    if (e.key === null || historyKeys.some(k => e.key === prefix+k)) {
      sync()
      fn()
    }
  })
}

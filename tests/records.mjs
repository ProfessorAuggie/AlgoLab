import assert from 'node:assert/strict'
import test from 'node:test'
import { index } from '../src/lab/course.js'

let revision = 0
function storage(seed = {}) {
  const values = new Map(Object.entries(seed))
  Object.defineProperty(globalThis, 'localStorage', {
    configurable:true,
    value:{
      getItem:key => values.get(key) ?? null,
      setItem:(key, value) => values.set(key, String(value)),
      removeItem:key => values.delete(key)
    }
  })
  return values
}
const load = () => import('../src/lab/records.js?tab=' + ++revision)
const size = item => item.frameCount ?? item.steps.length
const arrays = index.get('arrays')
const stacks = index.get('stacks')

test('merge both histories once, prefer the latest course bookmarks, and preserve dated work', async () => {
  const values = storage({
    'dsalgolab:done':'["memory","binary-exponentiation"]',
    'dsalgolab:completedOn':'{"memory":"2026-01-15","binary-exponentiation":"2026-01-15"}',
    'dsalgolab:positions':'{"arrays":1,"stacks":2,"binary-exponentiation":3}',
    'dsalgolab:recent':'[{"id":"stacks","step":2},{"id":"arrays","step":1},{"id":"binary-search","step":1}]',
    'dsalgolab:practice':'{"all":{"best":3,"total":5,"rounds":2}}',
    'dsalgolab:layout':'list',
    'dsalgolab:theme':'light',
    'dsalgolab:lang':'en',
    'algolab:done':'["memory","recursion","missing"]',
    'algolab:recent':'[{"id":"arrays","step":3},{"id":"arrays","step":1},{"id":"missing","step":1},null]',
    'algolab:theme':'dark',
    'algolab:lang':'hi'
  })
  const r = await load()
  assert.deepEqual(r.done, new Set(['memory','binary-exponentiation','recursion']))
  assert.deepEqual([...r.daily], [['2026-01-15',2]])
  assert.equal(r.last, arrays)
  assert.equal(r.positions.get('arrays'),3)
  assert.equal(r.positions.get('binary-exponentiation'),3)
  assert.equal(r.positions.get('binary-search'),1)
  assert.equal(r.positions.get('stacks'),2)
  assert.deepEqual(JSON.parse(values.get('dsalgolab:recent')).map(x=>x.id), ['arrays','stacks','binary-search'])
  assert.equal(r.setting('lang'),'hi')
  assert.equal(r.setting('theme'),'dark')
  assert.equal(r.setting('layout'),'list')
  assert.deepEqual(r.result('practice'), {best:3,total:5,rounds:2})
  r.visit(arrays,1)
  r.visit(stacks,2)
  r.save('lang','ar')
  r.logResult('practice','all',4,5)
  const again = await load()
  assert.equal(again.last, stacks)
  assert.equal(again.positions.get('arrays'),1)
  assert.equal(again.setting('lang'),'ar')
  assert.deepEqual(again.result('practice'), {best:4,total:5,rounds:3})
})

test('an incomplete bookmark cannot finish a shorter walkthrough on resume', async () => {
  storage({
    'dsalgolab:positions':JSON.stringify({arrays:size(arrays)-1}),
    'algolab:recent':'[{"id":"stacks","step":99}]'
  })
  const r = await load()
  for (const item of [arrays, stacks]) {
    const final = size(item)-1
    const resume = r.positions.get(item.id)
    assert.equal(resume, final-1)
    r.visit(item,resume)
    assert.equal(r.status(item),'active')
    r.visit(item,999)
    assert.equal(r.status(item),'active')
    r.visit(item,final)
    r.visit(item,final)
    assert.equal(r.status(item),'done')
    assert.equal(r.positions.get(item.id),final)
  }
  assert.equal(r.daily.get(r.dateStamp()),2)
  assert.equal(r.stepIndex({id:'a',frameCount:4,steps:Array(7)},99),2)
  assert.equal(r.stepIndex({id:'b',steps:Array(7)},99),5)
})

test('reset clears both progress stores and scores, preserves preferences, and prevents legacy reimport', async () => {
  const values = storage({
    'algolab:done':'["arrays"]',
    'algolab:recent':'[{"id":"stacks","step":1}]',
    'algolab:lang':'hi',
    'algolab:theme':'dark'
  })
  const r = await load()
  r.logResult('challenges','analysis',4,5)
  r.visit(stacks,size(stacks)-1)
  r.reset()
  for (const prefix of ['algolab:','dsalgolab:']) {
    for (const key of ['positions','done','recent','completedOn','practice','challenges']) {
      assert.equal(values.has(prefix+key),false)
    }
  }
  values.set('algolab:done','["stacks"]')
  values.set('algolab:recent','[{"id":"arrays","step":1}]')
  const again = await load()
  assert.equal(again.setting('lang'),'hi')
  assert.equal(again.setting('theme'),'dark')
  assert.equal(again.done.size+again.daily.size+again.positions.size,0)
  assert.equal(again.last,null)
  assert.equal(again.result('challenges','analysis').rounds,0)
})

test('another tab can refresh progress, and bad data and blocked storage remain usable', async () => {
  const values = storage({'algolab:done':'oops','dsalgolab:recent':'{}'})
  const r = await load()
  let handler, calls=0
  globalThis.window = {addEventListener:(type,callback)=>{assert.equal(type,'storage'); handler=callback}}
  r.watch(()=>calls++)
  values.set('dsalgolab:done','["arrays"]')
  handler({key:'dsalgolab:done'})
  assert.equal(r.status(arrays),'done')
  values.clear()
  handler({key:null})
  assert.equal(calls,2)
  assert.equal(r.status(arrays),'new')
  delete globalThis.window
  delete globalThis.localStorage
  const blocked = await load()
  blocked.visit(stacks,size(stacks)-1)
  blocked.logResult('practice','all',5,5)
  blocked.sync()
  assert.equal(blocked.status(stacks),'done')
  assert.equal(blocked.result('practice').best,5)
  blocked.reset()
  assert.equal(blocked.status(stacks),'new')
})

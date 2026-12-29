import assert from 'node:assert/strict'
import { test } from 'node:test'
import { course, topics } from '../src/lab/course.js'

// Keep the test in the records module's in-memory browser fallback.
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:undefined})
const { logResult, reset } = await import('../src/lab/records.js')
const { questions, roundResults } = await import('../src/lab/study.js')

for (const mode of ['practice', 'challenges']) {
  test(`guest ${mode} includes only chapters one and two, even with a saved lesson`, () => {
    const previews=topics.slice(0,2).flatMap(topic=>topic.items)
    const titles=new Set(previews.map(item=>item.title))
    for (const item of course) {
      const round=questions(topics[item.topic].id,mode,item)
      if(previews.includes(item)) {
        assert.equal(round[0].item,item)
        assert.ok(round.every(q=>q.item.topic===item.topic))
      } else {
        assert.deepEqual(round,[])
      }
      const mixed=questions('all',mode,item)
      assert.equal(mixed.length,5)
      for (const q of mixed) {
        assert.ok(previews.includes(q.item))
        if(mode==='practice') assert.ok(q.opts.every(title=>titles.has(title)))
      }
    }
  })

  test(`${mode} starts with the selected lesson and offers distinct answers`, () => {
    for (const item of course) {
      const topic=topics[item.topic]
      const round=questions(topic.id,mode,item,()=>true)
      assert.equal(round.length,Math.min(5,topic.items.length))
      assert.equal(new Set(round.map(q => q.item.id)).size,round.length)
      assert.equal(round[0].item,item)
      for (const q of round) {
        assert.equal(q.item.topic,item.topic)
        assert.equal(q.prompt,mode==='practice'?q.item.summary:q.item.quiz[0])
        assert.equal(q.correct,mode==='practice'?q.item.title:q.item.quiz[1])
        assert.ok(q.opts.includes(q.correct) && q.why.trim())
        assert.equal(q.opts.length,mode==='practice'?4:3)
        assert.equal(new Set(q.opts).size,q.opts.length)
      }
    }
  })
}

test('all topics includes rounds started from a lesson without double counting', () => {
  reset()
  logResult('challenges','all',4,5)
  logResult('challenges','history',4,4)
  logResult('challenges','analysis',2,5)
  assert.deepEqual(roundResults('challenges','all'),{rounds:3,best:4,total:4})
  assert.deepEqual(roundResults('challenges','analysis'),{rounds:1,best:2,total:5})
  assert.equal(roundResults('practice','all').rounds,0)
  reset()
  assert.equal(roundResults('challenges','all').rounds,0)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {index} from '../src/lab/course.js'
import * as records from '../src/lab/records.js'
import {connect} from '../src/lab/sync.js'

const arrays=index.get('arrays')
const stacks=index.get('stacks')
const finish=item=>records.visit(item,item.frameCount-1)

// Minimal in-process PostgREST double: enforce owner filters and revisions and
// let tests inject simultaneous writes or interrupted responses.
function database(t) {
  const storage=new Map()
  globalThis.localStorage={
    get length(){return storage.size},
    key:i=>[...storage.keys()][i],
    getItem:key=>storage.get(key)??null,
    setItem:(key,value)=>storage.set(key,String(value)),
    removeItem:key=>storage.delete(key)
  }
  globalThis.window=new EventTarget()
  t.after(()=>{delete globalThis.localStorage; delete globalThis.window})
  records.sync()
  const db={storage,rows:new Map(),writes:0}
  db.open=(user='one',callbacks={})=>{
    const client={from(table){
      assert.equal(table,'dsalgolab_progress')
      let payload
      const filters={}
      return {
        select(){return this},
        eq(k,v){filters[k]=v; return this},
        insert(data){assert.equal(data.user_id,user); payload=data.payload; return this},
        update(data){assert.deepEqual(Object.keys(data),['payload']); payload=data.payload; return this},
        async maybeSingle(){
          if(db.offline) throw Error('offline')
          if(!payload) {
            assert.equal(filters.user_id,user)
            const row=structuredClone(db.rows.get(user)??null)
            if(db.beforeRead) await db.beforeRead()
            return {data:row}
          }
          if(db.beforeWrite) await db.beforeWrite()
          const row=db.rows.get(user)
          if(row && !filters.user_id) return {error:{code:'23505'}}
          if(row) {
            assert.equal(filters.user_id,user)
            if(filters.revision!==row.revision) return {data:null}
          }
          const revision=(row?.revision??0)+1
          db.rows.set(user,structuredClone({payload,revision}))
          db.writes++
          if(db.lostResponse) throw Error('response lost')
          return {data:{revision}}
        }
      }
    }}
    const account=connect(client,{id:user},callbacks)
    t.after(()=>account.stop())
    return account
  }
  return db
}

test('guest import requires an explicit action and account switches keep histories separate',async t=>{
  const db=database(t)
  finish(arrays)
  records.logResult('challenges','all',3,5)
  records.save('theme','dark')
  const guest=db.storage.get('dsalgolab:positions')
  const one=db.open()
  assert.equal(await one.sync(),true)
  assert.equal(one.hasGuest(),true)
  assert.equal(records.done.size,0)
  assert.equal(db.writes,0)
  finish(stacks)
  records.logResult('challenges','all',5,5)
  one.importGuest()
  assert.equal(one.hasGuest(),false)
  one.importGuest()
  assert.equal(await one.sync(),true)
  assert.equal(db.writes,1)
  assert.equal(records.last,stacks)
  assert.deepEqual(records.done,new Set(['stacks','arrays']))
  assert.equal(records.result('challenges').best,5)
  assert.equal(records.result('challenges').rounds,1)
  assert.equal(db.rows.get('one').payload.theme,undefined)
  const two=db.open('two')
  assert.equal(await two.sync(),true)
  assert.equal(records.last,null)
  assert.equal(records.result('challenges').rounds,0)
  records.visit(stacks,1)
  await two.sync()
  two.stop()
  assert.deepEqual(records.done,new Set(['arrays']))
  assert.equal(records.result('challenges').rounds,1)
  assert.equal(records.last,arrays)
  assert.equal(db.storage.get('dsalgolab:positions'),guest)
  const again=db.open()
  assert.equal(await again.sync(),true)
  assert.equal(records.done.size,2)
  assert.equal(records.daily.get(records.dateStamp()),2)
  records.reset()
  assert.equal(records.done.size,0)
  assert.equal(await again.sync(),true)
  assert.deepEqual(db.rows.get('one').payload.done,[])
  assert.deepEqual(db.rows.get('two').payload.positions,{stacks:1})
  again.stop()
  assert.equal(records.last,arrays)
  assert.equal(records.setting('theme'),'dark')
})

test('recover unsent edits and retry a lost acknowledgement without counting a quiz twice',async t=>{
  const db=database(t)
  db.offline=true
  const states=[]
  const one=db.open('one',{onStatus:state=>states.push(state)})
  assert.equal(await one.sync(),false)
  assert.equal(states.at(-1),'offline')
  finish(stacks)
  records.logResult('practice','all',4,5)
  assert.equal(one.dirty(),true)
  one.stop()
  assert.equal(records.last,null)
  db.offline=false
  db.lostResponse=true
  const again=db.open()
  assert.equal(records.last,stacks)
  assert.equal(await again.sync(),false)
  assert.equal(again.dirty(),true)
  assert.equal(db.rows.get('one').payload.practice.all.rounds,1)
  db.lostResponse=false
  assert.equal(await again.sync(),true)
  assert.equal(again.dirty(),false)
  assert.equal(db.rows.get('one').payload.practice.all.rounds,1)
  assert.equal(records.result('practice').rounds,1)
  assert.equal(await again.sync(),true)
  assert.equal(db.writes,1)
})

test('concurrent insert, revision conflict and new edits during a write all reconcile',async t=>{
  const db=database(t)
  const changes=[]
  const one=db.open('one',{onChange:()=>changes.push([...records.done])})
  db.beforeWrite=()=>{
    delete db.beforeWrite
    db.rows.set('one',{revision:1,payload:{done:['big-o'],practice:{all:{best:5,total:5,rounds:3}}}})
  }
  finish(arrays)
  records.logResult('practice','all',3,5)
  assert.equal(await one.sync(),true)
  assert.deepEqual(records.done,new Set(['big-o','arrays']))
  assert.equal(records.result('practice').rounds,4)
  assert.equal(records.result('practice').best,5)
  assert.equal(db.rows.get('one').revision,2)
  db.beforeWrite=()=>{
    delete db.beforeWrite
    const {payload}=db.rows.get('one')
    payload.done.push('memory')
    db.rows.set('one',{revision:3,payload})
    db.beforeWrite=()=>{
      delete db.beforeWrite
      records.logResult('practice','all',2,5)
    }
  }
  finish(stacks)
  assert.equal(await one.sync(),true)
  assert.deepEqual(records.done,new Set(['big-o','memory','arrays','stacks']))
  assert.equal(records.result('practice').rounds,5)
  assert.equal(db.rows.get('one').revision,5)
  assert.equal(one.dirty(),false)
  const count=changes.length
  await one.sync()
  assert.equal(changes.length,count)
})

test('storage refreshes other tabs, remote reset discards stale offline edits',async t=>{
  const db=database(t)
  const one=db.open()
  await one.sync()
  const key='dsalgolab:account:one'
  const shared={revision:1,payload:{done:['big-o']}}
  db.storage.set(key,JSON.stringify(shared))
  db.rows.set('one',shared)
  window.dispatchEvent(Object.assign(new Event('storage'),{key}))
  assert.equal(records.done.has('big-o'),true)
  db.offline=true
  finish(stacks)
  assert.equal(await one.sync(),false)
  db.rows.set('one',{revision:2,payload:{generation:'another-device-reset'}})
  db.offline=false
  assert.equal(await one.sync(),true)
  assert.equal(records.done.size,0)
  finish(arrays)
  assert.equal(await one.sync(),true)
  assert.deepEqual(db.rows.get('one').payload.done,['arrays'])
})

test('a delayed response after sign-out cannot replace guest records or another account', async t=>{
  const db=database(t)
  finish(arrays)
  db.rows.set('one',{revision:1,payload:{done:['stacks']}})
  let release
  db.beforeRead=()=>new Promise(resolve=>{release=resolve})
  const one=db.open()
  const syncing=one.sync()
  one.stop()
  assert.equal(records.last,arrays)
  delete db.beforeRead
  const two=db.open('two')
  release()
  assert.equal(await syncing,false)
  assert.equal(await two.sync(),true)
  assert.equal(records.done.size,0)
  assert.equal(db.writes,0)
  two.stop()
  assert.deepEqual(records.done,new Set(['arrays']))
})

test('malformed remote fields and blocked browser storage cannot leak guest data',async t=>{
  const db=database(t)
  db.rows.set('one',{revision:1,payload:{done:['bogus','memory'],positions:{unknown:1},recent:[null],
    practice:{all:{best:'3',rounds:2,total:5}},completedOn:{memory:'not a date'}}})
  delete globalThis.localStorage
  const one=db.open()
  assert.equal(await one.sync(),true)
  assert.deepEqual(records.done,new Set(['memory']))
  assert.equal(records.daily.size,0)
  assert.equal(records.result('practice').rounds,0)
  finish(stacks)
  assert.equal(await one.sync(),true)
  one.stop()
  assert.equal(records.last,null)
  assert.deepEqual(db.rows.get('one').payload.done,['memory','stacks'])
})

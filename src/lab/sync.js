import {index, topics} from './course.js'
import {guestProgress, sync as refreshRecords, useAccount} from './records.js'

const modes = ['practice','challenges']
const groups = ['all',...topics.map(t=>t.id)]
const list = v => Array.isArray(v) ? v : []
const integer = n => Number.isSafeInteger(n) && n >= 0
const validDay = day => typeof day==='string' && /^\d{4}-\d{2}-\d{2}$/.test(day)
const validScore = s => integer(s?.rounds) && integer(s.best) && integer(s.total) && s.best<=s.total && s.total>0

// Both the browser cache and API may contain old, malformed or unexpected data.
// Pick only known fields. In particular, never import preferences or tokens.
function progress(raw) {
  const data={positions:{},recent:[],done:[],completedOn:{},practice:{},challenges:{}}
  for(const id of index.keys()){
    if(integer(raw?.positions?.[id])) data.positions[id]=raw.positions[id]
    if(list(raw?.done).includes(id)){
      data.done.push(id)
      const day=raw.completedOn?.[id]
      if(validDay(day)) data.completedOn[id]=day
    }
  }
  for(const entry of list(raw?.recent)){
    if(index.has(entry?.id) && integer(entry.step) && !data.recent.some(r=>r.id===entry.id)){
      data.recent.push({id:entry.id,step:entry.step})
      data.positions[entry.id] ??= entry.step
    }
    if(data.recent.length===5) break
  }
  for(const mode of modes) for(const group of groups){
    const s=raw?.[mode]?.[group]
    if(validScore(s)) data[mode][group]={rounds:s.rounds,best:s.best,total:s.total}
  }
  return data
}

function mergeGuest(data, guest) {
  data.positions={...guest.positions,...data.positions}
  data.recent.push(...guest.recent.filter(r=>!data.recent.some(old=>old.id===r.id)))
  data.recent=data.recent.slice(0,5)
  for(const id of guest.done){
    if(!data.done.includes(id)) data.done.push(id)
    if(guest.completedOn[id]) data.completedOn[id] ??= guest.completedOn[id]
  }
  // A learner may import the same device more than once. Avoid duplicating rounds.
  for(const mode of modes) for(const [group,score] of Object.entries(guest[mode])){
    const saved=data[mode][group]
    if(!saved) data[mode][group]=score
    else {
      const better=score.best*saved.total>saved.best*score.total?score:saved
      data[mode][group]={...better,rounds:Math.max(saved.rounds,score.rounds)}
    }
  }
}

function apply(data, edit) {
  if(edit.type==='reset') Object.assign(data,progress(null))
  if(edit.type==='import') mergeGuest(data,progress(edit.guest))
  if(edit.type==='visit'){
    const {id,step,day}=edit
    if(!index.has(id) || !integer(step)) return
    data.positions[id]=step
    data.recent=[{id,step}, ...data.recent.filter(v=>v.id!==id).slice(0,4)]
    if(step===index.get(id).frameCount-1 && !data.done.includes(id)){
      data.done.push(id)
      if(validDay(day)) data.completedOn[id]=day
    }
  }
  if(edit.type==='score'){
    const {mode,group,points,total}=edit
    if(!modes.includes(mode)||!groups.includes(group)||!integer(points)||!integer(total)||points>total||!total) return
    const prev=data[mode][group]
    data[mode][group]={rounds:(prev?.rounds??0)+1,best:Math.max(prev?.best??0,points),total}
  }
}

// Each edit gets its own key so concurrent tabs don't overwrite an unsent
// score or bookmark. Replaying these edits against the latest server revision
// preserves changes from other devices. A reset starts a new generation.
function replay(payload, edits) {
  const data=progress(payload)
  const seen=new Set(list(payload?.applied).filter(value=>typeof value==='string'))
  let generation=typeof payload?.generation==='string'?payload.generation:''
  for(const edit of edits){
    if(seen.has(edit.key)) continue
    if(edit.generation!==undefined && edit.generation!==generation) continue
    apply(data,edit)
    if(edit.type==='reset') generation=edit.key
    seen.add(edit.key)
  }
  // Keep a bounded receipt list so retrying a committed write after a network
  // interruption cannot award the same quiz twice.
  return {...data,generation,applied:[...seen].slice(-256)}
}

const memory = new Map()
function read(key){
  try { return memory.has(key) ? memory.get(key) : JSON.parse(localStorage.getItem(key)) }
  catch { return null }
}
function write(key,value){
  try {
    if(value==null) localStorage.removeItem(key)
    else localStorage.setItem(key,JSON.stringify(value))
    memory.delete(key)
  } catch {
    if(value==null) memory.delete(key)
    else memory.set(key,value)
  }
}

let active
export function connect(client,user,{onChange=()=>{},onStatus=()=>{}}={}) {
  if(!user?.id) throw Error('A signed-in user is required')
  active?.stop()
  const key='dsalgolab:account:'+user.id
  const prefix=key+':edit:'
  const table=()=>client.from('dsalgolab_progress')
  let stopped=false, timer, flight, lastTime=0
  let snapshot=read(key)
  let local
  let pending=[]
  function load() {
    const cached=read(key)
    if(cached?.revision > (snapshot?.revision??0)) snapshot=cached
    const keys=new Set(memory.keys())
    try {
      for(let i=0;i<localStorage.length;i++) keys.add(localStorage.key(i))
    } catch { /* Session-only storage */ }
    pending=[]
    for(const id of keys){
      if(!id?.startsWith(prefix)) continue
      const event=read(id)
      if(event && typeof event.key==='string' && id===prefix+event.key && integer(event.time)) pending.push(event)
    }
    pending.sort((a,b)=>a.time-b.time || a.key.localeCompare(b.key))
    lastTime=Math.max(lastTime,pending.at(-1)?.time??0)
    return replay(snapshot?.payload,pending)
  }
  function refresh() {
    const next=load()
    const changed=JSON.stringify(progress(local))!==JSON.stringify(progress(next))
    local=next
    if(!changed) return
    refreshRecords()
    onChange()
  }
  function schedule() {
    clearTimeout(timer)
    timer=setTimeout(sync,400)
    onStatus('saving')
  }
  function edit(change) {
    if(stopped) return
    const uid=crypto.getRandomValues(new Uint32Array(4)).join('-')
    const event={...change,key:uid,time:Math.max(Date.now(),lastTime+1)}
    if(snapshot || local.generation) event.generation=local.generation
    write(prefix+event.key,event)
    local=load()
    schedule()
  }
  async function run() {
    onStatus('syncing')
    let conflicts=0
    while(!stopped && conflicts<5){
      const {data:row,error}=await table().select('payload,revision').eq('user_id',user.id).maybeSingle()
      if(stopped) return false
      if(error) throw error
      load()
      let next=row??{revision:0,payload:{}}
      if(next.revision<(snapshot?.revision??0)){ conflicts++; continue }
      const batch=pending.slice(0,128)
      const payload=replay(next.payload,batch)
      const receipts=new Set(list(next.payload?.applied))
      if(payload.applied.some(id=>!receipts.has(id))){
        const request=row
          ? table().update({payload}).eq('user_id',user.id).eq('revision',row.revision)
          : table().insert({user_id:user.id,payload})
        const result=await request.select('revision').maybeSingle()
        if(stopped) return false
        if(result.error?.code==='23505'||(!result.error&&!result.data)){ conflicts++; continue }
        if(result.error) throw result.error
        next={revision:result.data.revision,payload}
      }
      snapshot=next
      if((read(key)?.revision??-1)<next.revision) write(key,snapshot)
      for(const event of batch) write(prefix+event.key,null)
      refresh()
      if(!pending.length){
        clearTimeout(timer)
        onStatus('saved')
        return true
      }
    }
    return false
  }
  function sync() {
    if(stopped) return Promise.resolve(false)
    if(!flight) flight=run().catch(()=>false).then(ok=>{
      if(!ok && !stopped) onStatus('offline')
      return ok
    }).finally(()=>{ flight=undefined })
    return flight
  }
  function storage(e) {
    if(stopped || !(e.key===key || e.key?.startsWith(prefix))) return
    refresh()
    if(pending.length) schedule()
  }
  const check=()=>{ if(!globalThis.document?.hidden || pending.length) void sync() }
  const poll=setInterval(check,60000)
  globalThis.window?.addEventListener('storage',storage)
  globalThis.window?.addEventListener('online',check)
  globalThis.document?.addEventListener('visibilitychange',check)
  local=load()
  useAccount({get data(){return local},edit})
  const connection={
    sync,
    dirty:()=>!stopped && pending.length>0,
    hasGuest() {
      if(stopped) return false
      const merged=progress(local)
      const before=JSON.stringify(merged)
      mergeGuest(merged,progress(guestProgress()))
      return before!==JSON.stringify(progress(merged))
    },
    importGuest(){
      if(!connection.hasGuest()) return
      edit({type:'import',guest:progress(guestProgress())})
      refreshRecords()
      onChange()
    },
    stop({signOut=false}={}){
      if(stopped) return
      stopped=true
      // Forget downloaded data on sign-out. An offline queue needs its
      // baseline for safe replay when the same learner returns.
      if(signOut && !pending.length) write(key,null)
      clearInterval(poll)
      clearTimeout(timer)
      globalThis.window?.removeEventListener('storage',storage)
      globalThis.window?.removeEventListener('online',check)
      globalThis.document?.removeEventListener('visibilitychange',check)
      active=undefined
      useAccount(null)
      onChange()
    }
  }
  active=connection
  onChange()
  void sync()
  return connection
}

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { chapterHandler } from '../api/chapters.js'
import { sharedKey, sharedUrl } from '../shared-project.mjs'
import { languages } from '../src/lab/languages.js'

const bearer = 'Bearer header.payload.signature'
const learner = {
  id: 'learner', role: 'authenticated', email: 'learner@example.invalid',
  email_confirmed_at: '2026-01-01T00:00:00Z', is_anonymous: false
}

async function run({ method='GET', url='/api/chapters', host='dsalgolab.vercel.app',
  authorization=bearer, env={}, verify=()=>Response.json(learner),
  resource=()=>Buffer.from('course content') }={}) {
  const requests=[], reads=[], headers={}
  const handler=chapterHandler({
    env,
    request(path, options) { requests.push({path, options}); return verify() },
    read(path) { reads.push(path); return resource() }
  })
  const res={
    setHeader(name,value) { headers[name]=value },
    writeHead(status,extra) { this.status=status; Object.assign(headers,extra) },
    end(body) { this.body=body.toString() }
  }
  await handler({method,url,headers:{host,authorization}},res)
  assert.equal(headers['Cache-Control'],'private, no-store')
  assert.equal(headers['X-Content-Type-Options'],'nosniff')
  assert.equal(headers['Cross-Origin-Resource-Policy'],'same-origin')
  if (res.status!==200) {
    assert.doesNotMatch(res.body,/course content|signature|internal detail/i)
    assert.ok(JSON.parse(res.body).error)
  }
  return {status:res.status,body:res.body,requests,reads,headers}
}

test('guest requests and unsupported paths never reach Auth or private files', async()=>{
  for (const [options,status] of [
    [{authorization:null,host:'localhost'},401],[{authorization:'Bearer malformed'},401],
    [{authorization:'Basic user'},401],[{method:'POST'},405],
    [{url:'/api/chapters.js'},404],[{url:'/api/chapters?locale=../course.mjs'},404],
    [{url:'/api/chapters?locale=hi&locale=ar'},404],[{url:'/api/chapters?locale=__proto__'},404],
    [{url:'/api/chapters?file=course.mjs'},404],
    [{host:'preview.vercel.app'},503],[{env:{DSALGOLAB_GUEST_ONLY:'1'}},503],
    [{env:{DSALGOLAB_SUPABASE_URL:sharedUrl}},503],
    [{env:{DSALGOLAB_SUPABASE_URL:sharedUrl+'.example.org',DSALGOLAB_SUPABASE_PUBLISHABLE_KEY:sharedKey}},503]
  ]) {
    const result=await run(options)
    assert.equal(result.status,status)
    assert.deepEqual(result.requests,[])
    assert.deepEqual(result.reads,[])
  }
})

test('Auth outages, expired credentials, anonymous and unconfirmed users fail closed',async()=>{
  for (const [verify,status] of [
    [()=>new Response(null,{status:401}),401],
    [()=>new Response(null,{status:503}),503],
    [()=>{throw Error('internal detail')},503],
    [()=>Response.json({...learner,is_anonymous:true}),403],
    [()=>Response.json({...learner,role:'anon',user_metadata:{role:'authenticated'}}),403],
    [()=>Response.json({...learner,email_confirmed_at:null}),403]
  ]) {
    const result=await run({verify})
    assert.equal(result.status,status)
    assert.equal(result.requests.length,1)
    assert.deepEqual(result.reads,[])
  }
})

test('a verified learner gets only the requested lesson bundle or locale',async()=>{
  for (const lang of Object.keys(languages)) {
    const url='/api/chapters'+(lang==='en'?'':'?locale='+lang)
    const result=await run({url})
    assert.equal(result.status,200)
    assert.equal(result.body,'course content')
    assert.equal(result.requests.length,1)
    const {path,options}=result.requests[0]
    assert.equal(path,sharedUrl+'/auth/v1/user')
    assert.deepEqual(options.headers,{authorization:bearer,apikey:sharedKey})
    assert.equal(options.redirect,'error')
    assert.equal(options.cache,'no-store')
    assert.ok(options.signal instanceof AbortSignal)
    assert.deepEqual(result.reads,[join(process.cwd(),'private-course',lang==='en'?'course.mjs':lang+'.json')])
    assert.match(result.headers['Content-Type'],lang==='en'?/^text\/javascript/:/^application\/json/)
  }
})

test('local projects require explicit settings and missing assets stay private',async()=>{
  const url='https://abcdefghijklmnopqrst.supabase.co',key='sb_publishable_0123456789abcdef'
  const result=await run({host:'localhost',env:{
    DSALGOLAB_SUPABASE_URL:url+'/',DSALGOLAB_SUPABASE_PUBLISHABLE_KEY:key
  },resource:()=>{throw Error('internal detail')}})
  assert.equal(result.status,503)
  assert.equal(result.requests[0].path,url+'/auth/v1/user')
  assert.equal(result.requests[0].options.headers.apikey,key)
})

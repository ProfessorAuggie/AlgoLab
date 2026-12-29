import {test} from 'node:test'
import assert from 'node:assert/strict'
import {publicConfig} from '../account-build.mjs'
import {runInNewContext} from 'node:vm'

const url='https://abcdefghijklmnopqrst.supabase.co'
const key='sb_publishable_0123456789abcdef'
const config=(url,key)=>publicConfig({
  DSALGOLAB_SUPABASE_URL:url,
  DSALGOLAB_SUPABASE_PUBLISHABLE_KEY:key,
  SUPABASE_SERVICE_ROLE_KEY:'private-server-value',
  DATABASE_URL:'private-database-connection'
})

test('only the exact production origin defaults to CodeNerve, with a guest-only override',()=>{
  const source=config()
  assert.doesNotMatch(source,/private-/)
  function settings(origin) {
    const js=source.replaceAll('export const','const') + '\n;[supabaseUrl,publishableKey]'
    return Array.from(runInNewContext(js, {location:{origin}}))
  }
  for(const origin of ['http://127.0.0.1:5173','https://preview.vercel.app',
    'https://dsalgolab.vercel.app.example.com','http://dsalgolab.vercel.app']) {
    assert.deepEqual(settings(origin),['',''])
  }
  const [liveUrl,liveKey]=settings('https://dsalgolab.vercel.app')
  assert.equal(liveUrl,'https://qscgzxvlidgpgojhiqod.supabase.co')
  assert.match(liveKey,/^sb_publishable_[a-zA-Z0-9_-]{16,}$/)
  assert.equal(publicConfig({DSALGOLAB_GUEST_ONLY:'1'}),'export const supabaseUrl = ""\nexport const publishableKey = ""\n')
})

test('the build exposes only the project URL and publishable client key',()=>{
  assert.equal(config(url+'/',key),`export const supabaseUrl = "${url}"\nexport const publishableKey = "${key}"\n`)
})
test('partial configuration, private keys and untrusted hosts fail the build',()=>{
  for (const args of [[url],['',key],[url,'sb_secret_0000000000000000'],[url,'private-server-value'],
    [url+'.example.org',key],['https://example.org',key],[url.replace('https:', 'http:'),key]]) {
    assert.throws(()=>config(...args),/publishable/)
  }
})

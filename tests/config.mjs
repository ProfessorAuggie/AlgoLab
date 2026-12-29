import {test} from 'node:test'
import assert from 'node:assert/strict'
import {publicConfig} from '../account-build.mjs'

const url='https://abcdefghijklmnopqrst.supabase.co'
const key='sb_publishable_0123456789abcdef'
const config=(url,key)=>publicConfig({
  DSALGOLAB_SUPABASE_URL:url,
  DSALGOLAB_SUPABASE_PUBLISHABLE_KEY:key,
  SUPABASE_SERVICE_ROLE_KEY:'private-server-value',
  DATABASE_URL:'private-database-connection'
})

test('guest builds have no account configuration or private server settings',()=>{
  assert.equal(config(), 'export const supabaseUrl = ""\nexport const publishableKey = ""\n')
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

import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { build } from 'esbuild'

// Public client settings for the same independent learners as CodeNerve.
// Never sign a local build, preview or fork into production by default.
const sharedUrl = 'https://qscgzxvlidgpgojhiqod.supabase.co'
const sharedKey = 'sb_publishable_nZPKZkMj1N-1P8pk4qun-A_W2rrvxVQ'

// The browser is allowed to receive exactly these two public values.
export function publicConfig(env = process.env) {
  const url = (env.DSALGOLAB_SUPABASE_URL || '').trim().replace(/\/$/, '')
  const key = (env.DSALGOLAB_SUPABASE_PUBLISHABLE_KEY || '').trim()
  if ((url || key) && (!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) ||
      !/^sb_publishable_[a-zA-Z0-9_-]{16,}$/.test(key))) {
    throw new Error('Provide a DSAlgo Lab Supabase project URL and its sb_publishable_ key together.')
  }
  if(env.DSALGOLAB_GUEST_ONLY === '1') return 'export const supabaseUrl = ""\nexport const publishableKey = ""\n'
  if(!url) {
    return 'const live = globalThis.location?.origin === "https://dsalgolab.vercel.app"\n' +
      'export const supabaseUrl = live ? ' + JSON.stringify(sharedUrl) + ' : ""\n' +
      'export const publishableKey = live ? ' + JSON.stringify(sharedKey) + ' : ""\n'
  }
  return 'export const supabaseUrl = ' + JSON.stringify(url) +
    '\nexport const publishableKey = ' + JSON.stringify(key) + '\n'
}

export function siteConfig() {
  if (!process.env.VERCEL && existsSync('.env.local')) process.loadEnvFile('.env.local')
  return publicConfig()
}

// Keep the SDK separate from the lessons and serve it from the same origin.
export async function authBundle() {
  const result = await build({
    stdin:{contents:"export {createClient} from '@supabase/supabase-js'",resolveDir:process.cwd()},
    bundle:true, format:'esm', platform:'browser', target:'es2022', minify:true,
    legalComments:'eof', write:false
  })
  const paths = ['@supabase/supabase-js/LICENSE', '@supabase/phoenix/LICENSE.md',
    'tslib/LICENSE.txt', 'iceberg-js/LICENSE']
  const licenses = await Promise.all(paths.map(path => readFile('node_modules/' + path, 'utf8')))
  return result.outputFiles[0].text + '\n/*!\n' + licenses.join('\n') + '\n*/\n'
}

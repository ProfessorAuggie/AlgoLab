import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { sharedKey, sharedUrl } from '../shared-project.mjs'
import { languages } from '../src/lab/languages.js'

// The request never chooses a file path, project URL or API key.
const locales = new Map(Object.keys(languages).filter(code => code !== 'en')
  .map(code => [code, code + '.json']))

function project(host, env) {
  if (env.DSALGOLAB_GUEST_ONLY === '1') return null
  const url = (env.DSALGOLAB_SUPABASE_URL || '').trim().replace(/\/$/, '')
  const key = (env.DSALGOLAB_SUPABASE_PUBLISHABLE_KEY || '').trim()
  if (!url && !key) {
    return host === 'dsalgolab.vercel.app' ? { url: sharedUrl, key: sharedKey } : null
  }
  if (!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) ||
      !/^sb_publishable_[a-zA-Z0-9_-]{16,}$/.test(key)) return null
  return { url, key }
}

export function chapterHandler({ env = process.env, request = fetch, read = readFile } = {}) {
  return async function chapters(req, res) {
    res.setHeader('Cache-Control', 'private, no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
    function fail(status, error) {
      if (status === 401) res.setHeader('WWW-Authenticate', 'Bearer')
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ error }))
    }
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET')
      return fail(405, 'GET required')
    }
    const authorization = req.headers.authorization
    if (typeof authorization !== 'string' ||
        !/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/i.test(authorization)) {
      return fail(401, 'Sign in required')
    }
    const config = project(req.headers.host, env)
    if (!config) return fail(503, 'Accounts unavailable')

    let url
    try { url = new URL(req.url, 'http://localhost') }
    catch { return fail(400, 'Invalid request') }
    const params = url.searchParams
    const filename = params.size ? locales.get(params.get('locale')) : 'course.mjs'
    if (url.pathname !== '/api/chapters' || !filename || params.size > 1) {
      return fail(404, 'Unknown course resource')
    }

    // Validate the session with Supabase each time, never with browser data.
    try {
      const response = await request(config.url + '/auth/v1/user', {
        headers: { authorization, apikey: config.key },
        redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(8000)
      })
      if ([400, 401, 403].includes(response.status)) return fail(401, 'Sign in required')
      if (!response.ok) return fail(503, 'Could not verify sign-in')
      const user = await response.json()
      if (!user?.id || user.role !== 'authenticated' || user.is_anonymous ||
          !user.email || !user.email_confirmed_at) return fail(403, 'Verified email required')
    } catch {
      return fail(503, 'Could not verify sign-in')
    }

    let body
    try { body = await read(join(process.cwd(), 'private-course', filename)) }
    catch { return fail(503, 'Course temporarily unavailable') }
    const type = params.size ? 'application/json' : 'text/javascript'
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' })
    res.end(body)
  }
}

export default chapterHandler()

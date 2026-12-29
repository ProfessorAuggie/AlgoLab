import { createServer } from 'node:http'
import { readFile, realpath } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { authBundle, siteConfig } from './account-build.mjs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const generated = new Map([
  ['lab/config.js', Buffer.from(siteConfig())],
  ['lab/supabase.js', await authBundle()]
])
const root = await realpath(fileURLToPath(new URL('src/', import.meta.url)))
const port = Number(process.env.PORT || 5173)
const host = '127.0.0.1'
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.woff2', 'font/woff2'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.ico', 'image/x-icon']
])
const app = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return response.writeHead(405, { Allow: 'GET, HEAD' }).end()
  }
  const pathname = request.url.split('?')[0]
  const name = pathname === '/' ? 'index.html' : pathname.slice(1)
  const type = types.get(extname(name))
  if (!type || !/^\/(?:assets\/(?:lessons\/)?|lab\/)?[\w.-]*$/.test(pathname)) {
    return response.writeHead(404).end('Not found')
  }
  try {
    let data = generated.get(name)
    if (!data) {
      const filename = await realpath(resolve(root, name))
      if (!filename.startsWith(root + sep)) return response.writeHead(404).end()
      data = await readFile(filename)
    }
    response.writeHead(200, {
      'Content-Type': type, 'Content-Length': data.length,
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'
    })
    response.end(request.method === 'GET' ? data : undefined)
  } catch {
    response.writeHead(404).end('Not found')
  }
})
app.on('error', err => {
  if (err.code === 'EADDRINUSE') app.listen(0, host)
  else throw err
})
app.on('listening', () => {
  console.log('DSAlgo Lab')
  console.log('Open http://' + host + ':' + app.address().port + '/')
})
app.listen(port, host)

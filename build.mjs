import { cp, mkdir, readFile, writeFile, readdir, unlink } from 'node:fs/promises'
import { join } from 'node:path'

// Use a dedicated build directory. Remove outdated browser bundles left by older builds.
const files = ['lab', 'favicon.ico', 'icon.png', 'share.png', 'LICENSE.txt']
await mkdir('dist', { recursive: true })
for (const item of await readdir('dist', {withFileTypes:true})) {
  if (item.isDirectory() && item.name === 'assets') {
    for (const asset of await readdir('dist/assets', {withFileTypes:true})) {
      if (asset.isFile() && /\.(?:js|css|woff2)$/.test(asset.name))
        await unlink(join('dist', item.name, asset.name))
    }
  }
  if (item.isFile() && ['apple-touch-icon.png', 'og.png'].includes(item.name))
    await unlink(join('dist', item.name))
}
for (const file of files) await cp(file, join('dist', file), {recursive:true})
let html = await readFile('index.html','utf8')
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
if (host) {
  try {
    const base = new URL(host.includes('://') ? host : 'https://' + host)
    if (/^https?:$/.test(base.protocol) && !base.username && !base.password) {
      base.search = base.hash = ''
      if (!base.pathname.endsWith('/')) base.pathname += '/'
      html = html.replace('./share.png', new URL('share.png', base).href)
    }
  } catch { /* Relative links also support local builds. */ }
}
await writeFile('dist/index.html',html)
console.log('Built DSAlgo Lab in dist')

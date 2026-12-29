import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
await mkdir('dist', { recursive: true })
await cp('src', 'dist', { recursive: true })
await cp('licenses', 'dist/licenses', { recursive: true })
await cp('NOTICE.md', 'dist/NOTICE.md')

const html = await readFile('src/index.html', 'utf8')
const site = html.replace('./share.png', 'https://dsalgolab.vercel.app/share.png')
await writeFile('dist/index.html', site)
console.log('Built DSAlgo Lab in dist')

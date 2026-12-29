import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
// Build from a clean output directory so retired files cannot be republished.
await rm('dist', { recursive: true, force: true })
await mkdir('dist')
await cp('src', 'dist', { recursive: true })
await cp('licenses', 'dist/licenses', { recursive: true })

const html = await readFile('src/index.html', 'utf8')
const site = html.replace('./share.png', 'https://dsalgolab.vercel.app/share.png')
await writeFile('dist/index.html', site)
console.log('Built DSAlgo Lab in dist')

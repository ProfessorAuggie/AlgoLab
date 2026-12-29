import { buildCourse, publicAsset } from './course-build.mjs'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { authBundle, siteConfig } from './account-build.mjs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const config = siteConfig()
const sdk = await authBundle()
// Build from a clean output directory so retired files cannot be republished.
await rm('dist', { recursive: true, force: true })
await mkdir('dist')
await cp('src', 'dist', { recursive: true, filter:publicAsset })
await buildCourse()
await writeFile('dist/lab/config.js', config)
await writeFile('dist/lab/supabase.js', sdk)
await cp('licenses', 'dist/licenses', { recursive: true })

const html = await readFile('src/index.html', 'utf8')
const site = html.replace('./share.png', 'https://dsalgolab.vercel.app/share.png')
await writeFile('dist/index.html', site)
// A public build may never contain a private lesson module, quiz or example.
const {course} = await import('./dist/lab/course.js')
const files = new Set(await readdir('dist/assets/lessons'))
const free = course.filter(item=>item.topic<2)
const protectedItems = course.filter(item=>item.topic>=2)
if (free.length!==13 || !free.every(item=>item.steps && item.quiz) ||
    protectedItems.some(item=>item.steps || item.code || item.quiz || item.summary || files.has(item.id+'.js'))) {
  throw Error('Guest course contains unexpected lesson content')
}
console.log('Built DSAlgo Lab with '+free.length+' guest lessons and '+protectedItems.length+' protected lessons')

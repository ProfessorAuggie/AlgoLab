import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, relative, sep } from 'node:path'
import { frames } from './src/lab/frames.js'
import { course, index } from './src/lab/course.js'
import { languages } from './src/lab/languages.js'
import { insights } from './src/lab/insights.js'
import hindi from './src/lab/hindi.js'
import { isFree } from './src/lab/access.js'

const free = id=>isFree(index.get(id)?.topic)
const preview = data=>Object.fromEntries(Object.entries(data).filter(([id])=>free(id)))
const json = JSON.stringify

// Publish a catalogue of all titles, but ship guest lesson content only.
export async function buildCourse() {
  await mkdir('private-course',{recursive:true})
  await mkdir('dist/assets/lessons',{recursive:true})
  const titles = {}
  for (const {id} of course) titles[id]=free(id)?hindi[id]:[hindi[id][0]]
  await writeFile('dist/lab/hindi.js','export default '+json(titles))
  await writeFile('dist/lab/insights.js','export const insights = '+json(preview(insights)))
  for (const name of ['seq','collections','networks','decisions']) {
    const {default:items}=await import('./src/lab/'+name+'.js')
    const entries=items.map(item=>{
      const {id,title,topic,frameCount}=item
      return free(id) ? item : {id,title,topic,frameCount}
    })
    await writeFile('dist/lab/'+name+'.js','export default '+json(entries))
  }

  // Substitute title-only placeholders for private factories in the guest
  // renderer. Lesson modules and translated steps stay out of the public tree.
  const source=await readFile('src/assets/app.js','utf8')
  const guest=source.replace(/^import (\w+) from "\.\/lessons\/([\w-]+)\.js";$/gm,
    (line, factory, id)=>free(id)?line:'const '+factory+' = () => ({id:'+json(id)+'});')
  await writeFile('dist/assets/app.js',guest)
  for (const item of course) {
    if (free(item.id) && item.id in frames) {
      const file='assets/lessons/'+item.id+'.js'
      await cp('src/'+file,'dist/'+file)
    }
  }
  for(const lang of Object.keys(languages)) {
    if(lang==='en') continue
    const base='assets/i18n-'+lang
    const {n,t}=await import('./src/'+base+'.js')
    const later=await import('./src/'+base+'-later.js')
    const lessons={...n.default,...later.n.default,...later.t.default}
    await writeFile('dist/'+base+'.js','export const n={default:'+json(preview(n.default))+'},t={default:'+json(t.default)+'}')
    await writeFile('private-course/'+lang+'.json',json({lessons,shared:t.default}))
  }

  // This module and its translations are packaged with the function only.
  // No language packs are bundled into the JS. Load the requested one on demand.
  const result=await build({
    stdin:{contents:`
      export * as renderer from './src/assets/app.js'
      export {course} from './src/lab/course.js'
      export {insights} from './src/lab/insights.js'
      export {default as hindi} from './src/lab/hindi.js'`,resolveDir:process.cwd()},
    plugins:[{name:'separate-translations',setup(builder){
      builder.onLoad({filter:/\/i18n-[\w-]+\.js$/},()=>({contents:'export const n={}, t={}'}))
    }}],
    bundle:true,format:'esm',minify:true,target:'es2022',charset:'utf8',write:false
  })
  const module=result.outputFiles[0].contents
  const checksum=createHash('sha256').update(module).digest('base64')
  await writeFile('private-course/course.mjs',module)
  await writeFile('dist/lab/course-digest.js','export default '+json(checksum))
}

// Never copy private material even transiently into a directory served to guests.
export function publicAsset(file) {
  const path = relative('src', file).split(sep).join('/')
  return !path.startsWith('assets/lessons') && !path.startsWith('assets/i18n-') &&
    !['app.js','additional.js','hindi.js','insights.js','seq.js','collections.js','networks.js','decisions.js'].includes(basename(file))
}

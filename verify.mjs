import { readFileSync, readdirSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { fileURLToPath } from 'node:url'
import { course, index } from './src/lab/course.js'
import { frames } from './src/lab/frames.js'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))

const modules = readdirSync('src/assets/lessons').filter(name => name.endsWith('.js'))
const entries = ['app.js', 'additional.js'].map(name => readFileSync('src/assets/' + name, 'utf8')).join('\n')
assert.deepEqual(modules.sort(), Object.keys(frames).map(id => id + '.js').sort())
for (const file of modules) {
  const id = file.slice(0, -3)
  assert(index.has(id), 'Missing course entry for ' + id)
  assert(entries.includes('./lessons/' + file), 'Missing import for ' + file)
  assert.equal(typeof (await import('./src/assets/lessons/' + file)).default, 'function', file)
}
for (const item of course) {
  assert(Number.isInteger(item.frameCount) && item.frameCount > 0, item.id)
  if (!Object.hasOwn(frames, item.id)) assert.equal(item.frameCount, item.steps.length, item.id)
}
const steps = course.reduce((total, item) => total + item.frameCount, 0)
assert.equal(course.length, 92)
assert.equal(steps, 571)
console.log('Verified ' + course.length + ' lessons and ' + steps + ' walkthrough steps.')

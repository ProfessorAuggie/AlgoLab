import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))

const manifest = JSON.parse(readFileSync('snapshot-sha256.json', 'utf8'))
for (const [file, hash] of Object.entries(manifest)) {
  assert.equal(createHash('sha256').update(readFileSync('snapshot/' + file)).digest('hex'), hash, file)
}
console.log('Verified ' + Object.keys(manifest).length + ' original browser files.')
const modules = readdirSync('src/assets/lessons').filter(name => name.endsWith('.js'))
const entries = ['app.js', 'additional.js'].map(name => readFileSync('src/assets/' + name, 'utf8')).join('\n')
for (const file of modules) {
  assert(entries.includes('./lessons/' + file), 'Missing import for ' + file)
  assert.equal(typeof (await import('./src/assets/lessons/' + file)).default, 'function', file)
}
assert.equal(modules.length, 86)
console.log('Loaded all 86 lesson modules.')

import { examples } from '../src/lab/examples.js'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { course, topics, index, lessonUrl, topicById } from '../src/lab/course.js'
import { diagram, parseRows } from '../src/lab/diagram.js'
import { escape, network, shortest } from '../src/lab/art.js'
import { miniature } from '../src/lab/miniatures.js'
import { insights } from '../src/lab/insights.js'
import { languages, words } from '../src/lab/languages.js'
import hindi from '../src/lab/hindi.js'
import { matchesLesson } from '../src/lab/translate.js'
import { topicNames } from '../src/lab/topicNames.js'

function text(value, where) {
  assert.ok(typeof value === 'string' && value.trim(), `${where} needs nonempty text`)
}

function distinct(values, where) {
  const keys = values.map(v => v.trim().normalize().replace(/\s+/g, ' ').toLowerCase())
  assert.equal(new Set(keys).size, keys.length, `${where} contains duplicates`)
}

// The renderers emit a small subset of HTML and SVG with quoted attributes.
// Check that subset and tag nesting without requiring a DOM or an HTML parser.
const tags = new Set('div strong b span svg g text title path polyline circle rect'.split(' '))
function checkMarkup(html, where) {
  text(html, where)
  assert.doesNotMatch(html, /\b(?:undefined|NaN|Infinity)\b|\son\w+\s*=/i, where)
  const stack = []
  const tag = /<(\/?)([a-z]+)(?:\s+[\w-]+="[^"<>]*")*\s*(\/?)>/g
  const rest = html.replace(tag, (_, close, name, selfClosing) => {
    assert.ok(tags.has(name), `${where} has unexpected tag ${name}`)
    if (close) {
      assert.ok(!selfClosing, where)
      assert.equal(stack.pop(), name, `${where} has an unmatched closing tag`)
    } else if (!selfClosing) stack.push(name)
    return ''
  })
  assert.doesNotMatch(rest, /[<>]/, `${where} has malformed markup`)
  assert.deepEqual(stack, [], `${where} has unclosed tags`)
}

test('the syllabus and lookup tables agree on all 92 lessons', () => {
  assert.equal(course.length, 92)
  assert.equal(index.size, course.length)
  assert.equal(topics.length, 14)
  distinct(topics.map(t => t.id), 'Topic IDs')
  distinct(course.map(x => x.id), 'Lesson IDs')
  assert.deepEqual(topics.flatMap(t => t.items), course)
  for (const [i, topic] of topics.entries()) {
    assert.equal(topicById(topic.id), topic)
    assert.equal(topic.i, i, topic.id)
    assert.ok(topic.items.length, topic.id)
    text(topic.name, topic.id)
    checkMarkup(miniature(topic.symbol), topic.id)
    for (const lesson of topic.items) {
      assert.equal(lesson.topic, i, lesson.id)
      assert.equal(index.get(lesson.id), lesson, lesson.id)
      assert.match(lesson.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      assert.equal(lessonUrl(lesson), `#/${lesson.id}/1`)
    }
  }
})

test('lessons have searchable clues, code, complexity and distinct quiz choices', () => {
  for (const lesson of course) {
    const { id, quiz, code } = lesson
    text(insights[id], id + " missing key idea")
    for (const key of ['title', 'summary', 'time', 'space']) text(lesson[key], `${id} ${key}`)
    assert.ok(Array.isArray(code) && code.length, id)
    for (const line of code) text(line, `${id} pseudocode`)
    assert.ok(Array.isArray(quiz) && quiz.length === 5, `${id} quiz`)
    for (const part of quiz) text(part, `${id} quiz`)
    distinct(quiz.slice(1, 4), `${id} choices`)
  }
  distinct(course.map(x => x.title), 'Lesson titles')
  distinct(course.map(x => x.summary), 'Practice clues')
  distinct(course.map(x => x.quiz[0]), 'Quiz questions')
})

function checkBoard(data, id, where) {
  const rows = parseRows(data)
  assert.ok(rows.length >= 1 && rows.length <= 4, `${where} row count`)
  let cells = 0
  for (const [i, { label, items }] of rows.entries()) {
    assert.ok(data.split('|')[i].includes(':'), `${where} needs a label separator`)
    text(label, where)
    assert.ok(items.length >= 1 && items.length <= 9, `${where} cell count`)
    for (const item of items) {
      text(item.text, where)
      assert.ok([...item.text].length <= 6, `${where} oversized token ${item.text}`)
    }
    if (label === 'Tree') {
      assert.ok(items.length <= 7 && items[0].text !== '_', `${where} invalid tree`)
    } else if (label === 'Edges') {
      for (const item of items) assert.match(item.text, /^[A-Z][->][A-Z](-?\d+)?$/, where)
    } else cells += items.length
  }
  const html = diagram(data, id)
  checkMarkup(html, where)
  assert.match(html, /role="img"/, where)
  assert.ok(html.includes(`aria-label="${escape(data)}"`), `${where} missing diagram description`)
  assert.match(html, /class="[^"]*\bfocus\b/, `${where} missing highlight`)
  assert.equal(html.match(/class="diagram-cell\b/g)?.length ?? 0, cells, `${where} missing cells`)
  assert.equal(html.match(/<svg\b/g)?.length ?? 0, 1, `${where} missing drawings`)
}

test('every frame has a working bookmark, code line and rendered diagram', t => {
  let total = 0
  for (const lesson of course) {
    const { id, steps, code } = lesson
    assert.ok(Array.isArray(steps) && steps.length >= 6 && steps.length <= 8, `${id} frame count`)
    for (const [i, frame] of steps.entries()) {
      const where = `${id} frame ${i + 1}`
      assert.equal(lessonUrl(lesson, i), `#/${id}/${i + 1}`)
      assert.ok(Array.isArray(frame) && frame.length === 4, where)
      const [title, body, data, line] = frame
      for (const part of [title, body, data]) text(part, where)
      assert.ok(Number.isInteger(line) && line >= 1 && line <= code.length, `${where} code line ${line}`)
      checkBoard(data, id, where)
      total++
    }
  }
  t.diagnostic(`Rendered ${total} frames`)
})

test('diagram labels, cell values and accessible descriptions escape HTML', () => {
  assert.equal(escape(`<&>"'`), '&lt;&amp;&gt;&quot;&#39;')
  const html = diagram('A&B: *<tag> "x"', 'arrays')
  checkMarkup(html, 'Escaping')
  assert.match(html, />A&amp;B</)
  assert.match(html, />&lt;tag&gt;</)
  assert.match(html, />&quot;x&quot;</)
})

test('each locale supplies the full interface and all topic names', () => {
  const english = words('en')
  const names = topics.map(t => t.name)
  assert.equal(Object.keys(languages).length, 21)
  assert.deepEqual(topicNames('en'), names)
  for (const [locale, name] of Object.entries(languages)) {
    text(name, locale)
    const ui = words(locale)
    assert.deepEqual(Object.keys(ui).sort(), Object.keys(english).sort(), locale)
    for (const [key, value] of Object.entries(ui)) text(value, `${locale} ${key}`)
    const labels = topicNames(locale)
    assert.equal(labels.length, topics.length, locale)
    for (const label of labels) text(label, locale)
    distinct(labels, locale)
    if (locale !== 'en') {
      assert.notDeepEqual(ui, english, `${locale} interface fell back to English`)
      assert.notDeepEqual(labels, names, `${locale} topics fell back to English`)
    }
  }
  assert.deepEqual(words('unknown'), english)
  assert.deepEqual(topicNames('unknown'), names)
})

test('Dijkstra returns and displays the cheapest path to every homepage vertex', () => {
  // Independent solutions for the undirected graph, in destination order A through G.
  const paths = [['A', 0], ['AB', 4], ['AC', 2], ['ACD', 4], ['ACDE', 6], ['ACDF', 8], ['ACDEG', 9]]
  for (const [target, [letters, cost]] of paths.entries()) {
    const route = [...letters].map(c => c.charCodeAt(0) - 65)
    assert.deepEqual(shortest(target), { route, cost }, letters)
    const html = network(target)
    checkMarkup(html, letters)
    assert.ok(html.includes([...letters].join(' → ')), `Missing route ${letters}`)
    assert.ok(html.includes(`= ${cost}<`), `Wrong displayed cost for ${letters}`)
    assert.equal(html.match(/class="wire lit"/g)?.length ?? 0, route.length - 1, letters)
    assert.equal(html.match(/aria-pressed="true"/g)?.length ?? 0, target ? 1 : 0, letters)
  }
  assert.equal(network(), network(6))
})

test('Hindi lesson titles and overviews are complete and searchable', () => {
  const names = topicNames('hi')
  for (const item of course) {
    const [title, overview] = hindi[item.id]
    for (const field of [title, overview]) {
      assert.match(field, /[ऀ-ॿ]/, item.id)
      assert.ok(matchesLesson(item, names, field.toLowerCase()), item.id)
    }
  }
})

test('isometric diagrams reflect the current lesson data', () => {
  const frame = (key, i) => diagram(index.get(key).steps[i-1][2], key)
  const growth = frame('big-o', 1)
  for (const label of ['O(1)', 'O(log n)', 'O(n)', 'O(n²)', 'n = 2']) {
    assert.ok(growth.includes('>' + label + '</text>'), label)
  }
  assert.equal((growth.match(/class="deck"/g) || []).length, 4)
  assert.match(growth, />4 steps</)
  assert.match(frame('big-o', 7), />n = 8</)
  assert.match(frame('big-o', 7), />64 steps</)
  assert.match(frame('recursion', 3), />sumTo\(1\)</)
  assert.match(frame('arrays', 2), />Cells\[1\] = 4</)
  assert.match(frame('stacks', 6), />OUTPUT</)
  assert.match(frame('queues', 2), />Head</)
  assert.match(frame('linked-lists', 3), /class="link-tip"/)
  assert.match(frame('binary-search', 8), />Found</)
})

test('supplementary examples retain working diagrams and code lines', () => {
  for (const [id,example] of examples) {
    assert.ok(index.has(id))
    for (const [name,,data,line] of example.steps) {
      checkBoard(data,'example-'+id,name)
      assert.ok(example.code[line-1])
    }
  }
})

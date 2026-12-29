import { frames } from './frames.js'
import basics from './seq.js'
import collections from './collections.js'
import networks from './networks.js'
import decisions from './decisions.js'

const entries = [...basics, ...collections, ...networks, ...decisions]
export const index = new Map(entries.map(item => [item.id, item]))

// Each topic has a stable name for bookmarks and local quiz history.
const syllabus = [
  ['analysis','Algorithm essentials','curve','big-o memory recursion divide-and-conquer binary-exponentiation'],
  ['linear','Arrays & ranges','series','arrays dynamic-arrays prefix-sums two-pointers sliding-window maximum-subarray merge-intervals matrices'],
  ['links','Lists & queues','links','linked-lists reversing-a-list doubly-linked-lists fast-slow merge-sorted-lists queues deques circular-buffer'],
  ['history','Stacks & windows','stack','stacks balanced-brackets monotonic-stack monotonic-queue'],
  ['lookup','Hashing & caches','hash','sets-and-maps hash-tables collision-handling resizing lru-cache bloom-filters'],
  ['text','Text processing','text','pattern-matching kmp tries sequences edit-distance'],
  ['hierarchy','Trees & queries','tree','binary-trees tree-traversals binary-search-trees bst-deletion balanced-trees lowest-common-ancestor segment-trees fenwick-tree'],
  ['priority','Heaps & streams','heap','priority-queues binary-heaps building-a-heap heap-sort top-k median-of-a-stream'],
  ['order','Search & sort','order','binary-search binary-search-on-answer simple-sorts quick-sort quickselect merge-sort counting-radix-sort stability-and-limits'],
  ['networks','Exploring graphs','network','graph-representation breadth-first-search depth-first-search connected-components cycle-detection topological-sort strongly-connected-components union-find'],
  ['routes','Paths & spanning trees','path','shortest-paths a-star bellman-ford floyd-warshall minimum-spanning-trees prims-algorithm'],
  ['choices','Greedy & backtracking','branch','interval-scheduling huffman-coding when-greedy-fails subsets permutations maze n-queens p-vs-np'],
  ['reuse','Dynamic programming','grid','memoization tabulation grid-paths coin-change knapsack rod-cutting longest-increasing-subsequence'],
  ['numbers','Bits & arithmetic','bits','bits-and-masks bit-tricks bitsets euclid-gcd sieve-of-eratosthenes']
]

export const topics = syllabus.map(([id, name, symbol, list], i) => ({
  id, name, symbol, i, items: list.split(' ').map(key => {
    const item = index.get(key)
    if (!item) throw new Error('Missing entry ' + key)
    item.frameCount ??= frames[key] ?? item.steps.length
    item.topic = i
    return item
  })
}))
export const course = topics.flatMap(t => t.items)
if (new Set(course).size !== course.length || course.length !== entries.length) {
  throw new Error('Check for missing or duplicate topics')
}
export const topicById = id => topics.find(t => t.id === id)
export const lessonUrl = (item, i = 0) => '#/' + item.id + '/' + (i + 1)

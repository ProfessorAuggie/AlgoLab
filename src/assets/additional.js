import lessonHashTables from "./lessons/hash-tables.js";
import lessonCollisionHandling from "./lessons/collision-handling.js";
import lessonResizing from "./lessons/resizing.js";
import lessonSetsAndMaps from "./lessons/sets-and-maps.js";
import lessonBloomFilters from "./lessons/bloom-filters.js";
import lessonBinaryTrees from "./lessons/binary-trees.js";
import lessonTreeTraversals from "./lessons/tree-traversals.js";
import lessonLowestCommonAncestor from "./lessons/lowest-common-ancestor.js";
import lessonBinarySearchTrees from "./lessons/binary-search-trees.js";
import lessonBstDeletion from "./lessons/bst-deletion.js";
import lessonBalancedTrees from "./lessons/balanced-trees.js";
import lessonTries from "./lessons/tries.js";
import lessonSegmentTrees from "./lessons/segment-trees.js";
import lessonBinaryHeaps from "./lessons/binary-heaps.js";
import lessonBuildingAHeap from "./lessons/building-a-heap.js";
import lessonPriorityQueues from "./lessons/priority-queues.js";
import lessonTopK from "./lessons/top-k.js";
import lessonMedianOfAStream from "./lessons/median-of-a-stream.js";
import lessonHeapSort from "./lessons/heap-sort.js";
import lessonGraphRepresentation from "./lessons/graph-representation.js";
import lessonBreadthFirstSearch from "./lessons/breadth-first-search.js";
import lessonDepthFirstSearch from "./lessons/depth-first-search.js";
import lessonConnectedComponents from "./lessons/connected-components.js";
import lessonCycleDetection from "./lessons/cycle-detection.js";
import lessonTopologicalSort from "./lessons/topological-sort.js";
import lessonStronglyConnectedComponents from "./lessons/strongly-connected-components.js";
import lessonShortestPaths from "./lessons/shortest-paths.js";
import lessonBellmanFord from "./lessons/bellman-ford.js";
import lessonFloydWarshall from "./lessons/floyd-warshall.js";
import lessonUnionFind from "./lessons/union-find.js";
import lessonMinimumSpanningTrees from "./lessons/minimum-spanning-trees.js";
import lessonPrimsAlgorithm from "./lessons/prims-algorithm.js";
import lessonBinarySearch from "./lessons/binary-search.js";
import lessonBinarySearchOnAnswer from "./lessons/binary-search-on-answer.js";
import lessonSimpleSorts from "./lessons/simple-sorts.js";
import lessonMergeSort from "./lessons/merge-sort.js";
import lessonQuickSort from "./lessons/quick-sort.js";
import lessonQuickselect from "./lessons/quickselect.js";
import lessonCountingRadixSort from "./lessons/counting-radix-sort.js";
import lessonStabilityAndLimits from "./lessons/stability-and-limits.js";
import lessonIntervalScheduling from "./lessons/interval-scheduling.js";
import lessonHuffmanCoding from "./lessons/huffman-coding.js";
import lessonWhenGreedyFails from "./lessons/when-greedy-fails.js";
import lessonSubsets from "./lessons/subsets.js";
import lessonPermutations from "./lessons/permutations.js";
import lessonNQueens from "./lessons/n-queens.js";
import lessonMaze from "./lessons/maze.js";
import lessonMemoization from "./lessons/memoization.js";
import lessonTabulation from "./lessons/tabulation.js";
import lessonGridPaths from "./lessons/grid-paths.js";
import lessonKnapsack from "./lessons/knapsack.js";
import lessonCoinChange from "./lessons/coin-change.js";
import lessonLongestIncreasingSubsequence from "./lessons/longest-increasing-subsequence.js";
import lessonSequences from "./lessons/sequences.js";
import lessonEditDistance from "./lessons/edit-distance.js";
import lessonBitsAndMasks from "./lessons/bits-and-masks.js";
import lessonBitTricks from "./lessons/bit-tricks.js";
import lessonBitsets from "./lessons/bitsets.js";
import lessonPVsNp from "./lessons/p-vs-np.js";

import {
  A as e,
  C as t,
  D as n,
  E as r,
  O as i,
  S as a,
  T as o,
  _ as s,
  a as c,
  b as l,
  c as u,
  d,
  f,
  g as p,
  h as m,
  i as h,
  j as g,
  k as ee,
  l as _,
  m as v,
  n as y,
  o as b,
  p as x,
  r as S,
  s as C,
  t as w,
  u as T,
  v as E,
  w as D,
  x as O,
  y as k,
} from "./app.js";
var A = { side: 96, h: 22, r: 9 },
  j = -30 + A.h,
  te = h.h + 26,
  ne = { ease: `inOut`, dur: 760, arc: 40 },
  M = { ease: `drop`, dur: 300, land: 0.13 },
  re = 1100,
  ie = 380;
function ae(e, t) {
  let n = e.split(`|`);
  (t.querySelectorAll(`text`).forEach((e, t) => (e.textContent = n[t] ?? ``)),
    a(t));
}
function N(e, { keys: a, cells: s, rows: l = 1 }) {
  let p = Object.keys(a),
    m = x(s),
    y = T * 2 + l * u,
    S = { x: m / 2 + 60, y: y + 60 },
    w = [
      0,
      0,
      Math.round((y + m) * 0.9063 + 110),
      Math.round(150 + (m / 2 + y + 312) * 0.4226 + 60),
    ],
    O = [Math.round(y * 0.9063 + 55), 150],
    N = i(e, {
      view: w,
      origin: O,
      floor: -30,
      defs: E,
      room: { above: 110 },
      label: g(
        `Isometric diagram of a hash table: {n} numbered buckets, and a tray where a key is turned into a bucket number`,
        { n: s },
      ),
    }),
    P = T + (l - 1) * u,
    F = Array.from(
      { length: s },
      (e, t) =>
        `<path class="cell" d="${D.plate({ x: b + t * u + 3, y: P + 3, z: 30, w: u - 6, d: u - 6, r: 6 }).d}"/>`,
    ).join(``),
    I = Array.from(
      { length: s },
      (e, t) =>
        `<text class="t-face t-index" transform="${D.onFace.left(D.project(b + (t + 0.5) * u, y, 15))}">${t}</text>`,
    ).join(``);
  (N.add(`table`, {
    depth: 0,
    pivot: t({ w: m, d: y }),
    markup: r({ w: m, d: y, h: 30, r: 14, top: F, face: I }),
    update: ({ lit: e }, t) => d(t, (t) => (t === e ? `is-read` : ``)),
  }),
    N.add(`tray`, {
      depth: 1,
      pivot: t({ w: A.side, d: A.side }),
      markup: r({
        w: A.side,
        d: A.side,
        h: A.h,
        r: A.r,
        label: g(`HASH`),
        text: `t-tray`,
      }),
    }));
  for (let e of p)
    N.add(e, {
      className: `block`,
      depth: 20,
      pivot: f,
      markup: v(a[e].label, `t-word`),
    });
  for (let e of p)
    N.add(`val-${e}`, {
      className: `tag`,
      depth: 880,
      markup: n({ lines: [``], dx: -16, dy: -38, w: 32, lead: !1 }),
      setText: o,
    });
  for (let e = 0; e < s; e++)
    N.add(`link-${e}`, {
      className: `ptr`,
      depth: 600,
      props: { x1: 0, y1: 0, z1: 0, x2: 0, y2: 0, z2: 0 },
      draw: k.draw,
      markup: k.markup,
    });
  (N.add(`runner`, {
    className: `runner`,
    depth: 800,
    markup: `<circle r="6.500"/>`,
  }),
    N.add(`sum`, {
      className: `tag`,
      depth: 900,
      markup: n({ lines: [``, ``], dx: -190, dy: -34, w: 156 }),
      setText: ae,
    }),
    N.add(`say`, {
      className: `tag tag--coral`,
      depth: 910,
      markup: n({ lines: [``], dx: -66, dy: -62, w: 132 }),
      setText: o,
    }));
  let L = (e) => N.get(e).props.o > 0.001,
    R = (e, t = 0) => ({
      x: b + e * u + C,
      y: T + (l - 1 - t) * u + C,
      z: 0,
      g: 0,
      depth: 20 + (l - t) * 20 + e,
    }),
    oe = {
      x: S.x + (A.side - h.w) / 2,
      y: S.y + (A.side - h.d) / 2,
      z: j,
      g: j,
      depth: 90,
    },
    z = (e, t = 0) => ({
      x: e.x + h.w / 2,
      y: e.y + h.d / 2,
      z: e.z + h.h + t,
    }),
    se = (e) => ({ ...R(e), z: te, depth: 70 + e, cls: `is-lifted`, bob: 3 }),
    ce = new Map(),
    le = {};
  function ue(
    {
      table: e = {},
      tray: t = null,
      over: n = null,
      look: r = null,
      values: i = {},
      say: o = null,
    },
    l,
  ) {
    let u = l ? 700 : 0,
      d = {
        tray: {
          x: S.x,
          y: S.y,
          z: -30,
          g: -30,
          enter: { z: 130 },
          ease: `drop`,
          dur: 540,
          delay: l ? 200 : 0,
          land: 0.06,
        },
      },
      f = {
        x: 0,
        y: 0,
        z: -30,
        g: -30,
        enter: { z: 150 },
        ease: `drop`,
        dur: 600,
        land: 0.04,
      },
      m = [],
      g = (e) => (L(e) ? ce.get(e) : void 0),
      v = new Map();
    for (let [t, n] of Object.entries(e))
      n.forEach((e, n) =>
        v.set(e, { home: `cell:${t}:${n}`, place: R(+t, n), k: +t, row: n }),
      );
    (t && v.set(t, { home: `tray`, place: oe }),
      n &&
        v.set(n.id, {
          home: `over:${n.index}`,
          place: se(n.index),
          k: n.index,
        }));
    let y = p.map((e) => {
        let n = v.get(e),
          r = g(e),
          i = `deal`;
        return (
          n
            ? r === n.home
              ? (i = `stay`)
              : r === void 0
                ? (i =
                    n.home === `tray` || t || (l && !n.home.startsWith(`over`))
                      ? `new`
                      : `feed`)
                : r === `tray` && n.home !== `tray`
                  ? (i = `cross`)
                  : r.startsWith(`over`) && n.home !== `tray` && (i = `settle`)
            : (i = r === void 0 ? `none` : `gone`),
          { id: e, to: n, from: r, kind: i }
        );
      }),
      b = (...e) => y.filter(({ kind: t }) => e.includes(t)).length,
      x = b(`deal`) > 0 || b(`cross`, `settle`) > 1 || b(`feed`) > 2,
      C = [],
      w = [],
      T = new Map(),
      E = u + (l ? 900 : 120),
      D = 0;
    for (let { id: e, to: t, from: n, kind: r } of y) {
      let i = N.get(e);
      if (r === `none`) continue;
      if (r === `gone`) {
        d[e] =
          n === `tray` || n.startsWith(`over`)
            ? {
                o: 0,
                s: 0.5,
                z: i.props.z + 20,
                ease: `in`,
                dur: 260,
                cls: i.cls,
              }
            : { z: i.props.z + 70, o: 0, ease: `in`, dur: 380, cls: i.cls };
        continue;
      }
      let o = { cls: ``, bob: 0, ...t.place },
        s = t.home.startsWith(`over`),
        f = (e) => {
          let t = { ...o, z: te, cls: `is-lifted`, bob: 0, depth: 95 };
          return s
            ? [{ ...o, ...ne, delay: e }]
            : [
                { ...t, ...ne, delay: e },
                { ...o, ...M, delay: 120 },
              ];
        },
        p = (e, t) =>
          s
            ? [
                {
                  ...e[0],
                  fx: [{ type: `shake`, at: t + 160, amp: 5, dur: 420 }],
                },
                ...e.slice(1),
              ]
            : e;
      if (r === `stay`) ((d[e] = { ...o, dur: 300 }), T.set(e, 0));
      else if (x || r === `new`) {
        let r = u + 120 + D++ * 110,
          a =
            t.home === `tray`
              ? {
                  ...o,
                  enter: { z: 120 },
                  ...c,
                  delay: Math.max(r, l ? 760 : 0),
                }
              : s
                ? { ...o, enter: { z: 90 }, ease: `out`, dur: 460, delay: r }
                : { ...o, enter: { z: 140 }, ...c, delay: r };
        ((d[e] =
          n === void 0
            ? a
            : [
                { o: 0, s: 0.5, ease: `in`, dur: 220, cls: i.cls },
                { ...a, delay: Math.max(0, a.delay - 220) },
              ]),
          T.set(e, a.delay + c.dur),
          t.home === `tray` && w.push({ at: a.delay + c.dur - 80, id: e }));
      } else if (r === `feed`) {
        let t = E;
        (T.set(e, t + _.dur + re + ne.dur + (s ? 0 : 120 + M.dur)),
          (d[e] = p([{ ...oe, cls: ``, ..._, delay: t }, ...f(re)], T.get(e))),
          w.push({ at: t + 200, until: t + _.dur + re, id: e }),
          C.push({ at: t + 700, lit: a[e].index }),
          (E = t + _.dur + re + 520));
      } else if (r === `cross`)
        (T.set(e, E - u + ne.dur + (s ? 0 : 120 + M.dur)),
          (d[e] = p(f(E - u), T.get(e))));
      else {
        let n = { ...o, z: te, cls: `is-lifted` },
          r = Math.abs(i.props.x - o.x) < 1 && Math.abs(i.props.y - o.y) < 1;
        ((d[e] = s
          ? { ...o, ease: `inOut`, dur: 460 }
          : r
            ? { ...o, ...M }
            : [
                { ...n, ease: `inOut`, dur: 460 },
                { ...o, ...M, delay: 140 },
              ]),
          T.set(e, s ? 460 : r ? M.dur : 600 + M.dur),
          s && C.push({ at: 200, lit: t.k }));
      }
      r !== `stay` &&
        t.home.startsWith(`cell`) &&
        m.push({
          x: t.place.x,
          y: t.place.y,
          z: 0,
          w: h.w,
          d: h.d,
          depth: 1.5,
          at: T.get(e) - 40,
        });
    }
    let O = Math.max(u, ...T.values()),
      k = O,
      A = r?.found
        ? e[r.path[r.path.length - 1][0]]?.[r.path[r.path.length - 1][1]]
        : null;
    if (r && t) {
      let n = Math.max(O, u) + (g(t) === `tray` ? 300 : 800),
        i = [{ at: n, ...z(oe), ..._, dur: 260 }],
        a = n + 420;
      (r.path.forEach(([t, o], s) => {
        let c = e[t]?.[o],
          l = c ? z(R(t, o), 10) : { ...z(R(t, o)), z: 8 };
        (i.push({
          at: a,
          ...l,
          ease: `inOut`,
          dur: s ? ie : 620,
          arc: s ? 14 : 36,
        }),
          (a += s ? ie : 620));
        let u = s === r.path.length - 1;
        (s || C.push({ at: n + 200, lit: t }),
          c &&
            !(u && r.found) &&
            (d[c] = {
              ...d[c],
              fx: [{ type: `shake`, at: a + 40, amp: 4, dur: 360 }],
            }),
          c ||
            m.push({
              x: R(t, o).x,
              y: R(t, o).y,
              z: 0,
              w: h.w,
              d: h.d,
              depth: 1.5,
              at: a,
            }),
          u || (a += 520));
      }),
        (k = a),
        i.push({ at: a + 1300, o: 0, s: 0.4, ease: `in`, dur: 240 }),
        (d.runner = ee(i)),
        A &&
          (d[A] = [
            d[A],
            {
              ...v.get(A).place,
              z: 12,
              cls: `is-lifted is-found`,
              ease: `back`,
              dur: 380,
              delay: Math.max(0, k - 300 - 80),
            },
          ]));
      let [o, s] = r.path[r.path.length - 1],
        c = {
          ...z(R(o, s), e[o]?.[s] ? 12 : -h.h + 8),
          text: r.note,
          ..._,
          delay: k + 160,
        };
      ((d.say = L(`say`)
        ? [
            { o: 0, s: 0.3, ease: `in`, dur: 140 },
            { ...c, delay: Math.max(0, c.delay - 140) },
          ]
        : c),
        (k += 400));
    } else if (o) {
      let [t, n] = o.at,
        r = {
          ...z(e[t]?.[n] ? R(t, n) : { ...R(t, n), z: -h.h + 8 }),
          text: o.text,
          ..._,
          delay: O + 120,
        };
      d.say = L(`say`)
        ? [
            { o: 0, s: 0.3, ease: `in`, dur: 140 },
            { ...r, delay: Math.max(0, r.delay - 140) },
          ]
        : r;
    }
    if (w.length) {
      let e = [];
      (w.forEach(({ at: t, until: n, id: r }, i) => {
        ((i || L(`sum`)) &&
          e.push({
            at: Math.max(0, t - 140),
            o: 0,
            s: 0.3,
            ease: `in`,
            dur: 140,
          }),
          e.push({
            at: t,
            ...z(oe),
            text: `${a[r].sum}|${a[r].sum.split(` = `)[1]} mod ${s} = ${a[r].index}`,
            ..._,
          }),
          n
            ? e.push({ at: n, o: 0, s: 0.3, ease: `in`, dur: 160 })
            : C.push({ at: t + 300, lit: a[r].index }));
      }),
        (d.sum = ee(e)));
    } else t && L(`sum`) && (d.sum = { ...z(oe), dur: 0 });
    (n && !C.length && C.push({ at: 0, lit: n.index }),
      t && !C.length && C.push({ at: 0, lit: r ? r.path[0][0] : a[t].index }),
      C.sort((e, t) => e.at - t.at));
    let j = C.length ? C[C.length - 1].lit : null,
      ae = L(`table`) ? { x: 0, y: 0, z: -30, g: -30, dur: 1 } : f;
    d.table = C.length
      ? ee([
          { at: 0, ...ae },
          ...C.map(({ at: e, lit: t }) => ({
            at: Math.max(e, l ? 640 : 2),
            data: { lit: t },
            dur: 1,
          })),
        ])
      : { ...ae, data: { lit: j } };
    for (let t = 0; t < s; t++) {
      let n = e[t] ?? [];
      if (n.length < 2) continue;
      let r = z(R(t, 0)),
        i = z(R(t, 1)),
        a = {
          x1: r.x,
          y1: r.y,
          z1: r.z,
          x2: i.x,
          y2: i.y + h.d / 2 - 5,
          z2: i.z,
        };
      d[`link-${t}`] = L(`link-${t}`)
        ? { ...a, dur: 0 }
        : {
            ...a,
            from: { x2: r.x, y2: r.y, z2: r.z },
            ease: `out`,
            dur: 420,
            delay: (T.get(n[1]) ?? 0) + 80,
          };
    }
    let P = {};
    for (let [e, t] of Object.entries(i)) {
      let n = v.get(e);
      if (!n || !n.home.startsWith(`cell`)) continue;
      P[e] = t;
      let r = `val-${e}`,
        i = { ...z(n.place, e === A ? 12 : 0), text: t },
        a = Math.max(T.get(e) ?? 0, e === A ? k : 0);
      d[r] = L(r)
        ? le[e] === t
          ? {
              ...i,
              ease: `back`,
              dur: 380,
              delay: e === A ? Math.max(0, k - 700) : 0,
            }
          : [
              {
                o: 0,
                s: 0.3,
                ease: `in`,
                dur: 150,
                delay: Math.max(0, a - 150),
              },
              { ...i, cls: `tag--coral`, ..._, delay: 80 },
            ]
        : { ...i, ..._, delay: a + 100 + Object.keys(P).length * 70 };
    }
    return (
      (le = P),
      (ce = new Map([...v].map(([e, { home: t }]) => [e, t]))),
      { targets: d, spots: m }
    );
  }
  return {
    show(e, { animate: t = !0, intro: n = !1 } = {}) {
      let { targets: r, spots: i } = ue(e, n);
      (N.set(r, { animate: t }), t && i.forEach(N.spot));
    },
    destroy: N.destroy,
  };
}
var P = (e, t, n = e) => ({
    label: e,
    sum: `${[...n].join(` + `)} = ${t}`,
    index: t % 7,
  }),
  F = {
    cat: P(`cat`, 312),
    dog: P(`dog`, 314),
    owl: P(`owl`, 338),
    ant: P(`ant`, 323),
    bee: P(`bee`, 300),
    fox: P(`fox`, 333),
  },
  I = (e) => P(`${e}?`, +F[e].sum.split(` = `)[1], e),
  L = { 4: [`cat`], 6: [`dog`], 2: [`owl`] },
  R = { cat: F.cat, dog: F.dog, owl: F.owl, qdog: I(`dog`), qant: I(`ant`) },
  oe = `
hash(key):
    add up the codes of its letters
    return the sum mod the number of buckets

put(key):
    bucket[hash(key)] ← key

has(key):
    return bucket[hash(key)] = key
`,
  z = (e, t, n) => ({
    rows: [
      { label: `Keys stored`, value: e },
      {
        label: `Buckets looked in`,
        detail: `for the last request`,
        value: t,
        active: t !== `–`,
      },
      { label: `In a plain list`, detail: `worst case`, value: e || `–` },
    ],
    note: n,
  }),
  se = lessonHashTables({N, R, s, p, oe, m, z, L}),
  ce = {
    cat: F.cat,
    dog: F.dog,
    owl: F.owl,
    bee: F.bee,
    fox: F.fox,
    qbee: I(`bee`),
    qfox: I(`fox`),
  },
  le = { ...L, 6: [`dog`, `bee`] },
  ue = { ...L, 5: [`fox`] },
  de = `
put with chaining(key):
    add key to the list at bucket[hash(key)]

has with chaining(key):
    for each item in the list at bucket[hash(key)]:
        if item = key: return yes
    return no

put with probing(key):
    i ← hash(key)
    while bucket[i] is taken:
        i ← the next bucket
    bucket[i] ← key

has with probing(key):
    i ← hash(key)
    while bucket[i] is taken:
        if bucket[i] = key: return yes
        i ← the next bucket
    return no
`,
  fe = (e, t, n) => ({
    rows: [
      { label: `Keys stored`, detail: `in 7 buckets`, value: e, meter: e / 7 },
      {
        label: `Places looked at`,
        detail: `for the last request`,
        value: t,
        active: !0,
      },
    ],
    note: n,
  }),
  pe = lessonCollisionHandling({N, ce, s, p, de, m, L, fe, le, ue}),
  me = { cat: `cat`, fox: `fox`, dog: `dog`, bee: `bee` },
  B = null,
  he = (e) => Array.from({ length: 8 }, (t, n) => (e[n] ? [e[n]] : [])),
  ge = `
put(key):
    if too many buckets are in use:
        grow()
    store key at bucket[hash(key) mod size]

grow():
    make a table twice the size
    for each key in the old table:
        put it at its bucket in the new one    // a different bucket
    let the old table go
`,
  _e = (e, t, n) => ({
    rows: [
      {
        label: `Buckets in use`,
        detail: `of ${t}`,
        value: e,
        meter: e / t,
        active: !0,
      },
      { label: `Load factor`, value: (e / t).toFixed(2) },
    ],
    note: n,
  }),
  ve = lessonResizing({y, me, s, p, ge, m, B, _e, he}),
  ye = {
    cat: F.cat,
    dog: F.dog,
    owl: F.owl,
    ant: F.ant,
    qdog: I(`dog`),
    qcat: I(`cat`),
    qdog2: I(`dog`),
  },
  be = { cat: `2`, dog: `1`, owl: `5` },
  xe = `
seen ← an empty set
for each animal that goes by:
    if seen has it: skip it
    else: add it to seen

count ← an empty map
for each animal that goes by:
    if count has it: count[animal] ← count[animal] + 1
    else: count[animal] ← 1
`,
  Se = (e, t, n) => ({
    rows: [
      { label: `This is a`, value: e, active: !0 },
      { label: `It holds`, chips: t.map((e) => ({ text: e })) },
    ],
    note: n,
  }),
  Ce = lessonSetsAndMaps({N, ye, s, p, xe, m, L, Se, be}),
  we = { b1: 1, b4: 1, b6: 1 },
  Te = (...e) =>
    Array.from({ length: 8 }, (t, n) => (e.includes(n) ? `b${n}` : null)),
  Ee = `
add(key):
    for each hash function h:
        bits[h(key)] ← 1

might_contain(key):
    for each hash function h:
        if bits[h(key)] = 0: return no     // certain
    return maybe                           // probably
`,
  De = (e, t, n, r) => ({
    rows: [
      {
        label: `Added`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `nothing`, tone: `quiet` }],
      },
      { label: `Asked about`, value: t },
      { label: `Answer`, value: n, active: !0 },
    ],
    note: r,
  }),
  Oe = lessonBloomFilters({y, we, s, p, Ee, m, Te, De}),
  ke = [
    ``,
    `L`,
    `R`,
    `LL`,
    `LR`,
    `RL`,
    `RR`,
    `LLL`,
    `LLR`,
    `LRL`,
    `LRR`,
    `RLL`,
    `RLR`,
    `RRL`,
    `RRR`,
  ],
  Ae = Object.fromEntries(
    ke.map((e, t) => [
      String.fromCharCode(97 + t),
      String.fromCharCode(65 + t),
    ]),
  ),
  je = (e) =>
    Object.fromEntries(
      ke.slice(0, e).map((e, t) => [String.fromCharCode(97 + t), e]),
    ),
  Me = [192.5, 96.25],
  Ne = [220, 110, 68.75],
  Pe = `
node:
    value
    left       // another node, or nothing
    right      // another node, or nothing

tree:
    root       // the one node with no parent
`,
  Fe = (e, t, n, r) => ({
    rows: [
      { label: `Nodes`, value: e },
      { label: `Leaves`, detail: `no children`, value: t },
      { label: `Height`, detail: `longest way down`, value: n },
    ],
    note: r,
  }),
  Ie = lessonBinaryTrees({S, Ae, Me, Ne, s, p, Pe, m, je, Fe}),
  Le = { a: ``, b: `L`, c: `R`, d: `LL`, e: `LR`, f: `RL`, g: `RR` },
  Re = { a: `A`, b: `B`, c: `C`, d: `D`, e: `E`, f: `F`, g: `G` },
  ze = `
walk(node):
    if node is nothing: return
    visit node             // here: pre-order
    walk(node.left)
    visit node             // here: in-order
    walk(node.right)
    visit node             // here: post-order

level_order(root):
    put root in a queue
    while the queue is not empty:
        take a node from the front, visit it
        put its children at the back
`,
  Be = [
    [`Pre-order`, `A B D E C F G`],
    [`In-order`, `D B E A F C G`],
    [`Post-order`, `D E B F G C A`],
    [`Level-order`, `A B C D E F G`],
  ],
  Ve = (e, t) => ({
    rows: Be.map(([t, n], r) => ({
      label: t,
      value: r <= e ? n : `–`,
      active: r === e,
    })),
    note: t,
  }),
  He = lessonTreeTraversals({S, Re, s, p, ze, m, Le, Ve}),
  Ue = { a: ``, b: `L`, c: `R`, d: `LL`, e: `LR`, f: `RL`, g: `RR` },
  We = { a: `A`, b: `B`, c: `C`, d: `D`, e: `E`, f: `F`, g: `G` },
  Ge = `
lca(node, p, q):
    if node is nothing, or is p, or is q:
        return node
    left ← lca(node.left, p, q)
    right ← lca(node.right, p, q)
    if both found something:
        return node            // p and q are on different sides
    return whichever one did
`,
  Ke = (e, t, n) => ({
    rows: [
      { label: `The two nodes`, value: e },
      { label: `Lowest common ancestor`, value: t, active: !0 },
    ],
    note: n,
  }),
  qe = lessonLowestCommonAncestor({S, We, s, p, Ge, m, Ue, Ke}),
  Je = [220, 110, 68.75],
  Ye = {
    n50: `50`,
    n30: `30`,
    n70: `70`,
    n20: `20`,
    n40: `40`,
    n60: `60`,
    n80: `80`,
    n45: `45`,
    k10: `10`,
    k20: `20`,
    k30: `30`,
    k40: `40`,
  },
  Xe = {
    n50: ``,
    n30: `L`,
    n70: `R`,
    n20: `LL`,
    n40: `LR`,
    n60: `RL`,
    n80: `RR`,
  },
  Ze = { ...Xe, n45: `LRR` },
  Qe = `
search(node, x):
    if node is nothing: return not found
    if x = node.value: return node
    if x < node.value: return search(node.left, x)
    return search(node.right, x)

insert(node, x):
    if node is nothing: return a new node holding x
    if x < node.value: node.left ← insert(node.left, x)
    else: node.right ← insert(node.right, x)
    return node
`,
  $e = (e, t, n) => ({
    rows: [
      { label: `Nodes in the tree`, value: t },
      { label: `Nodes looked at`, value: e, active: e !== `–` },
    ],
    note: n,
  }),
  et = lessonBinarySearchTrees({S, Ye, Je, s, p, Qe, m, Xe, $e, Ze}),
  tt = [220, 110, 68.75],
  nt = Object.fromEntries(
    [20, 30, 40, 50, 60, 65, 70, 80].map((e) => [`n${e}`, String(e)]),
  ),
  rt = {
    n50: ``,
    n30: `L`,
    n70: `R`,
    n20: `LL`,
    n40: `LR`,
    n60: `RL`,
    n80: `RR`,
    n65: `RLR`,
  },
  it = {
    n50: ``,
    n30: `L`,
    n70: `R`,
    n40: `LR`,
    n60: `RL`,
    n80: `RR`,
    n65: `RLR`,
  },
  at = { n50: ``, n30: `L`, n70: `R`, n40: `LR`, n65: `RL`, n80: `RR` },
  ot = { n65: ``, n30: `L`, n70: `R`, n40: `LR`, n80: `RR` },
  st = `
delete(node):
    if it has no children:
        unhook it
    else if it has one child:
        put that child in its place
    else:
        next ← the smallest node in its right subtree
        copy next's value into the node
        delete next              // which has at most one child
`,
  ct = (e, t, n) => ({
    rows: [
      { label: `Nodes`, value: e },
      { label: `This case`, value: t, active: !0 },
    ],
    note: n,
  }),
  lt = lessonBstDeletion({S, nt, tt, s, p, st, m, rt, ct, it, at, ot}),
  ut = [220, 110, 68.75],
  dt = { n10: `10`, n20: `20`, n30: `30`, n40: `40`, n50: `50`, n60: `60` },
  ft = `
insert(x):
    insert x as in any search tree
    on the way back up, at each node:
        if one side is two taller than the other:
            rotate the node towards the short side

rotate_left(node):
    child ← node.right
    node.right ← child.left      // the middle subtree changes sides
    child.left ← node
    return child                 // it takes the node's place
`,
  pt = (e, t, n, r) => ({
    rows: [
      { label: `Nodes`, value: e },
      { label: `Height`, value: t, active: !0 },
      { label: `Shortest possible`, value: n },
    ],
    note: r,
  }),
  mt = lessonBalancedTrees({S, dt, ut, s, p, ft, m, pt}),
  ht = [220, 110, 68.75],
  gt = { root: `·`, c: `C`, a: `A`, t: `T`, r: `R`, d: `D`, o: `O`, g: `G` },
  _t = { root: ``, c: `L`, a: `LL`, t: `LLL` },
  vt = { ..._t, r: `LLR` },
  yt = { ...vt, d: `R`, o: `RR`, g: `RRR` },
  bt = `
insert(word):
    node ← root
    for each letter in word:
        if node has no child for it: add one
        node ← that child
    mark node as the end of a word

contains(word):
    node ← root
    for each letter in word:
        if node has no child for it: return no
        node ← that child
    return whether node is marked
`,
  xt = (e, t, n) => ({
    rows: [
      { label: `Words stored`, chips: e.map((e) => ({ text: e })) },
      {
        label: `Letters stored`,
        value: t,
        detail: `of ${e.join(``).length} written out`,
      },
    ],
    note: n,
  }),
  St = lessonTries({S, gt, ht, s, p, bt, m, _t, xt, vt, yt}),
  Ct = {
    top: `12`,
    left: `7`,
    right: `5`,
    v0: `2`,
    v1: `5`,
    v2: `1`,
    v3: `4`,
    v1b: `6`,
    leftb: `8`,
    topb: `13`,
  },
  wt = { v0: `LL`, v1: `LR`, v2: `RL`, v3: `RR` },
  Tt = { top: ``, left: `L`, right: `R`, ...wt },
  Et = `
build(node, range):
    if range is one cell: node ← that value
    else: node ← build(left half) + build(right half)

query(node, range):
    if the node's range is inside range: return node
    if it is outside: return 0
    return query(left child) + query(right child)

update(cell, value):
    change that leaf
    recompute every node on the way up to the root
`,
  Dt = (e, t, n) => ({
    rows: [
      { label: `The array`, chips: e.map((e) => ({ text: e })) },
      { label: `Nodes touched`, value: t, active: !0 },
    ],
    note: n,
  }),
  Ot = lessonSegmentTrees({S, Ct, s, p, Et, m, wt, Dt, Tt}),
  kt = [192.5, 96.25],
  At = [``, `L`, `R`, `LL`, `LR`, `RL`, `RR`],
  jt = Object.fromEntries(
    [3, 4, 5, 7, 8, 9, 12].map((e) => [`n${e}`, String(e)]),
  ),
  Mt = (...e) => Object.fromEntries(e.map((e, t) => [`n${e}`, At[t]])),
  Nt = `
insert(x):
    put x in the next free place
    while x is smaller than its parent:
        swap them                // sift up

take_smallest():
    keep the root to hand back
    move the last item to the root
    while it is bigger than a child:
        swap it with its smaller child   // sift down
    return what was kept
`,
  Pt = (e, t) => ({
    rows: [
      {
        label: `As an array`,
        chips: e.map((e, t) => ({ text: e, tone: t === 0 ? `best` : `` })),
      },
      { label: `Smallest`, value: e[0], active: !0 },
      { label: `Items`, value: e.length },
    ],
    note: t,
  }),
  Ft = lessonBinaryHeaps({S, jt, kt, s, p, Nt, m, Mt, Pt}),
  It = [``, `L`, `R`, `LL`, `LR`, `RL`],
  Lt = Object.fromEntries([3, 4, 5, 7, 8, 9].map((e) => [`n${e}`, String(e)])),
  Rt = (...e) => Object.fromEntries(e.map((e, t) => [`n${e}`, It[t]])),
  zt = `
build_heap(a):
    for i from the last parent back to the root:
        sift a[i] down

sift_down(i):
    while a[i] is bigger than a child:
        swap it with its smaller child
`,
  Bt = (e, t, n) => ({
    rows: [
      {
        label: `The array`,
        chips: e.map((e, t) => ({ text: e, tone: t === 0 ? `best` : `` })),
        active: !0,
      },
      { label: `Swaps so far`, value: t },
    ],
    note: n,
  }),
  Vt = lessonBuildingAHeap({S, Lt, s, p, zt, m, Rt, Bt}),
  Ht = [192.5, 96.25],
  Ut = { n1: `1`, n3: `3`, n4: `4`, n5: `5`, n6: `6` },
  Wt = `
push(item, priority):
    insert it into the heap

pop():
    take the smallest from the heap
    return it

peek():
    return the root, leaving it there
`,
  Gt = [
    [`Unsorted list`, `O(1)`, `O(n)`],
    [`Sorted list`, `O(n)`, `O(1)`],
    [`Heap`, `O(log n)`, `O(log n)`],
  ],
  Kt = (e, t, n = null) => ({
    rows: [
      {
        label: `Waiting`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `nobody`, tone: `quiet` }],
      },
      {
        label: `Served`,
        chips: t.length
          ? t.map((e) => ({ text: e, tone: `best` }))
          : [{ text: `nobody yet`, tone: `quiet` }],
      },
      ...(n === null
        ? []
        : Gt.map(([e, t, n], r) => ({
            label: e,
            active: r === 2,
            chips: [
              { text: `push ${t}`, tone: r === 2 ? `best` : `quiet` },
              { text: `pop ${n}`, tone: r === 2 ? `best` : `quiet` },
            ],
          }))),
    ],
    note: n ?? `Waiting is listed in the order they arrived.`,
  }),
  qt = lessonPriorityQueues({S, Ut, Ht, s, p, Wt, m, Kt}),
  Jt = [192.5, 96.25],
  Yt = [5, 9, 2, 7, 1, 8],
  Xt = Object.fromEntries(Yt.map((e) => [`n${e}`, String(e)])),
  Zt = `
top_k(stream, k):
    heap ← an empty min-heap
    for each x in the stream:
        if the heap holds fewer than k: insert x
        else if x > the heap's smallest:
            take the smallest out, insert x
        // otherwise x is not in the top k: drop it
    return what the heap holds
`,
  Qt = (e, t, n) => ({
    rows: [
      {
        label: `Stream`,
        chips: Yt.map((t, n) => ({
          text: t,
          tone: n < e ? `quiet` : n === e ? `best` : ``,
        })),
      },
      {
        label: `Top 3 so far`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
      {
        label: `Smallest of them`,
        value: t.length ? Math.min(...t) : `–`,
        active: t.length > 0,
      },
    ],
    note: n,
  }),
  $t = lessonTopK({S, Xt, Jt, s, p, Zt, m, Qt}),
  en = { mid: `M`, n1: `1`, n2: `2`, n5: `5`, n7: `7`, n8: `8`, n9: `9` },
  tn = `
add(x):
    if x is no bigger than the top of low: push it on low
    else: push it on high
    if one heap has two more than the other:
        move its top across

median():
    if the heaps are the same size:
        return the average of their two tops
    return the top of the bigger heap
`,
  nn = (e, t, n, r) => ({
    rows: [
      {
        label: `Lower half`,
        detail: `biggest on top`,
        chips: e.map((e, t) => ({ text: e, tone: t === 0 ? `best` : `` })),
      },
      {
        label: `Upper half`,
        detail: `smallest on top`,
        chips: t.map((e, t) => ({ text: e, tone: t === 0 ? `best` : `` })),
      },
      { label: `Median`, value: n, active: !0 },
    ],
    note: r,
  }),
  rn = lessonMedianOfAStream({S, en, s, p, tn, m, nn}),
  an = [``, `L`, `R`, `LL`, `LR`, `RL`],
  on = Object.fromEntries([3, 4, 5, 7, 8, 9].map((e) => [`n${e}`, String(e)])),
  sn = (...e) => Object.fromEntries(e.map((e, t) => [`n${e}`, an[t]])),
  cn = `
heap_sort(a):
    arrange a as a max-heap
    for end from the last cell down to the second:
        swap a[0] with a[end]      // the biggest goes to the end
        sift a[0] down, ignoring cells from end onwards
`,
  ln = (e, t, n) => ({
    rows: [
      {
        label: `The array`,
        chips: e.map((n, r) => ({
          text: n,
          tone: r >= e.length - t ? `best` : ``,
        })),
        active: !0,
      },
      { label: `Still a heap`, value: e.length - t },
      { label: `Sorted`, value: t },
    ],
    note: n,
  }),
  un = lessonHeapSort({S, on, s, p, cn, m, sn, ln}),
  dn = { w: 36, d: 36, h: 30 },
  fn = dn.w / 2,
  pn = 27.5,
  mn = { ease: `drop`, dur: 480, land: 0.12 },
  V = { from: { s: 0.3 }, ease: `back`, dur: 320 },
  hn = 380,
  gn = 260,
  H = (e) => Math.round(e * 100) / 100,
  _n = (...e) => e.filter(Boolean).join(` `);
function U(e, { nodes: r, edges: a, directed: s = !1 }) {
  let c = Object.keys(r),
    u = Object.fromEntries(
      c.map((e) => [
        e,
        {
          x: ((r[e].at[1] + r[e].at[0]) / 2) * pn,
          y: ((r[e].at[1] - r[e].at[0]) / 2) * pn,
        },
      ]),
    ),
    d = c.map((e) => r[e].at[0] * pn * 0.9063),
    f = c.map((e) => r[e].at[1] * pn * 0.4226),
    p = [
      0,
      0,
      H(Math.max(...d) - Math.min(...d) + 280),
      H(Math.max(...f) - Math.min(...f) + 250),
    ],
    m = [H(140 - Math.min(...d)), H(150 - Math.min(...f))],
    h = i(e, {
      view: p,
      origin: m,
      floor: 0,
      defs: E,
      label: g(
        s
          ? `Isometric diagram of a graph: {n} nodes standing on the floor, joined by arrows`
          : `Isometric diagram of a graph: {n} nodes standing on the floor, joined by lines`,
        { n: c.length },
      ),
      bare: !0,
    }),
    _ = t(dn),
    v = (e) => [u[e].x + fn, u[e].y + fn],
    y = a.map(([e, t, n]) => ({ key: `${e}-${t}`, a: e, b: t, weight: n })),
    b = (e, t) =>
      y.find((n) => (n.a === e && n.b === t) || (!s && n.a === t && n.b === e));
  for (let { key: e, a: t, b: r, weight: i } of y) {
    let [a, o] = v(t),
      [c, u] = v(r),
      d = Math.hypot(c - a, u - o),
      f = s ? 1 - 31 / d : 1;
    (h.add(`edge-${e}`, {
      className: `ptr gedge`,
      depth: 5,
      props: { t: 0 },
      markup: k.markup,
      draw({ t: e }, t, { iso: n }) {
        let r = f * e,
          i = n.project(a, o, 0),
          d = n.project(a + (c - a) * r, o + (u - o) * r, 0);
        if (s) return l(t, i, d);
        t.firstElementChild.setAttribute(
          `d`,
          e > 0.001 ? `M${H(i[0])} ${H(i[1])}L${H(d[0])} ${H(d[1])}` : ``,
        );
      },
    }),
      i !== void 0 &&
        h.add(`weight-${e}`, {
          className: `tag tag--quiet`,
          depth: 850,
          markup: n({ lines: [String(i)], dx: -12, dy: -12, w: 24, lead: !1 }),
        }));
  }
  for (let e of c)
    h.add(e, {
      className: `block`,
      depth: 100,
      pivot: _,
      markup: O({
        ...dn,
        label: r[e].label,
        text:
          r[e].label.length > 1 ? `t-value t-value--s` : `t-value t-value--m`,
      }),
    });
  for (let e of c)
    h.add(`mark-${e}`, {
      className: `tag`,
      depth: 900,
      markup: n({ lines: [``], dx: -15, dy: -36, w: 30, lead: !1 }),
      setText: o,
    });
  (h.add(`runner`, {
    className: `runner`,
    depth: 800,
    markup: `<circle r="6.500"/>`,
  }),
    h.add(`say`, {
      className: `tag tag--coral`,
      depth: 910,
      markup: n({ lines: [``], dx: -76, dy: -78, w: 152 }),
      setText: o,
    }));
  let x = (e) => h.get(e).props.o > 0.001,
    S = (e) => ({ ...u[e], z: 0, g: 0, depth: 100 + (u[e].x + u[e].y) / 4 }),
    C = (e) => ({ x: u[e].x + fn, y: u[e].y + fn, z: dn.h }),
    w = {};
  function T(e, t) {
    let {
        nodes: n = c,
        edges: r = y.map(({ key: e }) => e),
        lit: i = [],
        found: a = [],
        dim: o = [],
        marks: s = {},
        hot: l = [],
        cold: d = [],
        weights: f = !0,
        tour: p = null,
        say: m = null,
      } = e,
      g = t ? 260 : 0,
      _ = {},
      T = [],
      E = n.filter((e) => !x(e)),
      D = {};
    for (let e of c) {
      let t = h.get(e);
      if (!n.includes(e)) {
        x(e) &&
          (_[e] = {
            z: t.props.z + 60,
            o: 0,
            ease: `in`,
            dur: 380,
            cls: t.cls,
          });
        continue;
      }
      let r = _n(
        a.includes(e) && `is-found`,
        i.includes(e) && `is-active`,
        o.includes(e) && `is-out`,
      );
      if (x(e)) ((_[e] = { ...S(e), cls: r, dur: 300 }), (D[e] = 0));
      else {
        let t = g + 120 + E.indexOf(e) * 130;
        ((_[e] = { ...S(e), cls: r, enter: { z: 130 }, ...mn, delay: t }),
          (D[e] = t + mn.dur));
      }
    }
    let O = Math.max(g, ...Object.values(D)),
      k = 0,
      A = (e) => _n(l.includes(e) && `is-hot`, d.includes(e) && `is-out`);
    for (let { key: e, a: t, b: i, weight: a } of y) {
      let o = `edge-${e}`,
        s = r.includes(e) && n.includes(t) && n.includes(i),
        [c, l] = v(t),
        [u, d] = v(i),
        p = { x: (c + u) / 2, y: (l + d) / 2, z: 0 };
      if (!s) {
        x(o) &&
          (_[o] = { t: 0, o: 0, ease: `in`, dur: 300, cls: h.get(o).cls });
        continue;
      }
      if (x(o)) {
        ((_[o] = { t: 1, dur: 0, cls: A(e) }),
          a !== void 0 &&
            f &&
            (_[`weight-${e}`] = x(`weight-${e}`)
              ? { ...p, dur: 0 }
              : { ...p, ...V, delay: 120 + k++ * 90 }));
        continue;
      }
      let m = Math.max(D[t], D[i]) + 80 + k++ * (E.length ? 70 : 220);
      ((_[o] = {
        t: 1,
        from: { t: 0 },
        ease: `out`,
        dur: 420,
        delay: m,
        cls: A(e),
      }),
        a !== void 0 &&
          f &&
          (_[`weight-${e}`] = { ...p, ...V, delay: m + 300 }),
        (O = Math.max(O, m + 420)));
    }
    let j = {},
      te = {},
      ne = O;
    if (p) {
      let e = [],
        t = O + 300,
        n = null;
      (p.forEach(({ to: r, from: i }, a) => {
        let o = i ?? n;
        if (o === null || o === r)
          (n !== null && e.push({ at: t, o: 0, s: 0.4, ease: `in`, dur: 160 }),
            e.push({ at: t + (n === null ? 0 : 180), ...C(r), ...V }),
            (t += (n === null ? 0 : 180) + V.dur));
        else {
          o !== n &&
            (e.push({ at: t, o: 0, s: 0.4, ease: `in`, dur: 160 }),
            e.push({ at: t + 180, ...C(o), ...V, dur: 220 }),
            (t += 400));
          let i = b(o, r);
          (i && (te[i.key] ??= t + 40),
            e.push({ at: t, ...C(r), ease: `inOut`, dur: hn, arc: 12 }),
            (t += hn));
        }
        (j[r] === void 0 &&
          ((j[r] = t),
          T.push({ ...u[r], z: 0, w: dn.w, d: dn.d, depth: 4, at: t - 40 })),
          (n = r),
          (t += a === p.length - 1 ? 0 : gn));
      }),
        e.push({ at: t + 900, o: 0, s: 0.4, ease: `in`, dur: 240 }),
        (_.runner = ee(e)),
        (ne = t + 200));
      for (let [e, t] of Object.entries(j)) {
        if (!_[e] || Array.isArray(_[e])) continue;
        let n = _[e];
        _[e] = [
          {
            ...n,
            cls: _n(o.includes(e) && `is-out`),
            fx: [{ type: `squash`, at: t - 60, amp: 0.07 }],
          },
          {
            cls: n.cls,
            dur: 0,
            delay: Math.max(0, t - (n.delay ?? 0) - n.dur),
          },
        ];
      }
      for (let [e, t] of Object.entries(te)) {
        let n = _[`edge-${e}`];
        n &&
          l.includes(e) &&
          (_[`edge-${e}`] = [
            { ...n, cls: _n(d.includes(e) && `is-out`) },
            {
              cls: n.cls,
              dur: 0,
              delay: Math.max(0, t - (n.delay ?? 0) - n.dur),
            },
          ]);
      }
    }
    let M = {};
    for (let e of n) {
      let t = s[e];
      if (t === void 0) continue;
      M[e] = String(t);
      let n = `mark-${e}`,
        r =
          a.includes(e) || i.includes(e)
            ? `tag--coral`
            : o.includes(e)
              ? `tag--quiet`
              : ``,
        c = { ...C(e), text: String(t), cls: r },
        l = j[e] ?? D[e];
      _[n] = x(n)
        ? w[e] === String(t)
          ? j[e]
            ? [
                { ...c, cls: h.get(n).cls, dur: 0 },
                { cls: r, dur: 0, delay: j[e] },
              ]
            : { ...c, dur: 0 }
          : [
              {
                o: 0,
                s: 0.3,
                ease: `in`,
                dur: 140,
                delay: Math.max(0, l - 140),
                cls: h.get(n).cls,
              },
              { ...c, ...V, delay: 40 },
            ]
        : { ...c, ...V, delay: l + 60 };
    }
    if (((w = M), m)) {
      let e = { ...C(m.at), text: m.text, ...V, delay: Math.max(O, ne) + 120 };
      _.say = x(`say`)
        ? [
            { o: 0, s: 0.3, ease: `in`, dur: 140 },
            { ...e, delay: Math.max(0, e.delay - 140) },
          ]
        : e;
    }
    return { targets: _, spots: T };
  }
  return {
    show(e, { animate: t = !0, intro: n = !1 } = {}) {
      let { targets: r, spots: i } = T(e, n);
      (h.set(r, { animate: t }), t && i.forEach(h.spot));
    },
    destroy: h.destroy,
  };
}
var vn = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [9, 2] },
    c: { label: `C`, at: [9, 14] },
    d: { label: `D`, at: [18, -2] },
    e: { label: `E`, at: [18, 6] },
    f: { label: `F`, at: [18, 14] },
  },
  yn = [
    [`a`, `b`, 4],
    [`a`, `c`, 2],
    [`b`, `d`, 5],
    [`b`, `e`, 3],
    [`c`, `f`, 6],
    [`e`, `f`, 1],
  ],
  bn = Object.fromEntries(
    Object.keys(vn).map((e) => [
      e,
      yn.flatMap(([t, n]) => (t === e ? [n] : n === e ? [t] : [])).sort(),
    ]),
  ),
  xn = (e) => vn[e].label,
  Sn = Object.keys(vn),
  Cn = (e, t) => ({
    rows: Sn.map((t) => ({
      label: xn(t),
      active: t === e,
      chips: bn[t].map((e) => ({ text: xn(e) })),
    })),
    note: t,
  }),
  wn = lessonGraphRepresentation({U, vn, yn, s, m, Sn, xn, Cn, bn}),
  Tn = yn.map(([e, t]) => [e, t]),
  En = `
bfs(start):
    mark start as seen, put it in a queue
    while the queue is not empty:
        node ← take the front of the queue
        for each neighbour of node:
            if it has not been seen:
                mark it as seen
                put it at the back of the queue
`,
  Dn = (e, t, n) => ({
    rows: [
      {
        label: `Queue`,
        detail: `front first`,
        chips: e.length
          ? e.map((e, t) => ({ text: e, tone: t === 0 ? `best` : `` }))
          : [{ text: `empty`, tone: `quiet` }],
        active: !0,
      },
      {
        label: `Finished`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
    ],
    note: n,
  }),
  On = lessonBreadthFirstSearch({U, vn, Tn, s, p, En, m, Dn}),
  kn = yn.map(([e, t]) => [e, t]),
  An = `
dfs(node):
    mark node as seen
    for each neighbour of node:
        if it has not been seen:
            dfs(neighbour)        // go deeper
    // nothing left here: go back
`,
  jn = (e, t, n) => ({
    rows: [
      {
        label: `Path from the start`,
        detail: `the stack`,
        chips: e.length
          ? e.map((t, n) => ({
              text: t,
              tone: n === e.length - 1 ? `best` : ``,
            }))
          : [{ text: `empty`, tone: `quiet` }],
        active: !0,
      },
      {
        label: `Finished`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
    ],
    note: n,
  }),
  Mn = lessonDepthFirstSearch({U, vn, kn, s, p, An, m, jn}),
  Nn = {
    a: { label: `A`, at: [0, 5] },
    b: { label: `B`, at: [7, 0] },
    c: { label: `C`, at: [7, 10] },
    d: { label: `D`, at: [15, 1] },
    e: { label: `E`, at: [15, 11] },
    f: { label: `F`, at: [23, 6] },
  },
  Pn = [
    [`a`, `b`],
    [`a`, `c`],
    [`b`, `c`],
    [`d`, `e`],
  ],
  Fn = `
components(graph):
    count ← 0
    for each node:
        if it has no label yet:
            count ← count + 1
            spread out from it, labelling
                everything reached with count
    return count
`,
  In = (e, t) => ({
    rows: [
      {
        label: `Groups found`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
        active: !0,
      },
      { label: `How many`, value: e.length },
    ],
    note: t,
  }),
  Ln = lessonConnectedComponents({U, Nn, Pn, s, p, Fn, m, In}),
  Rn = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [8, 2] },
    c: { label: `C`, at: [16, 8] },
    d: { label: `D`, at: [8, 14] },
    e: { label: `E`, at: [23, 2] },
  },
  zn = [
    [`a`, `b`],
    [`b`, `c`],
    [`c`, `e`],
    [`c`, `d`],
    [`d`, `b`],
  ],
  Bn = `
has_cycle(node):
    put node on the path
    for each arrow node → next:
        if next is on the path: return yes
        if next is new and has_cycle(next): return yes
    take node off the path, mark it finished
    return no
`,
  Vn = (e) =>
    e.length ? e.map((e) => ({ text: e })) : [{ text: `none`, tone: `quiet` }],
  Hn = (e, t, n, r) => ({
    rows: [
      { label: `On the path`, chips: Vn(e), active: !0 },
      { label: `Finished`, chips: Vn(t) },
      { label: `Cycle`, value: n },
    ],
    note: r,
  }),
  Un = lessonCycleDetection({U, Rn, zn, s, p, Bn, m, Hn}),
  Wn = {
    a: { label: `A`, at: [0, 2] },
    b: { label: `B`, at: [0, 13] },
    c: { label: `C`, at: [9, 5] },
    d: { label: `D`, at: [9, 16] },
    e: { label: `E`, at: [18, 3] },
    f: { label: `F`, at: [22, 13] },
  },
  Gn = [
    [`a`, `c`],
    [`b`, `c`],
    [`b`, `d`],
    [`c`, `e`],
    [`d`, `f`],
    [`e`, `f`],
  ],
  Kn = `
topological_order(graph):
    count the arrows coming in to each node
    ready ← every node with none
    while ready is not empty:
        take a node from ready, add it to the order
        for each node it points at:
            one fewer arrow comes in to that node
            if none are left: add it to ready
    if any node was never taken: there is a loop
`,
  qn = (e, t, n) => ({
    rows: [
      {
        label: `Order so far`,
        chips: e.length
          ? e.map((e) => ({ text: e, tone: `best` }))
          : [{ text: `nothing yet`, tone: `quiet` }],
        active: !0,
      },
      {
        label: `Ready now`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `nothing`, tone: `quiet` }],
      },
    ],
    note: n,
  }),
  Jn = lessonTopologicalSort({U, Wn, Gn, s, p, Kn, m, qn}),
  Yn = {
    a: { label: `A`, at: [0, 7] },
    b: { label: `B`, at: [7, 1] },
    c: { label: `C`, at: [7, 13] },
    d: { label: `D`, at: [15, 7] },
    e: { label: `E`, at: [22, 1] },
    f: { label: `F`, at: [22, 13] },
  },
  Xn = [
    [`a`, `b`],
    [`b`, `c`],
    [`c`, `a`],
    [`c`, `d`],
    [`e`, `d`],
    [`d`, `e`],
    [`e`, `f`],
  ],
  Zn = [`a-b`, `b-c`, `c-a`, `d-e`, `e-d`],
  Qn = [`c-d`, `e-f`],
  $n = [`a`, `b`, `c`, `d`, `e`, `f`],
  er = `
strong_groups(graph):
    order ← the nodes, as a depth-first search
        finishes with them
    group ← 0
    for each node, last finished first:
        if it has no group yet:
            group ← group + 1
            walk the arrows backwards from it,
                labelling every unlabelled node reached
`,
  tr = (e) =>
    e.length
      ? e.map((e) => ({ text: e }))
      : [{ text: `not yet`, tone: `quiet` }],
  nr = (e, t, n) => ({
    rows: [
      { label: `Finished in this order`, chips: tr(e) },
      { label: `Groups`, chips: tr(t), active: !0 },
      { label: `How many`, value: t.length || `–` },
    ],
    note: n,
  }),
  rr = lessonStronglyConnectedComponents({U, Yn, Xn, s, p, er, m, nr, Zn, Qn, $n}),
  ir = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [9, 1] },
    c: { label: `C`, at: [9, 15] },
    d: { label: `D`, at: [19, 1] },
    e: { label: `E`, at: [19, 15] },
  },
  ar = [
    [`a`, `b`, 4],
    [`a`, `c`, 1],
    [`c`, `b`, 2],
    [`b`, `d`, 3],
    [`c`, `e`, 7],
    [`d`, `e`, 1],
  ],
  or = `
shortest_paths(start):
    best[start] ← 0, all the others ← ∞
    while some node is not settled:
        node ← the nearest unsettled node
        settle it
        for each neighbour, by an edge w:
            if best[node] + w < best[neighbour]:
                best[neighbour] ← best[node] + w
`,
  sr = [`A`, `B`, `C`, `D`, `E`],
  cr = (e, t, n) => ({
    rows: sr.map((n, r) => ({
      label: n,
      detail: t.includes(n) ? `settled` : ``,
      value: e[r],
      active: t[t.length - 1] === n,
    })),
    note: n,
  }),
  lr = lessonShortestPaths({U, ir, ar, s, p, or, m, cr}),
  ur = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [10, 1] },
    c: { label: `C`, at: [10, 15] },
    d: { label: `D`, at: [20, 8] },
  },
  dr = [
    [`b`, `d`, 2],
    [`c`, `b`, `−3`],
    [`a`, `b`, 4],
    [`a`, `c`, 5],
  ],
  fr = `
bellman_ford(start):
    best[start] ← 0, all the others ← ∞
    repeat (number of nodes − 1) times:
        for each edge u → v, of weight w:
            if best[u] + w < best[v]:
                best[v] ← best[u] + w
    if any edge could still improve something:
        there is a negative cycle
`,
  pr = [`A`, `B`, `C`, `D`],
  mr = (e, t, n, r) => ({
    rows: [
      { label: `Pass`, value: e },
      ...pr.map((e, r) => ({ label: e, value: t[r], active: n.includes(e) })),
    ],
    note: r,
  }),
  hr = lessonBellmanFord({U, ur, dr, s, p, fr, m, mr}),
  W = `∞`,
  gr = [
    [0, 3, 7, W],
    [W, 0, 1, W],
    [W, W, 0, 2],
    [2, W, W, 0],
  ],
  _r = [
    [0, 3, 7, W],
    [W, 0, 1, W],
    [W, W, 0, 2],
    [2, 5, 9, 0],
  ],
  vr = [
    [0, 3, 4, W],
    [W, 0, 1, W],
    [W, W, 0, 2],
    [2, 5, 6, 0],
  ],
  yr = [
    [0, 3, 4, 6],
    [W, 0, 1, 3],
    [W, W, 0, 2],
    [2, 5, 6, 0],
  ],
  br = [
    [0, 3, 4, 6],
    [5, 0, 1, 3],
    [4, 7, 0, 2],
    [2, 5, 6, 0],
  ],
  xr = (e) =>
    Object.fromEntries(e.flatMap((e, t) => e.map((e, n) => [`${t},${n}`, e]))),
  Sr = [`0,0`, `1,1`, `2,2`, `3,3`],
  Cr = (e) => e.flat().filter((e) => e !== W).length - 4,
  wr = `
all_pairs(graph):
    dist[i][j] ← the road from i to j, or ∞
    dist[i][i] ← 0
    for each node k:              // one more stopover allowed
        for each node i:
            for each node j:
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] ← dist[i][k] + dist[k][j]
`,
  Tr = (e, t, n) => ({
    rows: [
      {
        label: `Roads`,
        chips: [`A→B 3`, `A→C 7`, `B→C 1`, `C→D 2`, `D→A 2`].map((e) => ({
          text: e,
        })),
      },
      {
        label: `Stopovers allowed`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `none`, tone: `quiet` }],
        active: !0,
      },
      {
        label: `Pairs with a route`,
        detail: `of 12`,
        value: Cr(t),
        meter: Cr(t) / 12,
      },
    ],
    note: n,
  }),
  Er = lessonFloydWarshall({w, s, p, wr, m, xr, gr, Sr, Tr, _r, vr, yr, br}),
  Dr = {
    a: { label: `A`, at: [4, 0] },
    b: { label: `B`, at: [0, 12] },
    c: { label: `C`, at: [13, 5] },
    d: { label: `D`, at: [13, 17] },
    e: { label: `E`, at: [23, 1] },
    f: { label: `F`, at: [23, 13] },
  },
  Or = [
    [`b`, `a`],
    [`d`, `c`],
    [`f`, `e`],
    [`c`, `a`],
    [`d`, `a`],
  ],
  kr = [`b-a`, `d-c`, `f-e`],
  Ar = `
find(x):
    while x has a parent:
        x ← its parent
    return x                 // the root names the group

union(x, y):
    a ← find(x)
    b ← find(y)
    if a ≠ b: make a the parent of b

find, with path compression(x):
    root ← find(x)
    point everything on the way straight at root
    return root
`,
  jr = (e, t) => ({
    rows: [
      { label: `Groups`, chips: e.map((e) => ({ text: e })), active: !0 },
      { label: `How many`, value: e.length },
    ],
    note: t,
  }),
  Mr = lessonUnionFind({U, Dr, Or, s, p, Ar, m, jr, kr}),
  Nr = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [9, 1] },
    c: { label: `C`, at: [9, 15] },
    d: { label: `D`, at: [19, 1] },
    e: { label: `E`, at: [19, 15] },
  },
  Pr = [
    [`a`, `b`, 4],
    [`a`, `c`, 1],
    [`c`, `b`, 2],
    [`b`, `d`, 3],
    [`c`, `e`, 7],
    [`d`, `e`, 1],
  ],
  Fr = `
spanning_tree(graph):
    sort the edges, cheapest first
    for each edge, in that order:
        if its two ends are not yet connected:
            keep the edge          // union
        // otherwise it would close a loop: skip it
    stop when every node is connected
`,
  Ir = [`A–C 1`, `D–E 1`, `C–B 2`, `B–D 3`, `A–B 4`, `C–E 7`],
  Lr = (e, t, n, r) => ({
    rows: [
      {
        label: `Edges, cheapest first`,
        chips: Ir.map((n, r) => ({
          text: n,
          tone: r < e ? `best` : t.includes(r) ? `quiet` : ``,
        })),
      },
      { label: `Cable laid`, value: n, active: !0 },
    ],
    note: r,
  }),
  Rr = lessonMinimumSpanningTrees({U, Nr, Pr, s, p, Fr, m, Lr}),
  zr = {
    a: { label: `A`, at: [0, 8] },
    b: { label: `B`, at: [9, 1] },
    c: { label: `C`, at: [9, 15] },
    d: { label: `D`, at: [19, 1] },
    e: { label: `E`, at: [19, 15] },
  },
  Br = [
    [`a`, `b`, 4],
    [`a`, `c`, 1],
    [`c`, `b`, 2],
    [`b`, `d`, 3],
    [`c`, `e`, 7],
    [`d`, `e`, 1],
  ],
  Vr = `
prim(graph, start):
    tree ← { start }
    while some node is outside the tree:
        pick the cheapest edge that joins
            a node inside to a node outside
        add that edge, and its outside node,
            to the tree
`,
  Hr = (e, t, n, r) => ({
    rows: [
      { label: `In the tree`, chips: e.map((e) => ({ text: e })), active: !0 },
      {
        label: `Edges kept`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
      { label: `Cost so far`, value: n },
    ],
    note: r,
  }),
  Ur = [
    se,
    pe,
    ve,
    Ce,
    Oe,
    Ie,
    He,
    qe,
    et,
    lt,
    mt,
    St,
    Ot,
    Ft,
    Vt,
    qt,
    $t,
    rn,
    un,
    wn,
    On,
    Mn,
    Ln,
    Un,
    Jn,
    rr,
    lr,
    hr,
    Er,
    Mr,
    Rr,
    lessonPrimsAlgorithm({U, zr, Br, s, p, Vr, m, Hr}),
  ],
  G = -30,
  K = { x: -27.5, y: -55, w: 495, d: 137.5, r: 14 },
  q = { w: 38, d: 38, h: 38 },
  Wr = 50,
  Gr = -44,
  Kr = 16,
  qr = 34,
  Jr = 520,
  J = { y: 48, d: 18 },
  Y = { x: -137.5, y: 0, side: 82.5, h: 22, r: 8 },
  Yr = G + Y.h,
  Xr = [0, 0, 700, 376],
  Zr = [213, 76],
  Qr = { ease: `drop`, dur: 480, land: 0.11 },
  $r = { from: { s: 0.3 }, ease: `back`, dur: 400 },
  X = { ease: `inOut`, dur: 900, arc: 58 },
  ei = { ease: `inOut`, dur: 520, arc: 22, land: 0.07 },
  Z = (e) => 1 + e * Wr,
  ti = (...e) => e.filter(Boolean).join(` `);
function ni({ x0: t, x1: n }, r, { iso: i }) {
  let a = e([
    i.project(t, J.y, 0),
    i.project(n, J.y, 0),
    i.project(n, J.y + J.d, 0),
    i.project(t, J.y + J.d, 0),
  ]);
  for (let e of r.children) e.setAttribute(`d`, a);
}
function ri(e, { values: a, target: s }) {
  let c = i(e, {
      view: Xr,
      origin: Zr,
      floor: G,
      defs: E,
      label: g(
        `Isometric diagram of binary search: a shelf of {n} sorted blocks and the value being looked for`,
        { n: a.length },
      ),
    }),
    l = a.length - 1,
    u = t(q),
    d = a
      .map((e, t) => {
        let n = D.project(Z(t) - K.x + q.w / 2, K.d, 15);
        return `<text class="t-face t-index" transform="${D.onFace.left(n)}">${t}</text>`;
      })
      .join(``),
    f = D.plate({
      x: Z(0) - K.x - 5,
      y: J.y - K.y,
      z: 30,
      w: Z(l) + q.w - Z(0) + 10,
      d: J.d,
      r: 3,
    });
  (c.add(`shelf`, {
    depth: 0,
    pivot: t({ w: K.w, d: K.d }),
    markup: r({
      w: K.w,
      d: K.d,
      h: 30,
      r: K.r,
      top: `<path class="f-blush-soft" d="${f.d}"/>`,
      face: d,
    }),
    update: ({ low: e, high: t }, n) => {
      n.querySelectorAll(`.t-index`).forEach((n, r) =>
        n.classList.toggle(`is-dim`, r < e || r > t),
      );
    },
  }),
    c.add(`tray`, {
      depth: -1,
      pivot: t({ w: Y.side, d: Y.side }),
      markup: r({
        w: Y.side,
        d: Y.side,
        h: Y.h,
        r: Y.r,
        label: g(`TARGET`),
        text: `t-tray`,
      }),
    }),
    c.add(`window`, {
      className: `window`,
      depth: 2,
      props: { x0: Z(0), x1: Z(l) + q.w },
      draw: ni,
      markup: `<path class="f-blush"/><path fill="url(#sc-hatch-band-bold)"/><path class="window__rim"/>`,
    }),
    a.forEach((e, t) => {
      c.add(`b${t}`, {
        className: `block`,
        depth: 10 + t,
        pivot: u,
        markup: O({ ...q, label: e, text: `t-value t-value--s` }),
      });
    }),
    c.add(`target`, {
      className: `block`,
      depth: 40,
      pivot: u,
      markup: O({ ...q, label: s, text: `t-value t-value--s` }),
    }),
    c.add(`low`, {
      className: `tag`,
      depth: 900,
      markup: n({ lines: [`low`], dx: -44, dy: 16, w: 40 }),
    }),
    c.add(`high`, {
      className: `tag`,
      depth: 900,
      markup: n({ lines: [`high`], dx: 4, dy: 16, w: 44 }),
    }),
    c.add(`say`, {
      className: `tag tag--coral`,
      depth: 910,
      rides: `target`,
      markup: n({ lines: [``], dx: -37, dy: -52, w: 74 }),
      setText: o,
    }));
  let p = (e) => c.get(e).props.o > 0.001,
    m = (e, t) => ({ x: Z(e), y: 0, z: 0, w: q.w, d: q.d, depth: 3, ...t });
  function h(
    {
      low: e,
      high: t,
      mid: n = null,
      over: r = null,
      say: i = ``,
      out: o = [],
      found: s = null,
      claimed: u = !1,
    },
    d,
  ) {
    let f = e !== void 0,
      h = {},
      g = (e, t) => (h[e] ??= []).push(t),
      ee = [],
      _ = {
        shelf: {
          x: K.x,
          y: K.y,
          z: G,
          g: G,
          enter: { z: 150 },
          ease: `drop`,
          dur: 600,
          land: 0.04,
          data: f ? { low: e, high: t } : { low: 0, high: l },
        },
        tray: {
          x: Y.x,
          y: Y.y,
          z: G,
          g: G,
          enter: { z: 130 },
          ease: `drop`,
          dur: 540,
          delay: d ? 220 : 0,
          land: 0.06,
        },
      },
      v = d ? 640 : 0,
      y = d ? v + l * 60 + Qr.dur : 0,
      b = c.get(`target`),
      x = {
        x: Y.x + (Y.side - q.w) / 2,
        y: Y.y + (Y.side - q.d) / 2,
        z: Yr,
        g: Yr,
      },
      S = p(`target`) && b.props.x > Z(0) - 20,
      C = 0,
      w = null;
    if (u) {
      let e = { x: Z(s), y: 0, z: q.h, g: q.h, cls: `is-lifted is-found` },
        t = { x: Z(s), y: 0, z: q.h + Kr, g: q.h, cls: `is-lifted` },
        n = S && Math.abs(b.props.x - Z(s)) < 1;
      if (n && Math.abs(b.props.z - q.h) < 1)
        ((_.target = e), i && (w = { z: q.h * 2 }));
      else if (S) {
        let r = n ? 0 : 620;
        C = 60 + r;
        let a = C + Jr;
        ((_.target = [
          { ...t, ease: `inOut`, dur: r, delay: 60 },
          {
            ...e,
            cls: `is-lifted`,
            ease: `drop`,
            dur: 300,
            delay: Jr,
            land: 0.14,
          },
          { cls: e.cls },
        ]),
          g(`b${s}`, { type: `squash`, at: a + 300, amp: 0.1 }),
          ee.push(
            m(s, { at: a + 280, tone: `is-hit` }),
            m(s, { at: a + 560, tone: `is-hit` }),
          ),
          i &&
            (w = [
              { z: q.h * 2 + Kr, delay: C + 60 },
              { z: q.h * 2, ease: `drop`, dur: 300, delay: 460 - $r.dur },
            ]));
      } else
        p(`target`)
          ? ((_.target = [
              { ...t, ...X, delay: 200 },
              { ...e, ease: `drop`, dur: 300, delay: 160, land: 0.14 },
            ]),
            i && (w = { z: q.h * 2, delay: 200 + X.dur + 160 + 300 }))
          : ((_.target = { ...e, enter: { z: 150 }, ...Qr, delay: y + 120 }),
            i && (w = { z: q.h * 2, delay: y + 120 + Qr.dur }));
    } else if (n !== null) {
      let e = { x: Z(n), y: 0, z: q.h + Kr, g: q.h, cls: `is-lifted`, bob: 3 };
      (S
        ? ((C = 740), (_.target = { ...e, ease: `inOut`, dur: 680, delay: 60 }))
        : p(`target`)
          ? ((C = 300 + X.dur), (_.target = { ...e, ...X, delay: 300 }))
          : ((C = y + Qr.dur + 260 + X.dur),
            (_.target = [
              { ...x, enter: { z: 140 }, ...Qr, delay: y },
              { ...e, ...X, delay: 260 },
            ])),
        i && (w = { z: q.h * 2 + Kr, delay: C + 90 }));
    } else if (r !== null) {
      let e = { x: Z(r), y: 0, z: q.h + qr, g: 0, cls: `is-lifted`, bob: 3 };
      _.target = S
        ? { ...e, ease: `inOut`, dur: 460 }
        : { ...e, ...X, delay: p(`target`) ? 200 : y, enter: { z: 120 } };
    } else
      _.target = p(`target`)
        ? { ...x, ...X }
        : { ...x, enter: { z: 140 }, ...Qr, delay: y + 140 };
    if (
      (a.forEach((r, i) => {
        let a = `b${i}`,
          l = c.get(a),
          u = o.includes(i),
          d = u ? Gr : 0,
          m = {
            x: Z(i),
            y: d,
            z: 0,
            g: 0,
            depth: 10 + i - (u ? 0.88 : 0),
            cls: ti(
              u && `is-out`,
              i === s ? `is-found` : i === n && `is-active`,
            ),
          };
        if (!p(a)) _[a] = { ...m, enter: { z: 140 }, ...Qr, delay: v + i * 60 };
        else if (Math.abs(l.props.y - d) > 1) {
          let n = u && f ? (i < e ? e - 1 - i : i - t - 1) : i;
          _[a] = {
            ...m,
            ...ei,
            arc: u ? ei.arc : 10,
            delay: (u ? 200 : 0) + n * 70,
          };
        } else
          i === n || i === s
            ? (_[a] = { ...m, dur: 300, delay: Math.max(0, C - 140) })
            : (_[a] = { ...m, dur: 300 });
      }),
      n !== null &&
        !u &&
        (ee.push(m(n, { at: C - 40 })),
        s === null &&
          g(`b${n}`, { type: `shake`, at: C + 260, amp: 3.2, dur: 520 })),
      f)
    ) {
      let n = Z(e) - 4,
        r = Z(t) + q.w + 4,
        i = K.y + K.d,
        a = !p(`window`),
        o = a ? y + (d ? 160 : 0) : 160;
      _.window = {
        x0: n,
        x1: r,
        from: { x1: n + 8 },
        ease: a ? `out` : `inOut`,
        dur: 660,
        delay: o,
      };
      let s = { ease: `inOut`, dur: 660, delay: o };
      ((_.low = {
        x: Z(e) + 6,
        y: i,
        z: G,
        ...(p(`low`) ? s : { ...$r, delay: o }),
      }),
        (_.high = {
          x: Z(t) + q.w - 6,
          y: i,
          z: G,
          ...(p(`high`) ? s : { ...$r, delay: o + 520 }),
        }));
    }
    if (w) {
      let e = u ? s : n,
        [t, ...r] = [].concat(w);
      _.say = [{ x: Z(e) + q.w / 2, y: q.d / 2, text: i, ...$r, ...t }, ...r];
    }
    for (let [e, t] of Object.entries(h))
      _[e] && !Array.isArray(_[e]) && (_[e] = { ..._[e], fx: t });
    return { targets: _, spots: ee };
  }
  return {
    show(e, { animate: t = !0, intro: n = !1 } = {}) {
      let { targets: r, spots: i } = h(e, n);
      (c.set(r, { animate: t }), t && i.forEach(c.spot));
    },
    destroy: c.destroy,
  };
}
var ii = (e) => (t) => {
    let n = document.createElement(`section`);
    ((n.className = `card search-card`),
      (n.innerHTML = `
    <header class="search-card__head">
      <h2 class="card__title">${g(`Search space`)}</h2>
      <span class="chip chip--tag" data-looks></span>
    </header>
    <ol class="search-card__cells">${e.map((e) => `<li>${e}</li>`).join(``)}</ol>
    <p class="search-card__count"><strong data-left></strong> <span data-caption></span></p>
    <ol class="search-card__trail" aria-hidden="true"></ol>`));
    let r = [...n.querySelectorAll(`.search-card__cells li`)],
      i = n.querySelector(`.search-card__trail`);
    function a(a) {
      let { steps: o } = t.lesson,
        {
          out: s = [],
          mid: c = null,
          found: l = null,
          looks: u = 0,
        } = o[a].search,
        d = e.length - s.length;
      (r.forEach((e, t) => {
        (e.classList.toggle(`is-out`, s.includes(t)),
          e.classList.toggle(`is-mid`, t === c && t !== l),
          e.classList.toggle(`is-found`, t === l));
      }),
        (n.querySelector(`[data-looks]`).textContent = g(
          u === 1 ? `{n} look` : `{n} looks`,
          { n: u },
        )),
        (n.querySelector(`[data-left]`).textContent = d),
        (n.querySelector(`[data-caption]`).textContent =
          l === null
            ? d === e.length
              ? g(`of {n} could be it`, { n: e.length })
              : g(`of {n} still possible`, { n: e.length })
            : g(`left, and it is the one`)));
      let f = [];
      for (let t of o.slice(0, a + 1)) {
        let n = e.length - (t.search.out?.length ?? 0);
        n !== f[f.length - 1] && f.push(n);
      }
      i.innerHTML = f.map((e) => `<li>${e}</li>`).join(``);
    }
    return { el: n, update: a };
  },
  ai = [
    { items: `9`, looks: 4 },
    { items: `1,000`, looks: 10 },
    { items: `1 million`, looks: 20 },
    { items: `1 billion`, looks: 30 },
  ];
function oi(e) {
  let t = document.createElement(`section`);
  t.className = `card scale-card`;
  let n = ai[ai.length - 1].looks;
  return (
    (t.innerHTML = `
    <h2 class="card__title">${g(`How far it stretches`)}</h2>
    <p class="scale-card__lede">${g(`The most looks binary search can need:`)}</p>
    <dl>
      ${ai
        .map(
          (e) => `
        <div>
          <dt>${g(e.items)} <span>${g(`items`)}</span></dt>
          <dd><span class="meter"><span style="width:${(e.looks / n) * 100}%"></span></span><b>${e.looks}</b></dd>
        </div>`,
        )
        .join(``)}
    </dl>`),
    {
      el: t,
      update(n) {
        t.classList.toggle(`is-lit`, !!e.lesson.steps[n].search.scale);
      },
    }
  );
}
var si = [4, 9, 15, 21, 28, 34, 42, 51, 60],
  ci = 34,
  li = [0, 1, 2, 3, 4],
  ui = [0, 1, 2, 3, 4, 6, 7, 8],
  di = lessonBinarySearch({ri, si, ci, s, ii, oi, li, ui}),
  fi = 5,
  pi = [!1, !1, !0, !0, !0, !0, !0, !0],
  mi = Object.fromEntries(pi.map((e, t) => [`t${t + fi}`, e ? `yes` : `no`])),
  hi = null,
  gi = (...e) => pi.map((t, n) => (e.includes(n + fi) ? `t${n + fi}` : hi)),
  _i = pi.map((e, t) => `t${t + fi}`),
  vi = `
smallest_that_works(lo, hi):
    while lo < hi:
        mid ← halfway between lo and hi
        if works(mid):
            hi ← mid          // mid may be the answer
        else:
            lo ← mid + 1      // mid is too small
    return lo

works(size):
    load the parcels in order, starting a new
        trip when the next one will not fit
    return trips used ≤ trips allowed
`,
  yi = (e, t, n) => ({
    rows: [
      {
        label: `Parcels`,
        detail: `in this order`,
        chips: [{ text: 5 }, { text: 3 }, { text: 4 }],
      },
      { label: `Trips allowed`, value: 2 },
      { label: `Could still be`, value: e, active: !0 },
      {
        label: `Sizes tested`,
        chips: t.length
          ? t.map(([e, t]) => ({ text: e, tone: t ? `best` : `quiet` }))
          : [{ text: `none`, tone: `quiet` }],
      },
    ],
    note: n,
  }),
  bi = lessonBinarySearchOnAnswer({y, mi, fi, s, p, vi, m, gi, yi, _i}),
  xi = { v5: 5, v2: 2, v8: 8, v3: 3, v1: 1, v6: 6 },
  Si = [`v5`, `v2`, `v8`, `v3`, `v1`, `v6`],
  Ci = [`v1`, `v2`, `v3`, `v5`, `v6`, `v8`],
  wi = `
selection_sort(a):
    for i from the first cell to the last:
        find the smallest item from i onwards
        swap it into cell i

insertion_sort(a):
    for each item, from the second onwards:
        lift it out
        shift every bigger item before it one cell right
        put it down in the gap
`,
  Ti = (e, t, n) => ({
    rows: [
      { label: `Method`, value: e, active: !0 },
      { label: `In order so far`, detail: `of 6`, value: t, meter: t / 6 },
    ],
    note: n,
  }),
  Ei = lessonSimpleSorts({y, xi, s, p, wi, m, Si, Ti, Ci}),
  Di = [5, 2, 8, 3, 7, 1, 6, 4],
  Oi = Object.fromEntries(Di.map((e) => [`v${e}`, e])),
  ki = (...e) => e.map((e) => (e ? `v${e}` : null)),
  Ai = (e) => Array.from({ length: e }, (e, t) => [`v${t + 1}`]),
  ji = [
    [0, 3],
    [4, 7],
  ],
  Mi = `
merge_sort(a):
    if a has fewer than two items: return a
    left ← merge_sort(the first half)
    right ← merge_sort(the second half)
    return merge(left, right)

merge(left, right):
    while both have items:
        move the smaller of their front items to the output
    move whatever is left over to the output
`,
  Ni = (e, t) => ({
    rows: [
      {
        label: `Moved to the output`,
        detail: `of 8`,
        value: e,
        meter: e / 8,
        active: !0,
      },
      { label: `Levels of halving`, detail: `8 → 4 → 2 → 1`, value: 3 },
      { label: `Moves per level`, value: 8 },
    ],
    note: t,
  }),
  Pi = lessonMergeSort({y, Oi, s, p, Mi, m, ki, Di, Ni, ji, Ai}),
  Fi = [5, 2, 8, 3, 7, 1, 6, 4],
  Ii = Object.fromEntries(Fi.map((e) => [`v${e}`, e])),
  Li = (...e) => e.map((e) => `v${e}`),
  Ri = Li(1, 2, 3, 4, 5, 6, 7, 8),
  zi = `
quick_sort(a):
    if a has fewer than two items: return
    p ← partition(a)
    quick_sort(everything before p)
    quick_sort(everything after p)

partition(a):
    pivot ← the last item
    i ← the first cell
    for each item before the pivot, at j:
        if it is smaller than the pivot:
            swap it into cell i, and move i along
    swap the pivot into cell i
    return i
`,
  Bi = (e, t, n) => ({
    rows: [
      { label: `Pivot`, value: 4, active: !0 },
      {
        label: `Smaller, on its left`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
      {
        label: `Bigger, on its right`,
        chips: t.length
          ? t.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
    ],
    note: n,
  }),
  Vi = lessonQuickSort({y, Ii, s, p, zi, m, Li, Fi, Bi, Ri}),
  Hi = [5, 2, 8, 3, 7, 1, 6, 4],
  Ui = Object.fromEntries(Hi.map((e) => [`v${e}`, e])),
  Wi = (...e) => e.map((e) => `v${e}`),
  Gi = `
select(a, k):
    p ← partition(a)        // as in quick sort
    if p = k: return a[p]
    if k < p:
        return select(the part before p, k)
    return select(the part after p, k)
`,
  Ki = (e, t, n, r) => ({
    rows: [
      { label: `Looking for`, detail: `the 2nd smallest`, value: `cell 1` },
      { label: `Pivot landed in`, value: e },
      { label: `Still searching`, value: t, active: !0 },
      { label: `Items looked at`, value: n },
    ],
    note: r,
  }),
  qi = lessonQuickselect({y, Ui, s, p, Gi, m, Wi, Hi, Ki}),
  Ji = {
    ca: 3,
    cb: 1,
    cc: 4,
    cd: 1,
    ce: 0,
    cf: 3,
    r32: 32,
    r15: 15,
    r23: 23,
    r51: 51,
    r12: 12,
    r35: 35,
  },
  Yi = [null, null, null, null, null, null],
  Xi = (...e) => e.map((e) => ({ hop: e })),
  Zi = `
counting_sort(a):
    for each item x in a:
        put x in bucket x
    read the buckets back in order

radix_sort(a):
    for each digit, from the last to the first:
        put each item in the bucket for that digit,
            keeping the order they arrive in
        read the buckets back in order
`,
  Qi = (e, t, n) => ({
    rows: [
      { label: `Comparisons`, value: e, active: !0 },
      { label: `Moves`, value: t },
    ],
    note: n,
  }),
  $i = lessonCountingRadixSort({y, Ji, s, p, Zi, m, Qi, Yi, Xi}),
  ea = { a3: `3a`, one: `1`, b3: `3b`, two: `2` },
  ta = [`a3`, `one`, `b3`, `two`],
  na = [`one`, `two`, `a3`, `b3`],
  ra = (e) => ({ text: e, tone: `best` }),
  ia = (e) => ({ text: e, tone: `quiet` }),
  aa = (e, t, n) => ({
    rows: [
      { label: `Sorted with`, value: e },
      { label: `The two 3s`, value: t, active: !0 },
      {
        label: `Stable`,
        chips: [ra(`insertion`), ra(`merge`), ra(`counting`), ra(`radix`)],
      },
      {
        label: `Not stable`,
        chips: [ia(`selection`), ia(`quick`), ia(`heap`)],
      },
    ],
    note: n,
  }),
  oa = (e) => ({
    rows: [
      { label: `Possible orders of 4 cards`, value: 24 },
      {
        label: `Left after each answer`,
        detail: `at best`,
        chips: [24, 12, 6, 3, 2, 1].map((e) => ({ text: e })),
        active: !0,
      },
      { label: `Comparisons needed`, detail: `at least`, value: 5 },
      { label: `For n items`, value: `about n log n` },
    ],
    note: e,
  }),
  sa = lessonStabilityAndLimits({y, ea, s, m, ta, aa, na, oa}),
  ca = { A: [1, 3], B: [2, 4], C: [3, 5], D: [0, 6], E: [5, 8] },
  la = Object.keys(ca),
  ua = Object.fromEntries(
    la.flatMap((e, t) =>
      Array.from({ length: ca[e][1] - ca[e][0] }, (n, r) => [
        `${t},${ca[e][0] + r}`,
        e,
      ]),
    ),
  ),
  Q = (...e) => Object.keys(ua).filter((t) => e.includes(ua[t])),
  da = `
most_meetings(requests):
    sort them by when they finish
    free_from ← the start of the day
    for each request, in that order:
        if it starts at or after free_from:
            take it
            free_from ← when it finishes
`,
  fa = (e) =>
    e.length ? e.map((e) => ({ text: e })) : [{ text: `none`, tone: `quiet` }],
  pa = (e, t, n, r) => ({
    rows: [
      { label: `Taken`, chips: fa(e), active: !0 },
      { label: `Turned down`, chips: fa(t) },
      { label: `Room free from`, value: n },
    ],
    note: r,
  }),
  ma = lessonIntervalScheduling({w, la, s, p, da, m, ua, pa, Q}),
  ha = { a: `A`, b: `B`, c: `C`, d: `D`, two: `2`, five: `5`, all: `13` },
  ga = { a: 8, b: 3, c: 1, d: 1 },
  _a = [220, 110, 96.25],
  va = { a: `LL`, b: `LR`, c: `RL`, d: `RR` },
  ya = { ...va, two: `R` },
  ba = { a: `LL`, five: `R`, b: `RL`, two: `RR`, c: `RRL`, d: `RRR` },
  xa = { ...ba, all: ``, a: `L` },
  Sa = { a: `0`, b: `10`, c: `110`, d: `111` },
  Ca = `
huffman(letters):
    put every letter in a min-heap, by count
    while the heap holds more than one node:
        a ← pop the smallest
        b ← pop the smallest
        push a new node worth a + b,
            with a and b as its children
    return the last node          // the root

code(letter):
    walk from the root down to the letter:
        going left adds a 0, going right a 1
`,
  wa = (e, t, n) => ({
    rows: [
      ...[`A`, `B`, `C`, `D`].map((t, n) => ({
        label: t,
        detail: `appears ${[8, 3, 1, 1][n]}×`,
        value: e ? e[n] : `–`,
      })),
      { label: `Bits for the message`, value: t, active: !0 },
    ],
    note: n,
  }),
  Ta = lessonHuffmanCoding({S, ha, _a, s, p, Ca, m, va, ga, wa, ya, ba, xa, Sa}),
  Ea = { top: `5`, left: `7`, right: `3`, ll: `1`, lr: `2`, rl: `9`, rr: `8` },
  Da = {
    top: ``,
    left: `L`,
    right: `R`,
    ll: `LL`,
    lr: `LR`,
    rl: `RL`,
    rr: `RR`,
  },
  Oa = `
greedy_walk(node):
    total ← node.value
    while node has children:
        node ← the child with the bigger value
        total ← total + node.value
    return total

best_walk(node):
    if node is nothing: return 0
    return node.value + the larger of
        best_walk(node.left) and best_walk(node.right)
`,
  ka = (e, t, n, r, i) => ({
    rows: [
      { label: `Greedy path`, chips: e.map((e) => ({ text: e })) },
      { label: `Greedy total`, value: t, active: r === `–` },
      {
        label: `Best path`,
        chips: n.length
          ? n.map((e) => ({ text: e, tone: `best` }))
          : [{ text: `not looked for`, tone: `quiet` }],
      },
      { label: `Best total`, value: r, active: r !== `–` },
    ],
    note: i,
  }),
  Aa = lessonWhenGreedyFails({S, Ea, s, p, Oa, m, Da, ka}),
  ja = [
    ``,
    `L`,
    `R`,
    `LL`,
    `LR`,
    `RL`,
    `RR`,
    `LLL`,
    `LLR`,
    `LRL`,
    `LRR`,
    `RLL`,
    `RLR`,
    `RRL`,
    `RRR`,
  ],
  Ma = (e) => [...e].map((e, t) => (e === `L` ? `ABC`[t] : ``)).join(``) || `∅`,
  Na = Object.fromEntries(ja.map((e, t) => [`s${t}`, Ma(e)])),
  Pa = (e) => Object.fromEntries(ja.slice(0, e).map((e, t) => [`s${t}`, e])),
  Fa = ja.map((e, t) => (e.length === 3 ? `s${t}` : null)).filter(Boolean),
  Ia = [192.5, 96.25],
  La = [220, 110, 68.75],
  Ra = `
subsets(items, chosen so far):
    if no items are left:
        record chosen
        return
    take the next item
    subsets(the rest, chosen + that item)
    put it back                    // undo the choice
    subsets(the rest, chosen)
`,
  za = (e, t, n) => ({
    rows: [
      { label: `Items decided`, detail: `of A, B, C`, value: e },
      { label: `Subsets found`, value: t, active: !0 },
    ],
    note: n,
  }),
  Ba = lessonSubsets({S, Na, Ia, La, s, p, Ra, m, Pa, za, Fa}),
  Va = { a: `A`, b: `B`, c: `C` },
  Ha = null,
  Ua = (...e) => [`a`, `b`, `c`].map((t) => (e.includes(t) ? [t] : [])),
  Wa = (...e) => e.map((e) => ({ hop: e })),
  Ga = `
permute(arrangement, unused):
    if nothing is unused:
        record the arrangement
        return
    for each item in unused:
        move it onto the end of arrangement   // choose
        permute(arrangement, the rest)        // explore
        move it back                          // un-choose
`,
  Ka = (e, t) => ({
    rows: [
      {
        label: `Found so far`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
        active: !0,
      },
      {
        label: `How many`,
        detail: `of 6`,
        value: e.length,
        meter: e.length / 6,
      },
    ],
    note: t,
  }),
  qa = lessonPermutations({y, Va, s, p, Ga, m, Ha, Ua, Ka, Wa}),
  Ja = 4,
  Ya = (e, t) => `${e},${t}`;
function Xa(...e) {
  let t = {},
    n = [],
    r = [];
  e.forEach((e, n) => {
    ((t[Ya(n, e)] = `Q`), r.push(Ya(n, e)));
  });
  for (let r = e.length; r < Ja; r++)
    for (let i = 0; i < Ja; i++)
      e.some((e, t) => e === i || Math.abs(e - i) === r - t) &&
        ((t[Ya(r, i)] = `×`), n.push(Ya(r, i)));
  return { values: t, dim: n, found: r };
}
var Za = `
place(row):
    if row is past the last: a solution
    for each column in this row:
        if no queen attacks that square:
            put a queen there
            place(row + 1)
            take it off again        // backtrack
`,
  Qa = (e, t, n) => ({
    rows: [
      {
        label: `Queens placed`,
        detail: `of 4`,
        value: e,
        meter: e / 4,
        active: !0,
      },
      { label: `Times backed up`, value: t },
    ],
    note: n,
  }),
  $a = lessonNQueens({w, Ja, s, p, Za, m, Xa, Qa}),
  eo = [`1,0`, `1,2`, `1,3`, `2,3`, `3,0`, `3,1`],
  $ = `3,3`,
  to = (...e) => ({
    ...Object.fromEntries(eo.map((e) => [e, ``])),
    [$]: `exit`,
    ...Object.fromEntries(e.map((e, t) => [e, e === $ ? `exit` : t + 1])),
  }),
  no = `
solve(square):
    if square is the exit: return yes
    put square on the trail
    for each neighbour: right, forward, left, back:
        if it is open and not on the trail:
            if solve(neighbour): return yes
    take square off the trail      // dead end
    return no
`,
  ro = (e, t, n, r) => ({
    rows: [
      { label: `Trail`, detail: `squares`, value: e, active: !0 },
      { label: `Squares stepped on`, value: t },
      { label: `Backed out of`, value: n },
    ],
    note: r,
  }),
  io = lessonMaze({w, s, p, no, m, to, $, ro}),
  ao = [220, 110, 68.75],
  oo = {
    f4: `4`,
    f3: `3`,
    f2a: `2`,
    f1a: `1`,
    f0a: `0`,
    f1b: `1`,
    f2b: `2`,
    f1c: `1`,
    f0b: `0`,
  },
  so = {
    f4: ``,
    f3: `L`,
    f2b: `R`,
    f2a: `LL`,
    f1b: `LR`,
    f1c: `RL`,
    f0b: `RR`,
    f1a: `LLL`,
    f0a: `LLR`,
  },
  { f1c: co, f0b: lo, ...uo } = so,
  fo = `
fib(n):
    if n < 2: return n
    if memo has n: return memo[n]      // seen it before
    answer ← fib(n − 1) + fib(n − 2)
    memo[n] ← answer                   // write it down
    return answer
`,
  po = (e, t, n) => ({
    rows: [
      {
        label: `Memo`,
        detail: `n → fib(n)`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `empty`, tone: `quiet` }],
        active: e.length > 0,
      },
      { label: `Calls made`, value: t },
    ],
    note: n,
  }),
  mo = lessonMemoization({S, oo, ao, s, p, fo, m, so, po, uo}),
  ho = [0, 1, 1, 2, 3, 5, 8, 13],
  go = (e) => Object.fromEntries(ho.slice(0, e).map((e, t) => [`0,${t}`, e])),
  _o = `
fib(n):
    table[0] ← 0
    table[1] ← 1
    for i from 2 to n:
        table[i] ← table[i − 1] + table[i − 2]
    return table[n]
`,
  vo = (e, t) => ({
    rows: [
      {
        label: `Cells filled`,
        detail: `of 8`,
        value: e,
        meter: e / 8,
        active: !0,
      },
      { label: `Calls made`, value: 1 },
      { label: `Additions`, value: Math.max(0, e - 2) },
    ],
    note: t,
  }),
  yo = lessonTabulation({w, s, p, _o, m, vo, go}),
  bo = [
    [1, 1, 1, 1],
    [1, 2, 3, 4],
    [1, 3, 6, 10],
  ],
  xo = (e) =>
    Object.fromEntries(
      bo.flatMap((t, n) =>
        t.map((e, t) => [`${n},${t}`, e]).filter((t, r) => e(n, r)),
      ),
    ),
  So = `
count_paths(rows, cols):
    ways[0][any c] ← 1,  ways[any r][0] ← 1
    for r from 1 to rows − 1:
        for c from 1 to cols − 1:
            ways[r][c] ← ways[r − 1][c] + ways[r][c − 1]
    return ways[last r][last c]
`,
  Co = (e, t, n) => ({
    rows: [
      { label: `Grid`, value: `3 × 4` },
      { label: `Squares filled`, detail: `of 12`, value: e, meter: e / 12 },
      { label: `Routes to the far corner`, value: t, active: !0 },
    ],
    note: n,
  }),
  wo = lessonGridPaths({w, s, p, So, m, xo, Co}),
  To = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 3, 3, 3, 3],
    [0, 0, 3, 4, 4, 7],
    [0, 0, 3, 4, 5, 7],
  ],
  Eo = (e, t = 6) =>
    Object.fromEntries(
      To.slice(0, e).flatMap((n, r) =>
        n.slice(0, r === e - 1 ? t : 6).map((e, t) => [`${r},${t}`, e]),
      ),
    ),
  Do = `
knapsack(items, capacity):
    best[0][any c] ← 0
    for each item i, of weight w and value v:
        for c from 0 to capacity:
            leave ← best[i − 1][c]
            if w ≤ c: take ← v + best[i − 1][c − w]
            best[i][c] ← the larger of leave and take
    return best[last item][capacity]
`,
  Oo = [
    [`A`, `2 kg`, `worth 3`],
    [`B`, `3 kg`, `worth 4`],
    [`C`, `4 kg`, `worth 5`],
  ],
  ko = (e, t, n) => ({
    rows: [
      ...Oo.map(([n, r, i], a) => ({
        label: `Item ${n}`,
        active: a === e,
        chips: [{ text: r }, { text: i, tone: t.includes(n) ? `best` : `` }],
      })),
      { label: `The bag holds`, value: `5 kg` },
    ],
    note: n,
  }),
  Ao = lessonKnapsack({w, s, p, Do, m, Eo, ko}),
  jo = [0, 1, 2, 1, 1, 2, 2, 2],
  Mo = (e) => Object.fromEntries(jo.slice(0, e).map((e, t) => [`0,${t}`, e])),
  No = `
fewest_coins(coins, amount):
    fewest[0] ← 0
    for a from 1 to amount:
        fewest[a] ← 1 + the smallest of fewest[a − c],
            over every coin c that is not bigger than a
    return fewest[amount]
`,
  Po = (e, t, n) => ({
    rows: [
      { label: `Coins`, chips: [1, 3, 4].map((e) => ({ text: e })) },
      { label: `Amount`, value: e },
      { label: `Fewest coins`, value: t, active: !0 },
    ],
    note: n,
  }),
  Fo = lessonCoinChange({w, s, p, No, m, Mo, Po}),
  Io = [3, 1, 4, 2, 5],
  Lo = [1, 1, 2, 2, 3],
  Ro = (e) =>
    Object.fromEntries([
      ...Io.map((e, t) => [`1,${t}`, e]),
      ...Lo.slice(0, e).map((e, t) => [`0,${t}`, e]),
    ]),
  zo = `
longest_rising(a):
    for i from the first cell to the last:
        longest[i] ← 1
        for each j before i:
            if a[j] < a[i]:
                longest[i] ← the larger of
                    longest[i] and longest[j] + 1
    return the largest value in longest
`,
  Bo = (e, t, n) => ({
    rows: [
      { label: `The numbers`, chips: Io.map((e) => ({ text: e })) },
      { label: `Cells filled`, detail: `of 5`, value: e, meter: e / 5 },
      { label: `Longest so far`, value: t, active: !0 },
    ],
    note: n,
  }),
  Vo = lessonLongestIncreasingSubsequence({w, s, p, zo, m, Ro, Bo}),
  Ho = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1],
    [0, 1, 1, 1, 1],
    [0, 1, 2, 2, 2],
  ],
  Uo = (e) =>
    Object.fromEntries(
      Ho.slice(0, e).flatMap((e, t) => e.map((e, n) => [`${t},${n}`, e])),
    ),
  Wo = Object.keys(Uo(4)),
  Go = (...e) => Wo.filter((t) => !e.includes(t)),
  Ko = `
longest_common(a, b):
    same[0][any j] ← 0,  same[any i][0] ← 0
    for i from 1 to length of a:
        for j from 1 to length of b:
            if a[i] = b[j]:
                same[i][j] ← same[i − 1][j − 1] + 1
            else:
                same[i][j] ← the larger of
                    same[i − 1][j] and same[i][j − 1]
    return same[last i][last j]
`,
  qo = (e, t, n) => ({
    rows: [
      { label: `First word`, value: `TAN` },
      { label: `Second word`, value: `ANTS` },
      { label: `Rows filled`, detail: `of 4`, value: e, meter: e / 4 },
      { label: `Longest so far`, value: t, active: !0 },
    ],
    note: n,
  }),
  Jo = lessonSequences({w, s, p, Ko, m, Uo, qo, Go}),
  Yo = [
    [0, 1, 2, 3],
    [1, 1, 2, 3],
    [2, 1, 2, 3],
    [3, 2, 1, 2],
  ],
  Xo = (e) =>
    Object.fromEntries(
      Yo.flatMap((t, n) =>
        t
          .map((e, t) => [`${n},${t}`, e])
          .filter(([,], t) => n === 0 || t === 0 || n <= e),
      ),
    ),
  Zo = [`3,3`, `3,2`, `2,1`, `1,0`, `0,0`],
  Qo = Object.keys(Xo(3)).filter((e) => !Zo.includes(e)),
  $o = `
edit_distance(a, b):
    edits[i][0] ← i,  edits[0][j] ← j
    for each i, and each j:
        if a[i] = b[j]:
            edits[i][j] ← edits[i − 1][j − 1]
        else:
            edits[i][j] ← 1 + the smallest of
                edits[i − 1][j]         // delete
                edits[i][j − 1]         // insert
                edits[i − 1][j − 1]     // replace
    return edits[last i][last j]
`,
  es = (e, t, n) => ({
    rows: [
      { label: `From`, value: `SEA` },
      { label: `To`, value: `EAT` },
      { label: `Rows filled`, detail: `of 4`, value: e, meter: e / 4 },
      { label: `Edits needed`, value: t, active: !0 },
    ],
    note: n,
  }),
  ts = lessonEditDistance({w, s, p, $o, m, Xo, es, Zo, Qo}),
  ns = (e) => 2 ** (7 - e),
  rs = [128, 64, 32, 16, 8, 4, 2, 1],
  is = Object.fromEntries([
    ...[64, 32, 8, 4, 2, 1].map((e) => [`x${e}`, 1]),
    ...rs.map((e) => [`m${e}`, 1]),
  ]),
  as = (...e) => rs.map((t) => (e.includes(t) ? `x${t}` : null)),
  os = (...e) => rs.map((t) => (e.includes(t) ? [`m${t}`] : [])),
  ss = (e) =>
    [...e.toString(2).padStart(8, `0`)].map((e) => ({
      text: e,
      tone: e === `1` ? `best` : `quiet`,
    })),
  cs = `
test(x, k):
    mask ← only bit k switched on
    return (x AND mask) is not 0

set(x, k):
    return x OR mask

clear(x, k):
    return x AND (NOT mask)

toggle(x, k):
    return x XOR mask
`,
  ls = (e, t, n, r, i, a = !1) => ({
    rows: [
      { label: `x`, detail: `= ${e}`, chips: ss(e) },
      {
        label: `mask`,
        detail: t === null ? `` : a ? `= NOT ${255 - t}` : `= ${t}`,
        chips: t === null ? [{ text: `none`, tone: `quiet` }] : ss(t),
      },
      { label: `Operation`, value: n },
      { label: `Result`, value: r, active: !0 },
    ],
    note: i,
  }),
  us = lessonBitsAndMasks({y, is, ns, s, p, cs, m, as, os, ls}),
  ds = (e) => 2 ** (7 - e),
  fs = [128, 64, 32, 16, 8, 4, 2, 1],
  ps = { hi: 1, lo: 1, eight: 1, four: 1, m8: 1, m2: 1, m1: 1 },
  ms = (e) => fs.map((t) => e[t] ?? null),
  hs = (...e) => fs.map((t) => (e.includes(t) ? [`m${t}`] : [])),
  gs = (e) =>
    [...e.toString(2).padStart(8, `0`)].map((e) => ({
      text: e,
      tone: e === `1` ? `best` : `quiet`,
    })),
  _s = `
double(x):
    return x << 1

halve(x):
    return x >> 1

count_ones(x):
    count ← 0
    while x is not 0:
        x ← x AND (x − 1)     // drops the lowest 1
        count ← count + 1
    return count

is_power_of_two(x):
    return x is not 0 and (x AND (x − 1)) = 0
`,
  vs = (e, t, n, r) => ({
    rows: [
      { label: `x`, detail: `= ${e}`, chips: gs(e) },
      { label: `Trick`, value: t },
      { label: `Gives`, value: n, active: !0 },
    ],
    note: r,
  }),
  ys = lessonBitTricks({y, ps, ds, s, p, _s, m, ms, hs, vs}),
  bs = [7, 6, 5, 4, 3, 2, 1, 0],
  xs = Object.fromEntries([
    ...[1, 3, 4, 5, 6].map((e) => [`a${e}`, 1]),
    ...[3, 4, 5].map((e) => [`b${e}`, 1]),
  ]),
  Ss = (...e) => bs.map((t) => (e.includes(t) ? `a${t}` : null)),
  Cs = (...e) => bs.map((t) => (e.includes(t) ? [`b${t}`] : [])),
  ws = (e) => 7 - e,
  Ts = (...e) => e.map((e) => `a${e}`),
  Es = `
contains(set, k):
    return bit k of set is on

add(set, k):
    switch bit k on

intersection(a, b):
    return a AND b

union(a, b):
    return a OR b

difference(a, b):
    return a AND (NOT b)
`,
  Ds = (e) =>
    e.length ? e.map((e) => ({ text: e })) : [{ text: `empty`, tone: `quiet` }],
  Os = (e, t, n, r, i) => ({
    rows: [
      { label: `A`, chips: Ds(e) },
      { label: `B`, chips: t ? Ds(t) : [{ text: `not yet`, tone: `quiet` }] },
      { label: `Operation`, value: n },
      { label: `Result`, chips: Ds(r), active: !0 },
    ],
    note: i,
  }),
  ks = lessonBitsets({y, xs, bs, s, p, Es, m, Ss, Cs, ws, Os, Ts}),
  As = {
    a: { label: `A`, at: [0, 6] },
    b: { label: `B`, at: [9, 0] },
    c: { label: `C`, at: [24, 6] },
    d: { label: `D`, at: [9, 16] },
  },
  js = [
    [`a`, `b`, 4],
    [`b`, `c`, 7],
    [`c`, `d`, 6],
    [`d`, `a`, 3],
    [`a`, `c`, 9],
    [`b`, `d`, 2],
  ],
  Ms = [`a`, `b`, `c`, `d`],
  Ns = [`a-b`, `b-c`, `c-d`, `d-a`],
  Ps = `
check(route, budget):
    total ← add up the roads along the route
    return total ≤ budget          // one pass: quick

find_best(towns):
    best ← nothing
    for each order the towns could be visited in:
        if that round trip is cheaper than best:
            best ← that round trip
    return best                    // every order: hopeless
`,
  Fs = (e, t, n) => ({
    rows: [
      {
        label: `Route`,
        chips: e.length
          ? e.map((e) => ({ text: e }))
          : [{ text: `none yet`, tone: `quiet` }],
      },
      { label: `Cost`, value: t, active: !0 },
      { label: `Round trips possible`, detail: `for 4 towns`, value: 3 },
    ],
    note: n,
  }),
  Is = (e) => ({
    rows: [
      { label: `4 towns`, value: `3 round trips` },
      { label: `5 towns`, value: `12` },
      { label: `10 towns`, value: `181,440` },
      { label: `15 towns`, value: `43.6 billion` },
      { label: `20 towns`, value: `60 million billion`, active: !0 },
    ],
    note: e,
  }),
  Ls = [
    di,
    bi,
    Ei,
    Pi,
    Vi,
    qi,
    $i,
    sa,
    ma,
    Ta,
    Aa,
    Ba,
    qa,
    $a,
    io,
    mo,
    yo,
    wo,
    Ao,
    Fo,
    Vo,
    Jo,
    ts,
    us,
    ys,
    ks,
    lessonPVsNp({U, As, js, s, p, Ps, m, Fs, Ms, Ns, Is}),
  ];
export { Ur as structures, Ls as techniques };

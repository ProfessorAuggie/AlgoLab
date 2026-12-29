// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonTopologicalSort({ U, Wn, Gn, s, p, Kn, m, qn }) {
  return {
    id: `topological-sort`,
    title: `Topological Sort`,
    createScene: (e) => U(e, { nodes: Wn, edges: Gn, directed: !0 }),
    cards: [s, p(Kn), m(`The order`)],
    steps: [
      {
        label: `What must come first`,
        kind: `Problem`,
        body: [
          `Six jobs, and some depend on others: an arrow from A to C means A has to be finished before C can start. Courses with prerequisites, steps in a build, getting dressed.`,
          `A <strong>topological order</strong> is a way to line the jobs up so that every arrow points forwards. No job comes before something it depends on.`,
        ],
        state: {},
        facts: qn([], []),
      },
      {
        label: `Count what each waits for`,
        kind: `Setup`,
        body: [
          `For every job, count the arrows coming <em>in</em>: how many things it is still waiting for.`,
          `A and B are waiting for nothing. They can be done right away.`,
        ],
        state: {
          marks: { a: 0, b: 0, c: 2, d: 1, e: 1, f: 2 },
          lit: [`a`, `b`],
        },
        facts: qn([], [`A`, `B`]),
        lines: [2, 3],
      },
      {
        label: `Do one that is ready`,
        kind: `Step`,
        body: [
          `Do A. Everything A pointed at now has one thing fewer to wait for: C drops from 2 to 1.`,
          `C is still waiting for B, so it is not ready yet.`,
        ],
        state: {
          found: [`a`],
          cold: [`a-c`],
          marks: { b: 0, c: 1, d: 1, e: 1, f: 2 },
          lit: [`b`],
        },
        facts: qn([`A`], [`B`]),
        lines: [5, 6, 7],
      },
      {
        label: `Finishing frees others`,
        kind: `Step`,
        body: [
          `Do B. Its arrows go to C and D, and both drop to zero.`,
          `Two more jobs have just become ready. Nothing was searched for: finishing B is what revealed them.`,
        ],
        state: {
          found: [`a`, `b`],
          cold: [`a-c`, `b-c`, `b-d`],
          marks: { c: 0, d: 0, e: 1, f: 2 },
          lit: [`c`, `d`],
        },
        facts: qn([`A`, `B`], [`C`, `D`]),
        lines: [7, 8],
      },
      {
        label: `Keep going`,
        kind: `Step`,
        body: [
          `Do C, which frees E. Do D, which leaves F waiting for one thing. Do E, and F is free.`,
          `Whenever more than one job is ready, either may go first. There is usually more than one valid order.`,
        ],
        state: {
          found: [`a`, `b`, `c`, `d`, `e`],
          cold: [`a-c`, `b-c`, `b-d`, `c-e`, `d-f`, `e-f`],
          marks: { f: 0 },
          lit: [`f`],
        },
        facts: qn([`A`, `B`, `C`, `D`, `E`], [`F`]),
        lines: [4, 5],
      },
      {
        label: `Every arrow points forwards`,
        kind: `Result`,
        body: [
          `F is last. The order is A, B, C, D, E, F, and every dependency is respected.`,
          `If jobs were left over with nothing ready, they would be waiting on each other in a circle: a loop, and no order exists. So this is also how dependency loops are detected.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(V + E): every job is taken once and every arrow is counted off once.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`, `e`, `f`],
          hot: [`a-c`, `b-c`, `b-d`, `c-e`, `d-f`, `e-f`],
        },
        facts: qn(
          [`A`, `B`, `C`, `D`, `E`, `F`],
          [],
          `Only works on a graph with no loops.`,
        ),
        lines: [9],
      },
    ],
  };
}

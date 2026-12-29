// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonShortestPaths({ U, ir, ar, s, p, or, m, cr }) {
  return {
    id: `shortest-paths`,
    title: `Shortest Paths`,
    createScene: (e) => U(e, { nodes: ir, edges: ar }),
    cards: [s, p(or), m(`Best known distance from A`)],
    steps: [
      {
        label: `Not all edges are equal`,
        kind: `Problem`,
        body: [
          `When edges have weights, the fewest edges is no longer the shortest way. A to B direct costs 4. A to C to B is two edges, and costs 3.`,
          `<strong>Dijkstra’s algorithm</strong> finds the cheapest route from one node to every other. It is breadth-first search that pays attention to cost.`,
        ],
        state: { lit: [`a`], say: { at: `a`, text: `start here` } },
        facts: cr([`–`, `–`, `–`, `–`, `–`], []),
      },
      {
        label: `Best guesses`,
        kind: `Setup`,
        body: [
          `Give every node a best known distance from A. A itself is 0. Nothing else has been reached, so everything else starts at infinity.`,
          `These are guesses that can only get better. The work is improving them until they are right.`,
        ],
        state: { lit: [`a`], marks: { a: 0, b: `∞`, c: `∞`, d: `∞`, e: `∞` } },
        facts: cr([0, `∞`, `∞`, `∞`, `∞`], []),
        lines: [2],
      },
      {
        label: `Settle the nearest`,
        kind: `Step`,
        body: [
          `The unsettled node with the smallest distance is A, at 0. Nothing can be closer, so 0 is final: A is <strong>settled</strong>.`,
          `Now try each edge out of A. B can be reached for 4 and C for 1, both better than infinity.`,
        ],
        state: {
          found: [`a`],
          lit: [`c`],
          marks: { a: 0, b: 4, c: 1, d: `∞`, e: `∞` },
          hot: [`a-b`, `a-c`],
          tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `a` }],
        },
        facts: cr([0, 4, 1, `∞`, `∞`], [`A`]),
        lines: [4, 5, 6, 7, 8],
      },
      {
        label: `A better way round`,
        kind: `Step`,
        body: [
          `The nearest unsettled node is now C, at 1, so settle it. From C, B costs 1 + 2 = 3. That beats the 4 it had, so B’s guess improves and its route changes.`,
          `E is reached for the first time: 1 + 7 = 8.`,
        ],
        note: {
          title: `Why settle the nearest`,
          text: `Every other route to it would go through something farther away first, so none can be shorter.`,
        },
        state: {
          found: [`a`, `c`],
          lit: [`b`],
          marks: { a: 0, b: 3, c: 1, d: `∞`, e: 8 },
          hot: [`a-c`, `c-b`, `c-e`],
          tour: [{ to: `c` }, { to: `b`, from: `c` }, { to: `e`, from: `c` }],
        },
        facts: cr([0, 3, 1, `∞`, 8], [`A`, `C`]),
        lines: [7, 8],
      },
      {
        label: `Outwards by cost`,
        kind: `Step`,
        body: [
          `B is next, at 3. Through B, D can be reached for 3 + 3 = 6.`,
          `The settled nodes spread outwards from A in order of distance: 0, 1, 3. Next will be whichever of D and E is closer.`,
        ],
        state: {
          found: [`a`, `c`, `b`],
          lit: [`d`],
          marks: { a: 0, b: 3, c: 1, d: 6, e: 8 },
          hot: [`a-c`, `c-b`, `c-e`, `b-d`],
          tour: [{ to: `b` }, { to: `d`, from: `b` }],
        },
        facts: cr([0, 3, 1, 6, 8], [`A`, `C`, `B`]),
        lines: [4, 5],
      },
      {
        label: `Every distance final`,
        kind: `Result`,
        body: [
          `D settles at 6, and through it E improves once more: 6 + 1 = 7, beating the direct road from C. E settles last.`,
          `The coloured edges are the cheapest route to every town. The best way to E uses four roads, and two of the six roads are not used at all.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O((V + E) log V) with a priority queue to find the nearest. Weights must not be negative.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`, `e`],
          marks: { a: 0, b: 3, c: 1, d: 6, e: 7 },
          hot: [`a-c`, `c-b`, `b-d`, `d-e`],
          cold: [`a-b`, `c-e`],
          tour: [{ to: `d` }, { to: `e`, from: `d` }],
        },
        facts: cr(
          [0, 3, 1, 6, 7],
          [`A`, `C`, `B`, `D`, `E`],
          `Settled nearest first.`,
        ),
      },
    ],
  };
}

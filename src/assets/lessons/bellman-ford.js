// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonBellmanFord({ U, ur, dr, s, p, fr, m, mr }) {
  return {
    id: `bellman-ford`,
    title: `Bellman–Ford`,
    createScene: (e) => U(e, { nodes: ur, edges: dr, directed: !0 }),
    cards: [s, p(fr), m(`Best known distance from A`)],
    steps: [
      {
        label: `A road that pays you`,
        kind: `Problem`,
        body: [
          `Dijkstra’s algorithm settles the nearest node and never looks at it again. Here it would settle B at 4, by the direct road.`,
          `But C to B costs −3. Going round by C costs 5 − 3 = 2. With a negative edge, a longer way round can turn out cheaper, and settling early is wrong.`,
        ],
        state: { lit: [`a`], say: { at: `b`, text: `4, or 2?` } },
        facts: mr(`–`, [`–`, `–`, `–`, `–`], []),
      },
      {
        label: `Settle nothing`,
        kind: `Setup`,
        body: [
          `<strong>Bellman–Ford</strong> makes no early decisions. Start the same way: A is 0, everything else infinity.`,
          `Then go through <em>every edge</em>, asking one question each time: does this edge give its far end a better distance? And do that whole pass again and again.`,
        ],
        state: { lit: [`a`], marks: { a: 0, b: `∞`, c: `∞`, d: `∞` } },
        facts: mr(0, [0, `∞`, `∞`, `∞`], [`A`]),
        lines: [2],
      },
      {
        label: `Pass one`,
        kind: `Pass`,
        body: [
          `B to D and C to B do nothing yet: B and C are still at infinity. A to B gives B a distance of 4. A to C gives C 5.`,
          `One pass, and everything one edge from A is known.`,
        ],
        state: {
          found: [`a`],
          lit: [`b`, `c`],
          marks: { a: 0, b: 4, c: 5, d: `∞` },
          hot: [`a-b`, `a-c`],
        },
        facts: mr(1, [0, 4, 5, `∞`], [`B`, `C`]),
        lines: [4, 5, 6],
      },
      {
        label: `Pass two`,
        kind: `Pass`,
        body: [
          `B to D: 4 + 2 gives D a distance of 6. Then C to B: 5 − 3 = 2, which beats 4. B improves.`,
          `D’s 6 was worked out from B’s old distance, so it is now out of date. Nobody goes back to fix it. The next pass will.`,
        ],
        state: {
          found: [`a`],
          lit: [`b`, `d`],
          marks: { a: 0, b: 2, c: 5, d: 6 },
          hot: [`c-b`, `b-d`],
        },
        facts: mr(2, [0, 2, 5, 6], [`B`, `D`]),
        lines: [4, 5, 6],
      },
      {
        label: `Pass three`,
        kind: `Pass`,
        body: [
          `B to D again: 2 + 2 = 4, better than 6. Nothing else changes.`,
          `Each pass pushes correct distances one edge further out. The cheapest way to D is three edges long, so it took three passes.`,
        ],
        state: {
          found: [`a`],
          lit: [`d`],
          marks: { a: 0, b: 2, c: 5, d: 4 },
          hot: [`a-c`, `c-b`, `b-d`],
        },
        facts: mr(3, [0, 2, 5, 4], [`D`]),
        lines: [4, 5, 6],
      },
      {
        label: `Slow, but never fooled`,
        kind: `Result`,
        body: [
          `A cheapest route never needs more than (nodes − 1) edges, so that many passes is always enough.`,
          `Run one extra pass. If something <em>still</em> improves, there is a loop whose total is negative: go round it for ever and the cost keeps falling. Bellman–Ford is how you find that out.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(V × E). Dijkstra is much faster, so use this only when an edge can be negative.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`],
          marks: { a: 0, b: 2, c: 5, d: 4 },
          hot: [`a-c`, `c-b`, `b-d`],
          cold: [`a-b`],
        },
        facts: mr(3, [0, 2, 5, 4], []),
        lines: [7, 8],
      },
    ],
  };
}

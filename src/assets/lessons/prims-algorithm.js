// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonPrimsAlgorithm({ U, zr, Br, s, p, Vr, m, Hr }) {
  return {
    id: `prims-algorithm`,
    title: `Prim’s Algorithm`,
    createScene: (e) => U(e, { nodes: zr, edges: Br }),
    cards: [s, p(Vr), m(`The tree`)],
    steps: [
      {
        label: `Grow one tree`,
        kind: `Concept`,
        body: [
          `Kruskal built the spanning tree out of the cheapest edges wherever they were, and let the pieces join up. <strong>Prim’s algorithm</strong> reaches the same tree another way: start from one node and grow outward.`,
          `At every step the tree is a single connected piece. The only question is which edge to grow along next.`,
        ],
        state: { found: [`a`], say: { at: `a`, text: `start anywhere` } },
        facts: Hr([`A`], [], 0),
      },
      {
        label: `The cheapest edge leaving the tree`,
        kind: `Step`,
        body: [
          `Two roads leave A: 4 to B, 1 to C. Take the cheaper, and C joins the tree.`,
          `The number over each outside node is the cheapest road linking it to the tree so far. B has just improved: 2 through C beats 4 from A. D cannot be reached yet.`,
        ],
        state: {
          found: [`a`, `c`],
          hot: [`a-c`],
          marks: { b: 2, d: `∞`, e: 7 },
          lit: [`b`],
        },
        facts: Hr([`A`, `C`], [`A–C 1`], 1),
        lines: [3, 4, 5, 6, 7],
      },
      {
        label: `Again, from the whole tree`,
        kind: `Step`,
        body: [
          `The cheapest way out of the tree is now the 2 to B. Take it.`,
          `A–B is left with both ends inside, so it can never be used: it would only close a loop. Through B, D comes within reach at 3.`,
        ],
        state: {
          found: [`a`, `c`, `b`],
          hot: [`a-c`, `c-b`],
          cold: [`a-b`],
          marks: { d: 3, e: 7 },
          lit: [`d`],
        },
        facts: Hr([`A`, `C`, `B`], [`A–C 1`, `C–B 2`], 3),
        lines: [3, 4, 5, 6, 7],
      },
      {
        label: `A better offer turns up`,
        kind: `Step`,
        body: [
          `D is nearer than E: 3 against 7. D joins.`,
          `And D has a road to E that costs only 1. E’s number drops from 7 to 1.`,
        ],
        state: {
          found: [`a`, `c`, `b`, `d`],
          hot: [`a-c`, `c-b`, `b-d`],
          cold: [`a-b`],
          marks: { e: 1 },
          lit: [`e`],
        },
        facts: Hr([`A`, `C`, `B`, `D`], [`A–C 1`, `C–B 2`, `B–D 3`], 6),
        lines: [3, 4, 5, 6, 7],
      },
      {
        label: `Everyone is in`,
        kind: `Step`,
        body: [
          `E joins by the 1. No node is left outside, so the tree is finished: four edges, total cost 7.`,
          `It is exactly the tree Kruskal found. Both methods are guaranteed a cheapest tree. Where several trees tie they may pick different ones, but the total always comes out the same.`,
        ],
        state: {
          found: [`a`, `b`, `c`, `d`, `e`],
          hot: [`a-c`, `c-b`, `b-d`, `d-e`],
          cold: [`a-b`, `c-e`],
        },
        facts: Hr(
          [`A`, `C`, `B`, `D`, `E`],
          [`A–C 1`, `C–B 2`, `B–D 3`, `D–E 1`],
          7,
        ),
      },
      {
        label: `Dijkstra’s cousin`,
        kind: `Result`,
        body: [
          `Keep the outside nodes in a min-heap, ordered by their number, and each step is a pop followed by a few updates.`,
          `That is Dijkstra’s algorithm with one change. Dijkstra’s number is the distance from the <em>start</em>. Prim’s is the distance from the <em>tree</em>.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(E log V) with a heap, the same as Kruskal. Prim needs no sorting and no union-find.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`, `e`],
          hot: [`a-c`, `c-b`, `b-d`, `d-e`],
          cold: [`a-b`, `c-e`],
        },
        facts: Hr(
          [`A`, `C`, `B`, `D`, `E`],
          [`A–C 1`, `C–B 2`, `B–D 3`, `D–E 1`],
          7,
        ),
      },
    ],
  };
}

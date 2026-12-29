// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonGraphRepresentation({
  U,
  vn,
  yn,
  s,
  m,
  Sn,
  xn,
  Cn,
  bn,
}) {
  return {
    id: `graph-representation`,
    title: `Graph Representation`,
    createScene: (e) => U(e, { nodes: vn, edges: yn }),
    cards: [s, m(`How it is stored`)],
    steps: [
      {
        label: `Things…`,
        kind: `Concept`,
        body: [
          `A list puts things in a line. A tree puts them in a hierarchy. Most of the world is neither: towns joined by roads, people who know each other, pages that link to pages.`,
          `A <strong>graph</strong> is how to hold that. It starts with a set of things, called <strong>nodes</strong> (or vertices).`,
        ],
        state: { edges: [], weights: !1 },
        facts: {
          rows: Sn.map((e) => ({
            label: xn(e),
            chips: [{ text: `no neighbours`, tone: `quiet` }],
          })),
          note: `Six nodes, nothing joining them yet.`,
        },
      },
      {
        label: `…and the links between them`,
        kind: `Concept`,
        body: [
          `Then come the <strong>edges</strong>: each one joins two nodes. That is all a graph is. There is no first node, no root, no order.`,
          `A linked list is a graph where every node has one way on. A tree is a graph with no loops. Graphs are the general case.`,
        ],
        state: { weights: !1 },
        facts: Cn(null, `Each row lists a node’s neighbours.`),
      },
      {
        label: `Neighbours`,
        kind: `Concept`,
        body: [
          `Two nodes joined by an edge are <strong>neighbours</strong>. B has three: A, D and E.`,
          `Nearly every graph algorithm comes down to one move, repeated: “for each neighbour of this node…”. So the way a graph is stored has to make that move quick.`,
        ],
        state: {
          weights: !1,
          found: [`b`],
          lit: [`a`, `d`, `e`],
          hot: [`a-b`, `b-d`, `b-e`],
          cold: [`a-c`, `c-f`, `e-f`],
          dim: [`c`, `f`],
        },
        facts: Cn(`b`),
      },
      {
        label: `An adjacency list`,
        kind: `Storage`,
        body: [
          `The usual way: for every node, keep a list of its neighbours. To visit E’s neighbours, go to E’s list and read it: B, F.`,
          `It takes space for each node and each edge and nothing more. For graphs where most pairs are <em>not</em> joined, which is almost all real ones, this is what you want.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `Space O(V + E). Listing a node’s neighbours takes as long as it has neighbours.`,
        },
        state: {
          weights: !1,
          found: [`e`],
          lit: [`b`, `f`],
          hot: [`b-e`, `e-f`],
          cold: [`a-b`, `a-c`, `b-d`, `c-f`],
          dim: [`a`, `c`, `d`],
        },
        facts: Cn(`e`),
      },
      {
        label: `An adjacency matrix`,
        kind: `Storage`,
        body: [
          `The other way: a grid with a row and a column for every node, and a 1 wherever two are joined. “Is C joined to F?” is one look: row C, column F.`,
          `That answer is instant. But the grid has a cell for every possible pair, used or not, and finding a node’s neighbours means reading its whole row.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `Space O(V²). Good for small or dense graphs; wasteful for big sparse ones.`,
        },
        state: {
          weights: !1,
          found: [`c`, `f`],
          hot: [`c-f`],
          cold: [`a-b`, `a-c`, `b-d`, `b-e`, `e-f`],
          dim: [`a`, `b`, `d`, `e`],
        },
        facts: ((e, t) => ({
          rows: Sn.map((t) => ({
            label: xn(t),
            active: t === e,
            chips: Sn.map((e) =>
              bn[t].includes(e)
                ? { text: `1`, tone: `best` }
                : { text: `0`, tone: `quiet` },
            ),
          })),
          note: t,
        }))(`c`, `Columns run A to F, like the rows.`),
      },
      {
        label: `Direction and weight`,
        kind: `Variations`,
        body: [
          `Two things can be added to an edge. A <strong>weight</strong>: a number for what it costs to use, such as a distance or a time. And a <strong>direction</strong>: a one-way street, or “follows” on a social network.`,
          `Either store is easily extended. A list keeps the weight beside each neighbour; a matrix puts the weight where the 1 was.`,
        ],
        state: {},
        facts: {
          rows: Sn.map((e) => ({
            label: xn(e),
            chips: yn.flatMap(([t, n, r]) =>
              t === e
                ? [{ text: `${xn(n)} ${r}` }]
                : n === e
                  ? [{ text: `${xn(t)} ${r}` }]
                  : [],
            ),
          })),
          note: `Each neighbour, with the weight of the edge to it.`,
        },
      },
    ],
  };
}

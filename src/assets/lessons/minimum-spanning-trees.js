// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMinimumSpanningTrees({
  U,
  Nr,
  Pr,
  s,
  p,
  Fr,
  m,
  Lr,
}) {
  return {
    id: `minimum-spanning-trees`,
    title: `Minimum Spanning Trees`,
    createScene: (e) => U(e, { nodes: Nr, edges: Pr }),
    cards: [s, p(Fr), m(`Kruskal’s algorithm`)],
    steps: [
      {
        label: `Connect everything, cheaply`,
        kind: `Problem`,
        body: [
          `Five towns need joining to one network. Cable can be laid along any road, at the cost shown. Which roads should be used so that every town is connected and the total is as small as possible?`,
          `The answer never contains a loop, since a loop always has one cable too many. So it is a tree that reaches every node: a <strong>minimum spanning tree</strong>.`,
        ],
        state: {},
        facts: Lr(0, [], 0),
      },
      {
        label: `Cheapest edge first`,
        kind: `Step`,
        body: [
          `Sort the roads by cost and take them in order. The two cheapest cost 1 each: A to C, and D to E. Neither closes a loop, so both are kept.`,
          `There are now two separate groups, and B on its own.`,
        ],
        state: { hot: [`a-c`, `d-e`], found: [`a`, `c`, `d`, `e`] },
        facts: Lr(2, [], 2),
        lines: [2, 3, 4, 5],
      },
      {
        label: `Keep taking the cheapest`,
        kind: `Step`,
        body: [
          `Next is C to B, at 2. B was not connected to anything, so the edge is kept. Then B to D, at 3: its ends are in different groups, so it joins them.`,
          `Every town can now reach every other.`,
        ],
        state: {
          hot: [`a-c`, `d-e`, `c-b`, `b-d`],
          found: [`a`, `b`, `c`, `d`, `e`],
        },
        facts: Lr(4, [], 7),
        lines: [4, 5],
      },
      {
        label: `Skip anything that closes a loop`,
        kind: `Step`,
        body: [
          `A to B costs 4, but A and B are already connected through C. Adding it would only make a loop. Skip it. The same goes for C to E.`,
          `“Are these two already connected?” is exactly what union-find answers, which is why the two are used together.`,
        ],
        state: {
          hot: [`a-c`, `d-e`, `c-b`, `b-d`],
          cold: [`a-b`, `c-e`],
          found: [`a`, `b`, `c`, `d`, `e`],
          say: { at: `b`, text: `A–B would close a loop` },
        },
        facts: Lr(4, [4, 5], 7),
        lines: [6],
      },
      {
        label: `The cheapest network`,
        kind: `Result`,
        body: [
          `Four edges join five towns, for a total of 7. No other choice of roads connects everything for less.`,
          `Always taking the cheapest safe edge is a <strong>greedy</strong> method, and here greed is provably right.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(E log E), nearly all of it the sorting.`,
        },
        state: {
          hot: [`a-c`, `d-e`, `c-b`, `b-d`],
          cold: [`a-b`, `c-e`],
          found: [`a`, `b`, `c`, `d`, `e`],
        },
        facts: Lr(4, [4, 5], 7, `n towns always need n − 1 cables.`),
        lines: [7],
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonDepthFirstSearch({ U, vn, kn, s, p, An, m, jn }) {
  return {
    id: `depth-first-search`,
    title: `Depth-First Search`,
    createScene: (e) => U(e, { nodes: vn, edges: kn }),
    cards: [s, p(An), m(`Where it has been`)],
    steps: [
      {
        label: `As far as it goes`,
        kind: `Concept`,
        body: [
          `Breadth-first search spreads out evenly. <strong>Depth-first search</strong> does the opposite: pick a way and follow it as far as it goes, and only come back when there is nowhere new to go.`,
          `It is how you would explore a maze with a ball of string.`,
        ],
        state: { lit: [`a`], say: { at: `a`, text: `start here` } },
        facts: jn([], []),
      },
      {
        label: `Go deep`,
        kind: `Step`,
        body: [
          `From A take the first unseen neighbour, B. Do not look at A’s other neighbour yet. From B take its first unseen neighbour, D.`,
          `The numbers are the order nodes were first reached in.`,
        ],
        state: {
          lit: [`a`, `b`, `d`],
          marks: { a: 1, b: 2, d: 3 },
          hot: [`a-b`, `b-d`],
          tour: [{ to: `a` }, { to: `b` }, { to: `d` }],
        },
        facts: jn([`A`, `B`, `D`], []),
        lines: [2, 3, 4, 5],
      },
      {
        label: `Dead end: back up`,
        kind: `Step`,
        body: [
          `D has no unseen neighbours, so it is finished. Go <strong>back</strong> the way you came, to B, and try B’s next neighbour: E.`,
          `Going back is the string being wound in. In code it is a function returning, or a stack being popped.`,
        ],
        state: {
          found: [`d`],
          lit: [`a`, `b`, `e`],
          marks: { a: 1, b: 2, d: 3, e: 4 },
          hot: [`a-b`, `b-d`, `b-e`],
          tour: [{ to: `d` }, { to: `b` }, { to: `e` }],
        },
        facts: jn([`A`, `B`, `E`], [`D`]),
        lines: [6],
      },
      {
        label: `Deep again`,
        kind: `Step`,
        body: [
          `From E on to F, and from F on to C. Each time the search just takes the next step it can.`,
          `Notice C: it is right next to A, and it is the last node reached.`,
        ],
        state: {
          found: [`d`],
          lit: [`a`, `b`, `e`, `f`, `c`],
          marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 },
          hot: [`a-b`, `b-d`, `b-e`, `e-f`, `c-f`],
          tour: [{ to: `e` }, { to: `f` }, { to: `c` }],
        },
        facts: jn([`A`, `B`, `E`, `F`, `C`], [`D`]),
        lines: [3, 4, 5],
      },
      {
        label: `Unwind`,
        kind: `Step`,
        body: [
          `C’s only other neighbour is A, already seen. So back to F, to E, to B, to A, each with nothing new to offer.`,
          `Back at the start with nothing left: every node has been visited once.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(V + E), the same as breadth-first. Only the order differs.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`, `e`, `f`],
          marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 },
          hot: [`a-b`, `b-d`, `b-e`, `e-f`, `c-f`],
          cold: [`a-c`],
          tour: [
            { to: `c` },
            { to: `f` },
            { to: `e` },
            { to: `b` },
            { to: `a` },
          ],
        },
        facts: jn(
          [],
          [`D`, `C`, `F`, `E`, `B`, `A`],
          `Finished deepest first.`,
        ),
        lines: [6],
      },
      {
        label: `A way, not the best way`,
        kind: `Compare`,
        body: [
          `Depth-first search reached C through B, E and F: four edges, when C is one edge from A. It finds <em>a</em> route, not the shortest one.`,
          `What it is good at is questions about structure: is there any way through, is there a loop, what has to come before what. And it needs only a stack, which recursion gives for free.`,
        ],
        note: {
          title: `Rule of thumb`,
          text: `Nearest or fewest steps: breadth-first. Everything, in some order, or anything about loops: depth-first.`,
        },
        state: {
          found: [`a`, `b`, `c`, `d`, `e`, `f`],
          marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 },
          hot: [`a-b`, `b-e`, `e-f`, `c-f`],
          cold: [`a-c`, `b-d`],
          say: { at: `c`, text: `4 edges, not 1` },
        },
        facts: jn([], [`D`, `C`, `F`, `E`, `B`, `A`]),
      },
    ],
  };
}

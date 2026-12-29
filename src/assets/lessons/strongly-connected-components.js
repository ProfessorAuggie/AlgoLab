// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonStronglyConnectedComponents({
  U,
  Yn,
  Xn,
  s,
  p,
  er,
  m,
  nr,
  Zn,
  Qn,
  $n,
}) {
  return {
    id: `strongly-connected-components`,
    title: `Strongly Connected Components`,
    createScene: (e) => U(e, { nodes: Yn, edges: Xn, directed: !0 }),
    cards: [s, p(er), m(`The search`)],
    steps: [
      {
        label: `There, but not back`,
        kind: `Problem`,
        body: [
          `With arrows, getting somewhere and getting back are different questions. From A you can reach F. From F you cannot reach anything.`,
          `Two nodes are <strong>strongly connected</strong> when each can reach the other. The question is how the graph falls apart into groups like that.`,
        ],
        state: {},
        facts: nr([], []),
      },
      {
        label: `A loop holds a group together`,
        kind: `Concept`,
        body: [
          `A points to B, B to C, and C back to A. Start at any of the three and you can get to the other two, and home again.`,
          `These three form one <strong>strongly connected component</strong>.`,
        ],
        state: {
          found: [`a`, `b`, `c`],
          hot: [`a-b`, `b-c`, `c-a`],
          cold: [`c-d`, `d-e`, `e-d`, `e-f`],
          dim: [`d`, `e`, `f`],
        },
        facts: nr([], [`A B C`]),
      },
      {
        label: `A one-way road divides`,
        kind: `Concept`,
        body: [
          `C has a road to D, but nothing comes back from D’s side. So D is not in the first group.`,
          `D and E point at each other: a group of two. F can be reached but leads nowhere: a group of one. Three components, joined by one-way roads.`,
        ],
        state: {
          found: [`a`, `b`, `c`],
          lit: [`d`, `e`],
          hot: Zn,
          cold: Qn,
          say: { at: `d`, text: `no way back to C` },
        },
        facts: nr([], [`A B C`, `D E`, `F`]),
      },
      {
        label: `Pass one: go as deep as you can`,
        kind: `Step`,
        body: [
          `That was by eye. A program does it with two depth-first searches. The first is an ordinary one: from A, follow arrows as far as they go.`,
          `A, B, C, D, E, F. At F there is nowhere left to go.`,
        ],
        state: {
          lit: $n,
          hot: [`a-b`, `b-c`, `c-d`, `d-e`, `e-f`],
          tour: [
            { to: `a` },
            { to: `b`, from: `a` },
            { to: `c`, from: `b` },
            { to: `d`, from: `c` },
            { to: `e`, from: `d` },
            { to: `f`, from: `e` },
          ],
        },
        facts: nr([], []),
        lines: [2, 3],
      },
      {
        label: `Number them on the way out`,
        kind: `Step`,
        body: [
          `The search backs out the way it came. Number each node as it is <em>finished</em>: F first, then E, D, C, B, and A last.`,
          `The node finished last is always in a group that no other group leads into. That is the fact the second pass relies on.`,
        ],
        state: {
          lit: $n,
          marks: { f: 1, e: 2, d: 3, c: 4, b: 5, a: 6 },
          tour: [
            { to: `f` },
            { to: `e`, from: `f` },
            { to: `d`, from: `e` },
            { to: `c`, from: `d` },
            { to: `b`, from: `c` },
            { to: `a`, from: `b` },
          ],
        },
        facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], []),
        lines: [2, 3],
      },
      {
        label: `Pass two: walk the arrows backwards`,
        kind: `Step`,
        body: [
          `Take the highest number, A, and walk <em>against</em> the arrows. That reaches C, then B. Nothing outside leads into this group, so the walk cannot leak out of it: group 1.`,
          `The highest number left is D. Backwards from D reaches E, and C is already taken: group 2. Then F by itself: group 3.`,
        ],
        state: {
          found: [`a`, `b`, `c`],
          lit: [`d`, `e`],
          marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 },
          hot: Zn,
          cold: Qn,
          tour: [
            { to: `a` },
            { to: `c`, from: `a` },
            { to: `b`, from: `c` },
            { to: `d`, from: `d` },
            { to: `e`, from: `d` },
            { to: `f`, from: `f` },
          ],
        },
        facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], [`A B C`, `D E`, `F`]),
        lines: [5, 6, 7, 8, 9],
      },
      {
        label: `A map of the groups`,
        kind: `Result`,
        body: [
          `Shrink each group to a single dot and what is left has no loops at all: group 1 leads to group 2, which leads to group 3. That can be put in topological order.`,
          `This is how a build tool finds modules that depend on each other in a circle, and how a compiler finds functions that call each other.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(V + E): two depth-first searches. This two-pass method is Kosaraju’s algorithm.`,
        },
        state: {
          found: [`a`, `b`, `c`],
          lit: [`d`, `e`],
          marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 },
          hot: Zn,
          cold: Qn,
        },
        facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], [`A B C`, `D E`, `F`]),
      },
    ],
  };
}

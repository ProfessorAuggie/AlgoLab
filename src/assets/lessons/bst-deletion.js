// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonBstDeletion({
  S,
  nt,
  tt,
  s,
  p,
  st,
  m,
  rt,
  ct,
  it,
  at,
  ot,
}) {
  return {
    id: `bst-deletion`,
    title: `BST Deletion`,
    createScene: (e) => S(e, { labels: nt, spread: tt }),
    cards: [s, p(st), m(`Removing a node`)],
    steps: [
      {
        label: `Three cases`,
        kind: `Problem`,
        body: [
          `Taking a value out of a binary search tree is harder than putting one in, because the hole has to be filled without breaking the order.`,
          `What to do depends on how many children the node has: none, one or two.`,
        ],
        state: { tree: rt },
        facts: ct(8, `–`),
      },
      {
        label: `No children`,
        kind: `Case one`,
        body: [
          `20 is a leaf. Nothing hangs below it, so nothing can be disturbed: unhook it from its parent and it is gone.`,
        ],
        state: { tree: it, say: { at: `n30`, text: `20 unhooked` } },
        facts: ct(7, `a leaf`),
        lines: [2, 3],
      },
      {
        label: `One child`,
        kind: `Case two`,
        body: [
          `60 has a single child, 65. Everything under 60 already belongs on that side of 70, so the child can simply move up into its place.`,
        ],
        state: {
          tree: at,
          lit: [`n65`],
          say: { at: `n65`, text: `takes 60’s place` },
        },
        facts: ct(6, `one child`),
        lines: [4, 5],
      },
      {
        label: `Two children: find a stand-in`,
        kind: `Case three`,
        body: [
          `Now delete 50, the root. It has two subtrees and only one place for them to hang.`,
          `So the node is kept and its <em>value</em> replaced, with the next value up in order: go right once, then left as far as possible. That is 65. It is bigger than everything on the left and smaller than everything else on the right.`,
        ],
        state: {
          tree: at,
          lit: [`n50`],
          walk: [`n70`, `n65`],
          notes: [`right once`, `then left to the end`],
          found: [`n65`],
        },
        facts: ct(6, `two children`),
        lines: [7],
      },
      {
        label: `Swap it in`,
        kind: `Case three`,
        body: [
          `65 takes the root’s place. The stand-in was itself easy to remove: being the leftmost of its subtree, it had no left child, so it was one of the first two cases.`,
        ],
        state: { tree: ot, found: [`n65`] },
        facts: ct(5, `two children`),
        lines: [8, 9],
      },
      {
        label: `Still in order`,
        kind: `Result`,
        body: [
          `Walk what is left in order: 30, 40, 65, 70, 80. Still sorted, so it is still a search tree.`,
          `Each case walked at most one path down the tree.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(height), like search and insert.`,
        },
        state: { tree: ot, tour: `in` },
        facts: ct(5, `–`, `Three removed, order intact.`),
      },
    ],
  };
}

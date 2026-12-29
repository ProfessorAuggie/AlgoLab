// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonTreeTraversals({ S, Re, s, p, ze, m, Le, Ve }) {
  return {
    id: `tree-traversals`,
    title: `Tree Traversals`,
    createScene: (e) => S(e, { labels: Re, spread: [192.5, 96.25] }),
    cards: [s, p(ze), m(`Orders of visiting`)],
    steps: [
      {
        label: `Visit every node`,
        kind: `Problem`,
        body: [
          `A list has one obvious order to read it in. A tree does not: at every node there are two ways to go.`,
          `A <strong>traversal</strong> is a rule for visiting every node exactly once. There are four standard ones, and they differ only in <em>when</em> each node gets its turn.`,
        ],
        state: { tree: Le },
        facts: Ve(-1, `Seven nodes, many possible orders.`),
      },
      {
        label: `Pre-order`,
        kind: `Depth first`,
        body: [
          `Walk the tree depth first: down the left as far as possible, back up, then down the right.`,
          `<strong>Pre-order</strong> counts a node the moment the walk first reaches it, before either subtree. Parents always come before their children.`,
        ],
        note: {
          title: `Good for`,
          text: `Copying a tree, or writing it out: you meet each parent before you need to attach its children.`,
        },
        state: { tree: Le, tour: `pre` },
        facts: Ve(0),
        lines: [3, 4, 6],
      },
      {
        label: `In-order`,
        kind: `Depth first`,
        body: [
          `The walk is exactly the same. Watch the cursor: it takes the same path round the tree.`,
          `<strong>In-order</strong> counts a node on the way back up from its left subtree, before going down the right: left, node, right.`,
        ],
        note: {
          title: `Good for`,
          text: `A binary search tree: in-order visits its values from smallest to largest.`,
        },
        state: { tree: Le, tour: `in` },
        facts: Ve(1),
        lines: [4, 5, 6],
      },
      {
        label: `Post-order`,
        kind: `Depth first`,
        body: [
          `Same walk a third time. <strong>Post-order</strong> counts a node only when the walk is leaving it for good, after both subtrees are done.`,
          `Children always come before their parent, and the root comes last.`,
        ],
        note: {
          title: `Good for`,
          text: `Deleting a tree, or adding up sizes: a node is handled once everything under it is finished.`,
        },
        state: { tree: Le, tour: `post` },
        facts: Ve(2),
        lines: [4, 6, 7],
      },
      {
        label: `Level-order`,
        kind: `Breadth first`,
        body: [
          `The fourth order does not follow the branches at all. It reads the tree like a page: top level first, each level left to right.`,
          `It needs a <strong>queue</strong> to remember whose children are next, where the depth-first walks use the call stack.`,
        ],
        note: {
          title: `Good for`,
          text: `Finding the nearest thing to the root: it reaches closer nodes before farther ones.`,
        },
        state: { tree: Le, tour: `level` },
        facts: Ve(3),
        lines: [9, 10, 11, 12, 13],
      },
    ],
  };
}

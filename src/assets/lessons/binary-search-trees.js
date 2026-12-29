// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonBinarySearchTrees({
  S,
  Ye,
  Je,
  s,
  p,
  Qe,
  m,
  Xe,
  $e,
  Ze,
}) {
  return {
    id: `binary-search-trees`,
    title: `Binary Search Trees`,
    createScene: (e) => S(e, { labels: Ye, spread: Je }),
    cards: [s, p(Qe), m(`Work done`)],
    steps: [
      {
        label: `Smaller left, bigger right`,
        kind: `Concept`,
        body: [
          `A <strong>binary search tree</strong> is a binary tree with one rule. At every node, everything in its left subtree is smaller and everything in its right subtree is bigger.`,
          `Check it: left of 50 are 20, 30, 40. Right of it are 60, 70, 80. The same holds at 30 and at 70.`,
        ],
        note: {
          title: `Notice`,
          text: `The rule covers whole subtrees, not just the two children.`,
        },
        state: { tree: Xe },
        facts: $e(`–`, 7),
      },
      {
        label: `Search`,
        kind: `Operation`,
        body: [
          `To find 60, start at the root and compare. 60 is bigger than 50, so it can only be on the right: the entire left half is ruled out at once.`,
          `60 is smaller than 70, so go left. There it is. Three nodes looked at, out of seven.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `One comparison per level: O(height). In a well-shaped tree that is O(log n).`,
        },
        state: {
          tree: Xe,
          walk: [`n50`, `n70`, `n60`],
          notes: [`60 > 50: go right`, `60 < 70: go left`, `found 60`],
          found: [`n60`],
        },
        facts: $e(
          3,
          7,
          `It is binary search, with the halving built into the shape.`,
        ),
        lines: [3, 4, 5],
      },
      {
        label: `A miss`,
        kind: `Operation`,
        body: [
          `Look for 45. Left at 50, right at 30, right at 40, and there is no node there.`,
          `That empty place is the only one 45 could have been in, so it is not in the tree. No need to look anywhere else.`,
        ],
        state: {
          tree: Xe,
          walk: [`n50`, `n30`, `n40`],
          notes: [
            `45 < 50: go left`,
            `45 > 30: go right`,
            `45 > 40: go right`,
            `nothing here`,
          ],
          ghost: `LRR`,
        },
        facts: $e(3, 7),
        lines: [2, 4, 5],
      },
      {
        label: `Insert`,
        kind: `Operation`,
        body: [
          `Inserting is searching, then filling the gap. The search for 45 ended at an empty place below 40: that is exactly where 45 belongs.`,
          `A new node always goes in as a leaf. Nothing else has to move.`,
        ],
        state: {
          tree: Ze,
          walk: [`n50`, `n30`, `n40`],
          notes: [`45 < 50`, `45 > 30`, `45 > 40`],
          say: null,
          lit: [`n45`],
        },
        facts: $e(3, 8),
        lines: [8, 9, 10],
      },
      {
        label: `In order means sorted`,
        kind: `Property`,
        body: [
          `Walk the tree in-order: left subtree, node, right subtree. Because smaller is always left, the values come out from smallest to largest.`,
          `So a binary search tree is a sorted collection that is also quick to search and to add to.`,
        ],
        state: { tree: Ze, tour: `in` },
        facts: $e(`–`, 8, `20 30 40 45 50 60 70 80`),
      },
      {
        label: `It depends on the shape`,
        kind: `Watch out`,
        body: [
          `Now build a tree by inserting 10, 20, 30, 40 in that order. Each is bigger than everything before it, so each goes to the right of the last.`,
          `It obeys the rule, and it is useless: a linked list with extra pointers. Searching it is O(n).`,
        ],
        note: {
          title: `Next`,
          text: `Keeping a tree short however the values arrive is what balanced trees are for.`,
        },
        state: {
          tree: { k10: ``, k20: `R`, k30: `RR`, k40: `RRR` },
          levels: !0,
        },
        facts: $e(4, 4, `Finding 40 looks at every node.`),
      },
    ],
  };
}

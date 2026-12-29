// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonDivideAndConquer({
  Sn,
  wn,
  kn,
  An,
  q,
  J,
  jn,
  Y,
  Tn,
  Nn,
  Dn,
  Mn,
  On,
  En,
}) {
  return {
    id: `divide-and-conquer`,
    title: `Divide & Conquer`,
    createScene: (e) => Sn(e, { labels: wn, spread: kn, room: An }),
    cards: [q, J(jn), Y(`The shape of the work`)],
    steps: [
      {
        label: `Too big to do at once`,
        kind: `Concept`,
        body: [
          `Some problems are hard at full size and easy when they are tiny. Sorting eight cards takes thought. Sorting one card takes none.`,
          `<strong>Divide and conquer</strong> is a recipe for getting from the first to the second: split the problem, solve the pieces, and join their answers.`,
        ],
        state: { tree: Tn(1), say: { at: `p0`, text: `a problem of size 8` } },
        facts: Nn(1, 8, 1),
      },
      {
        label: `Divide`,
        kind: `Step`,
        body: [
          `Cut the problem into smaller problems of the same kind. Most often that means in half: two problems of size 4.`,
          `Nothing has been solved yet. But each half can now be handled by the very same method, which is where recursion comes in.`,
        ],
        state: { tree: Tn(3), lit: [`p1`, `p2`] },
        facts: Nn(2, 4, 2),
        lines: [4],
      },
      {
        label: `Until it is trivial`,
        kind: `Step`,
        body: [
          `Each half is halved again, and again, until the pieces cannot get smaller. A piece of size 1 needs no work: that is the <strong>base case</strong>.`,
          `Halving 8 reaches 1 in three cuts. Halving n takes log n.`,
        ],
        state: { tree: Tn(15), spread: An, found: Dn },
        facts: Nn(8, 1, 4),
        lines: [2, 3, 4, 5],
      },
      {
        label: `Combine on the way back`,
        kind: `Step`,
        body: [
          `Now the answers travel upward. Two solved pieces are joined into the answer for the piece above them, and so on to the top.`,
          `The numbers show the order pieces are finished in. Both halves are always done before the whole they belong to.`,
        ],
        state: { tree: Tn(15), spread: An, tour: `post` },
        facts: Nn(8, 1, 4, `In merge sort, this joining is the merge.`),
        lines: [5, 6],
      },
      {
        label: `Add it up level by level`,
        kind: `Cost`,
        body: [
          `How much work is that? Look across each level. However the 8 is cut up, the sizes on one level still add up to 8.`,
          `If joining takes time in proportion to the size of the piece, as merging does, every level costs n. There are log n + 1 levels, so the total is about n log n.`,
        ],
        state: { tree: Tn(15), spread: An, levels: !0 },
        facts: {
          rows: Mn(
            [`Depth 0`, `1 × 8 = 8`],
            [`Depth 1`, `2 × 4 = 8`],
            [`Depth 2`, `4 × 2 = 8`],
            [`Depth 3`, `8 × 1 = 8`],
            [`Total`, `4 levels × 8 = 32`, !0],
          ),
        },
      },
      {
        label: `Or follow only one branch`,
        kind: `Variation`,
        body: [
          `Some methods split the problem and then need only <em>one</em> of the pieces. Binary search looks at the middle and throws the other half away.`,
          `Then the work is one piece per level: log n in all. Counting pieces per level and work per piece is how every cost of this kind is found.`,
        ],
        state: {
          tree: Tn(15),
          spread: An,
          lit: On,
          dim: En.filter((e) => !On.includes(e)),
        },
        facts: {
          rows: Mn(
            [`Merge sort`, `both halves, n to join: n log n`],
            [`Binary search`, `one half, 1 to choose: log n`, !0],
            [`Quickselect`, `one part, n to split: about n`],
          ),
        },
      },
      {
        label: `When it fits`,
        kind: `Result`,
        body: [
          `It works when the pieces are <strong>independent</strong>: solving one tells you nothing about another. Merge sort, quick sort, binary search and quickselect are all this recipe.`,
          `When the same small piece keeps turning up inside different big ones, solving it afresh each time is wasteful. That is the sign to switch to dynamic programming.`,
        ],
        note: {
          title: `The four strategies`,
          text: `Divide and conquer, greedy, backtracking and dynamic programming. Most algorithms in this course are one of them.`,
        },
        state: { tree: Tn(15), spread: An },
        facts: {
          rows: Mn(
            [`Merge sort`, `both halves, n to join: n log n`],
            [`Binary search`, `one half, 1 to choose: log n`],
            [`Quickselect`, `one part, n to split: about n`],
          ),
        },
      },
    ],
  };
}

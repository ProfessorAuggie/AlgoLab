// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonSubsets({
  S,
  Na,
  Ia,
  La,
  s,
  p,
  Ra,
  m,
  Pa,
  za,
  Fa,
}) {
  return {
    id: `subsets`,
    title: `Subsets`,
    createScene: (e) => S(e, { labels: Na, spread: Ia, room: La }),
    cards: [s, p(Ra), m(`Choices made`)],
    steps: [
      {
        label: `Every possible choice`,
        kind: `Problem`,
        body: [
          `List every subset of A, B, C: every way of choosing some, all or none of them. Many problems come down to this: try every combination, and keep the ones that work.`,
          `<strong>Backtracking</strong> is the organised way to do it. Start with nothing chosen.`,
        ],
        state: { tree: Pa(1), say: { at: `s0`, text: `nothing chosen yet` } },
        facts: za(0, 0),
      },
      {
        label: `One decision at a time`,
        kind: `Choose`,
        body: [
          `Take the first item and make one decision about it: is A in, or out? Each answer leads somewhere different.`,
          `Going left means taking it. Going right means leaving it.`,
        ],
        state: { tree: Pa(3), lit: [`s1`, `s2`] },
        facts: za(1, 0),
        lines: [5, 6, 8],
      },
      {
        label: `A tree of choices`,
        kind: `Choose`,
        body: [
          `From each of those, decide about B in the same way. Then C. Every decision doubles the number of ways things could have gone.`,
        ],
        state: { tree: Pa(7) },
        facts: za(2, 0),
      },
      {
        label: `The leaves are the answers`,
        kind: `Result`,
        body: [
          `After three decisions there is nothing left to decide. Each leaf is one complete set of choices: one subset. There are eight, from ABC to the empty set.`,
          `No subset is missed and none appears twice, because every leaf is reached by a different run of decisions.`,
        ],
        state: { tree: Pa(15), spread: La, found: Fa },
        facts: za(3, 8),
        lines: [2, 3],
      },
      {
        label: `Walking it: go back and try again`,
        kind: `Backtrack`,
        body: [
          `The tree is never built in memory. A recursive function walks it depth first: go down taking items until a leaf, record it, then step <strong>back</strong> one decision, undo it, and take the other branch.`,
          `That step back is the backtrack. Only the current path is ever held.`,
        ],
        note: {
          title: `Cost`,
          icon: `alert`,
          text: `n items have 2ⁿ subsets. Backtracking pays off when whole branches can be ruled out early, as in the next lesson.`,
        },
        state: { tree: Pa(15), spread: La, tour: `pre` },
        facts: za(3, 8, `Numbered in the order they are reached.`),
        lines: [5, 6, 7, 8],
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonPermutations({
  y,
  Va,
  s,
  p,
  Ga,
  m,
  Ha,
  Ua,
  Ka,
  Wa,
}) {
  return {
    id: `permutations`,
    title: `Permutations`,
    createScene: (e) =>
      y(e, {
        values: Va,
        cells: 3,
        face: (e) => [`1st`, `2nd`, `3rd`][e],
        behind: { cells: 3, face: (e) => `ABC`[e] },
      }),
    cards: [s, p(Ga), m(`Arrangements`)],
    steps: [
      {
        label: `Every possible order`,
        kind: `Problem`,
        body: [
          `Three letters wait in the row behind. In how many different orders can they be laid out in front? Each order is a <strong>permutation</strong>.`,
          `There are 3 choices for the first place, 2 left for the second, 1 for the third: 3 × 2 × 1 = 6. The job is to produce all six without missing or repeating one.`,
        ],
        state: { key: `p1`, row: [Ha, Ha, Ha], piles: Ua(`a`, `b`, `c`) },
        facts: Ka([]),
      },
      {
        label: `Choose, then choose again`,
        kind: `Step`,
        body: [
          `Fill the places from the left, always taking the first unused letter. A goes first. Of what is left, B goes second. Only C remains for the third.`,
          `Nothing is unused, so this is a complete arrangement: A B C.`,
        ],
        state: {
          key: `p2`,
          after: `p1`,
          row: [`a`, `b`, `c`],
          piles: Ua(),
          script: Wa(`a`, `b`, `c`),
          found: [`a`, `b`, `c`],
          say: { over: 1, text: `A B C` },
        },
        facts: Ka([`ABC`]),
        lines: [5, 6, 7],
      },
      {
        label: `Undo the last choices`,
        kind: `Backtrack`,
        body: [
          `To get a different arrangement, take the last choice back. C comes off, but it was the only option for the third place. So B comes off too.`,
          `A stays where it is. The second place still has one option that has not been tried: C.`,
        ],
        state: {
          key: `p3`,
          after: `p2`,
          row: [`a`, Ha, Ha],
          piles: Ua(`b`, `c`),
          script: Wa(`c`, `b`),
          lit: [`a`],
          say: { over: 1, text: `B is done here: try C` },
        },
        facts: Ka([`ABC`]),
        lines: [8],
      },
      {
        label: `Try the next option`,
        kind: `Step`,
        body: [
          `C goes second this time, and B is all that is left for the third. A C B.`,
          `That is everything that starts with A.`,
        ],
        state: {
          key: `p4`,
          after: `p3`,
          row: [`a`, `c`, `b`],
          piles: Ua(),
          script: Wa(`c`, `b`),
          found: [`a`, `c`, `b`],
          say: { over: 1, text: `A C B` },
        },
        facts: Ka([`ABC`, `ACB`]),
        lines: [5, 6, 7],
      },
      {
        label: `Back all the way`,
        kind: `Backtrack`,
        body: [
          `Both options for the second place have been used, so the search backs up past it. Even A comes off.`,
          `The first place has two options it has not tried yet.`,
        ],
        state: {
          key: `p5`,
          after: `p4`,
          row: [Ha, Ha, Ha],
          piles: Ua(`a`, `b`, `c`),
          script: Wa(`b`, `c`, `a`),
          say: { over: 0, text: `A is done here: try B` },
        },
        facts: Ka([`ABC`, `ACB`]),
        lines: [8],
      },
      {
        label: `A new first letter`,
        kind: `Step`,
        body: [
          `B goes first. The rest goes exactly as before, on the letters that are left: A then C gives B A C, and backing up one gives B C A.`,
        ],
        state: {
          key: `p6`,
          after: `p5`,
          row: [`b`, `a`, `c`],
          piles: Ua(),
          script: Wa(`b`, `a`, `c`),
          found: [`b`, `a`, `c`],
          say: { over: 1, text: `B A C` },
        },
        facts: Ka([`ABC`, `ACB`, `BAC`], `B C A comes next.`),
        lines: [5, 6, 7],
      },
      {
        label: `Choose, explore, un-choose`,
        kind: `Result`,
        body: [
          `With C first come C A B and C B A, and the search is over: six arrangements, each found once.`,
          `This is the whole shape of backtracking. Make a choice, follow it as far as it goes, then put things back exactly as they were and make the next choice.`,
        ],
        note: {
          title: `Cost`,
          icon: `alert`,
          text: `n! arrangements. 10 items make 3.6 million; 15 make over a trillion.`,
        },
        state: {
          key: `p7`,
          row: [`c`, `b`, `a`],
          piles: Ua(),
          found: [`c`, `b`, `a`],
        },
        facts: Ka([`ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`]),
      },
    ],
  };
}

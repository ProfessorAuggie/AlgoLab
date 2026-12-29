// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonPrefixSums({ Ir, Lr, q, J, Rr, Y, zr }) {
  return {
    id: `prefix-sums`,
    title: `Prefix Sums`,
    createScene: (e) => Ir(e, Lr),
    cards: [q, J(Rr), Y(`Check it`)],
    steps: [
      {
        label: `Adding up a stretch`,
        kind: `Problem`,
        body: [
          `What do cells 1 to 4 add up to? Add them one at a time: 1 + 4 + 1 + 5 = 11.`,
          `That is fine once. But asked about a hundred different stretches, you would add the same numbers again and again.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n) for every question: the longer the stretch, the more to add.`,
        },
        state: { query: [1, 4], slow: !0, say: `1 + 4 + 1 + 5 = 11` },
        facts: zr(`1 + 4 + 1 + 5 = 11`, `–`),
      },
      {
        label: `Keep a running total`,
        kind: `Build`,
        body: [
          `Do the adding once, up front. Walk along the row keeping a <strong>running total</strong>, and write it down behind each value.`,
          `Each total is the one before it plus the value in front of it: 3, then 3 + 1 = 4, then 4 + 4 = 8, and so on.`,
        ],
        note: {
          title: `Read it as`,
          text: `“Everything from the start up to here.”`,
        },
        state: { totals: 6 },
        facts: zr(`–`, `–`, `Six additions, done once.`),
        lines: [1, 2, 3, 4],
      },
      {
        label: `One subtraction`,
        kind: `Query`,
        body: [
          `Now ask again: cells 1 to 4. Everything up to cell 4 is 14. Everything <em>before</em> cell 1 is 3.`,
          `Take one from the other and what is left is exactly the stretch: 14 − 3 = 11.`,
        ],
        note: {
          title: `Notice`,
          text: `The values themselves were not touched. Two totals did it.`,
        },
        state: { totals: 6, query: [1, 4], say: `14 − 3 = 11` },
        facts: zr(`1 + 4 + 1 + 5 = 11`, `14 − 3 = 11`),
        lines: [6, 8],
      },
      {
        label: `Any stretch`,
        kind: `Query`,
        body: [
          `Cells 3 to 5: the total up to cell 5 is 23, and before cell 3 it is 8.`,
          `23 − 8 = 15, however long the stretch is.`,
        ],
        note: { title: `Cost`, icon: `bolt`, text: `O(1) for every question.` },
        state: { totals: 6, query: [3, 5], say: `23 − 8 = 15` },
        facts: zr(`1 + 5 + 9 = 15`, `23 − 8 = 15`),
        lines: [6, 8],
      },
      {
        label: `From the start`,
        kind: `Query`,
        body: [
          `Cells 0 to 3 start at the very beginning, so there is nothing before them to take away.`,
          `The answer is just the total up to cell 3: 9.`,
        ],
        note: {
          title: `Watch out`,
          icon: `alert`,
          text: `Without this case you would look for a total before the first one.`,
        },
        state: { totals: 6, query: [0, 3], say: `total[3] = 9` },
        facts: zr(`3 + 1 + 4 + 1 = 9`, `9`),
        lines: [6, 7],
      },
      {
        label: `What you trade`,
        kind: `Recap`,
        body: [
          `One pass to build the totals, then every question is a single subtraction.`,
          `It costs a second row of memory. And if a value changes, every total after it is wrong and has to be rebuilt.`,
        ],
        note: {
          title: `Rule of thumb`,
          text: `Many questions about data that stays put: prefix sums. Data that keeps changing: something else.`,
        },
        state: { totals: 6, recap: !0 },
        facts: zr(`–`, `–`, `Build: O(n), once. Ask: O(1), every time.`),
      },
    ],
  };
}

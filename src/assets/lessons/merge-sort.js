// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMergeSort({
  y,
  Oi,
  s,
  p,
  Mi,
  m,
  ki,
  Di,
  Ni,
  ji,
  Ai,
}) {
  return {
    id: `merge-sort`,
    title: `Merge Sort`,
    createScene: (e) => y(e, { values: Oi, cells: 8, behind: { cells: 8 } }),
    cards: [s, p(Mi), m(`The work`)],
    steps: [
      {
        label: `Divide and conquer`,
        kind: `Idea`,
        body: [
          `The simple sorts take about n² steps. <strong>Merge sort</strong> does much better, with an idea borrowed from recursion: a big sorting problem is two smaller sorting problems.`,
          `Sort the left half. Sort the right half. Then combine two sorted halves into one, which turns out to be easy.`,
        ],
        state: { key: `m1`, row: ki(...Di) },
        facts: Ni(0),
      },
      {
        label: `Split in half`,
        kind: `Divide`,
        body: [
          `Cut the row down the middle. Nothing is compared and nothing moves: the split is just two index ranges.`,
          `Each half is a smaller copy of the original problem.`,
        ],
        state: { key: `m2`, row: ki(...Di), bands: ji },
        facts: Ni(0),
        lines: [3, 4],
      },
      {
        label: `Sort each half the same way`,
        kind: `Recurse`,
        body: [
          `Each half is sorted by merge sort itself: split again, and again, until the pieces are one item long. A single item is already sorted. That is the base case.`,
          `Trust the recursion for now. What comes back is two sorted halves: 2 3 5 8 and 1 4 6 7.`,
        ],
        state: { key: `m3`, row: ki(2, 3, 5, 8, 1, 4, 6, 7), bands: ji },
        facts: Ni(0, `Each half is in order. The whole row is not.`),
        lines: [2, 3, 4],
      },
      {
        label: `Merge: compare the fronts`,
        kind: `Merge`,
        body: [
          `Now the real work. The smallest item overall must be at the front of one half or the other, so compare just those two: 1 beats 2. Move it to the output.`,
          `Again: 2 against 4. Each move takes one comparison.`,
        ],
        state: {
          key: `m4`,
          after: `m3`,
          row: ki(0, 3, 5, 8, 0, 4, 6, 7),
          piles: Ai(2),
          script: [
            { look: [`v2`, `v1`], note: `1 < 2` },
            { hop: `v1` },
            { look: [`v2`, `v4`], note: `2 < 4` },
            { hop: `v2` },
          ],
          bands: ji,
        },
        facts: Ni(2),
        lines: [8, 9],
      },
      {
        label: `Keep taking the smaller`,
        kind: `Merge`,
        body: [
          `3, then 4, then 5, 6 and 7. Every time, only the two front items are looked at, because each half is already in order.`,
          `The second half has run out.`,
        ],
        state: {
          key: `m5`,
          after: `m4`,
          row: ki(0, 0, 0, 8, 0, 0, 0, 0),
          piles: Ai(7),
          script: [
            { hop: `v3` },
            { hop: `v4` },
            { hop: `v5` },
            { hop: `v6` },
            { hop: `v7` },
          ],
          bands: ji,
        },
        facts: Ni(7),
        lines: [8, 9],
      },
      {
        label: `n log n`,
        kind: `Result`,
        body: [
          `With one half empty, whatever is left in the other goes straight across. Eight items merged with eight moves.`,
          `Every level of splitting needs one such pass over all n items, and halving 8 down to 1 takes 3 levels: log₂ n of them. So the whole sort is n × log n, on any input.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n log n) always. The price is the second row: O(n) extra space.`,
        },
        state: {
          key: `m6`,
          after: `m5`,
          row: ki(0, 0, 0, 0, 0, 0, 0, 0),
          piles: Ai(8),
          script: [{ hop: `v8` }],
          found: Di.map((e) => `v${e}`),
        },
        facts: Ni(8, `For a million items: 20 levels, not a million passes.`),
        lines: [10],
      },
    ],
  };
}

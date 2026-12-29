// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonEditDistance({ w, s, p, $o, m, Xo, es, Zo, Qo }) {
  return {
    id: `edit-distance`,
    title: `Edit Distance`,
    createScene: (e) =>
      w(e, {
        rows: 4,
        cols: 4,
        across: [`–`, `E`, `A`, `T`],
        down: [`–`, `S`, `SE`, `SEA`],
      }),
    cards: [s, p($o), m(`Two words`)],
    steps: [
      {
        label: `How far apart are two words?`,
        kind: `Problem`,
        body: [
          `Turn SEA into EAT using three kinds of change: delete a letter, insert a letter, or replace one with another. The fewest changes needed is the <strong>edit distance</strong>.`,
          `The table has a cell for every pair of beginnings. The edges are easy: turning nothing into EAT takes three inserts, and turning SEA into nothing takes three deletes.`,
        ],
        note: {
          title: `Where you meet it`,
          text: `Spell checkers, “did you mean…”, comparing files, matching DNA.`,
        },
        state: { values: Xo(0) },
        facts: es(1, `–`),
        lines: [2],
      },
      {
        label: `When the letters differ`,
        kind: `Rule one`,
        body: [
          `S into E. The letters differ, so one change is needed, on top of the cheapest of three smaller problems: the cell above (delete), the cell to the left (insert), or the cell diagonally back (replace).`,
          `The cheapest of those is 0, so the answer is 1: replace S with E.`,
        ],
        state: {
          values: Xo(1),
          lit: [`0,0`, `0,1`, `1,0`],
          found: [`1,1`],
          say: { at: `1,1`, text: `1 + min(0, 1, 1) = 1` },
        },
        facts: es(2, `–`),
        lines: [6, 7, 8, 9, 10],
      },
      {
        label: `When they match`,
        kind: `Rule two`,
        body: [
          `SE into E. The last letters are the same, so that letter costs nothing. The answer is whatever it took before it: the cell diagonally back, 1.`,
          `That 1 was “delete the S”, and it still is.`,
        ],
        state: {
          values: Xo(2),
          lit: [`1,0`],
          found: [`2,1`],
          say: { at: `2,1`, text: `E = E: still 1` },
        },
        facts: es(3, `–`),
        lines: [4, 5],
      },
      {
        label: `The whole table`,
        kind: `Fill`,
        body: [
          `The last cell covers both whole words. A and T differ, so it is 1 plus the smallest of its three neighbours, which is the 1 to its left.`,
          `SEA becomes EAT in two changes.`,
        ],
        state: {
          values: Xo(3),
          lit: [`2,2`, `2,3`, `3,2`],
          found: [`3,3`],
          say: { at: `3,3`, text: `1 + min(2, 3, 1) = 2` },
        },
        facts: es(4, 2),
        lines: [11],
      },
      {
        label: `Which two changes`,
        kind: `Trace back`,
        body: [
          `Walk back from the corner, each time to the cell the answer came from. A step left is an insert, a step up a delete, a diagonal step a match or a replace.`,
          `Left: insert T. Then two matches, A and E. Then up: delete S. Two changes, and the table has said which.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n × m) for words of length n and m.`,
        },
        state: {
          values: Xo(3),
          found: Zo,
          dim: Qo,
          say: { at: `2,1`, text: `delete S, insert T` },
        },
        facts: es(4, 2, `SEA → EA → EAT`),
      },
    ],
  };
}

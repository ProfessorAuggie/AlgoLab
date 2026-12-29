// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonNQueens({ w, Ja, s, p, Za, m, Xa, Qa }) {
  return {
    id: `n-queens`,
    title: `N-Queens`,
    createScene: (e) =>
      w(e, {
        rows: Ja,
        cols: Ja,
        across: [`a`, `b`, `c`, `d`],
        down: [`row 1`, `row 2`, `row 3`, `row 4`],
      }),
    cards: [s, p(Za), m(`The search`)],
    steps: [
      {
        label: `Four queens, no attacks`,
        kind: `Problem`,
        body: [
          `Put four queens on a 4 × 4 board so that no two share a row, a column or a diagonal.`,
          `There are 1,820 ways to put four queens on sixteen squares. Backtracking finds a good one by trying almost none of them: one queen per row, and give up on a board the moment it cannot be finished.`,
        ],
        state: Xa(),
        facts: Qa(0, 0),
      },
      {
        label: `Place one, cross out what it attacks`,
        kind: `Place`,
        body: [
          `Put the first queen in the first square of row 1. Cross out every square below that it attacks: its column and its diagonal.`,
          `Those squares are ruled out for good, as long as this queen stays.`,
        ],
        state: Xa(0),
        facts: Qa(1, 0),
        lines: [3, 4, 5],
      },
      {
        label: `The next row`,
        kind: `Place`,
        body: [
          `Row 2 has two safe squares left. Take the first, c, and cross out what the new queen attacks.`,
        ],
        state: Xa(0, 2),
        facts: Qa(2, 0),
        lines: [6],
      },
      {
        label: `A dead end`,
        kind: `Dead end`,
        body: [
          `Row 3 has no safe square at all. This board can never be finished, whatever is done in row 4.`,
          `So nothing more is tried on it. Everything that would have followed is skipped at a stroke: that is the power of backtracking.`,
        ],
        state: { ...Xa(0, 2), say: { at: `2,1`, text: `nowhere is safe` } },
        facts: Qa(2, 0),
        lines: [4],
      },
      {
        label: `Step back and try the next`,
        kind: `Backtrack`,
        body: [
          `Take the last queen off and try the next square in its row, d. Now row 3 has a safe square, b. But then row 4 has none.`,
          `Both squares in row 2 have failed. The fault lies further back: with the very first queen.`,
        ],
        state: { ...Xa(0, 3, 1), say: { at: `3,2`, text: `nowhere is safe` } },
        facts: Qa(3, 1),
        lines: [7],
      },
      {
        label: `A solution`,
        kind: `Result`,
        body: [
          `Move the first queen to b and go again: d in row 2, a in row 3, c in row 4. Four queens, none attacking another.`,
          `It took a handful of placements, because every dead end was dropped as soon as it showed itself.`,
        ],
        note: {
          title: `The pattern`,
          text: `Choose, check, go deeper; when stuck, undo the last choice and try the next. Sudoku, mazes and timetables are solved the same way.`,
        },
        state: Xa(1, 3, 0, 2),
        facts: Qa(4, 3, `b, d, a, c.`),
        lines: [2],
      },
    ],
  };
}

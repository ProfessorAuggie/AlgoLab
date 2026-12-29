// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonPatternMatching({
  Kr,
  _i,
  q,
  J,
  Si,
  Y,
  yi,
  vi,
  Ci,
  xi,
  bi,
}) {
  return {
    id: `pattern-matching`,
    title: `Pattern Matching`,
    createScene: (e) => Kr(e, { values: _i, cells: 6, behind: { cells: 6 } }),
    cards: [q, J(Si), Y(`The search`)],
    steps: [
      {
        label: `Find one string in another`,
        kind: `Problem`,
        body: [
          `A string is an array of characters. The commonest thing to ask of one is whether it contains another: is ABAC somewhere in ABABAC?`,
          `The text is the row behind. The pattern starts lined up with its beginning.`,
        ],
        state: { key: `p1`, row: yi(0), piles: vi },
        facts: Ci(0, 0),
      },
      {
        label: `Letter by letter`,
        kind: `Compare`,
        body: [
          `Compare the pattern with the text beneath it, left to right. A and A, B and B, A and A: three matches.`,
        ],
        state: {
          key: `p2`,
          after: `p1`,
          row: yi(0),
          piles: vi,
          script: [xi(0, 0, `A = A`), xi(1, 1, `B = B`), xi(2, 2, `A = A`)],
          lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`],
        },
        facts: Ci(0, 3),
        lines: [3],
      },
      {
        label: `A mismatch`,
        kind: `Compare`,
        body: [
          `The fourth letter fails: the pattern wants C, and the text has B. The pattern is not here.`,
        ],
        state: {
          key: `p3`,
          after: `p2`,
          row: yi(0),
          piles: vi,
          script: [xi(3, 3, `C ≠ B`)],
          lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`],
          dim: [`p3`, `t3`],
          say: { over: 3, text: `C ≠ B` },
        },
        facts: Ci(0, 4),
        lines: [3],
      },
      {
        label: `Slide along and start again`,
        kind: `Shift`,
        body: [
          `The simple method moves the pattern one place to the right and begins again from its first letter. This time it fails at once: A against B.`,
        ],
        state: {
          key: `p4`,
          after: `p3`,
          row: yi(1),
          piles: vi,
          script: [...bi, xi(0, 1, `A ≠ B`)],
          dim: [`p0`, `t1`],
          say: { over: 1, text: `A ≠ B` },
        },
        facts: Ci(1, 5),
        lines: [2, 3],
      },
      {
        label: `A match`,
        kind: `Result`,
        body: [
          `One more place along, and all four letters agree. The pattern is in the text, starting at index 2.`,
        ],
        state: {
          key: `p5`,
          after: `p4`,
          row: yi(2),
          piles: vi,
          script: [
            ...bi,
            xi(0, 2, `A = A`),
            xi(1, 3, `B = B`),
            xi(2, 4, `A = A`),
            xi(3, 5, `C = C`),
          ],
          found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`],
          say: { over: 3, text: `found at 2` },
        },
        facts: Ci(2, 9),
        lines: [4],
      },
      {
        label: `Do not look twice`,
        kind: `Faster`,
        body: [
          `Nine comparisons, and some were wasted. When the first try failed, three letters had already matched, so the text there was known to be A B A. Starting at the next place could never have worked.`,
          `Smarter methods use what has already matched to jump straight to the next place that could. The best known, KMP, never moves backwards in the text.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `Slide-and-retry is O(n × m) at worst. KMP is O(n + m).`,
        },
        state: {
          key: `p6`,
          row: yi(2),
          piles: vi,
          found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`],
          bands: [[2, 5]],
          say: { over: 2, text: `a jump of 2 would do` },
        },
        facts: Ci(2, 9, `With the jump: 8 comparisons.`),
      },
    ],
  };
}

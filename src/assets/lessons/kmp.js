// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonKmp({
  Kr,
  Di,
  Ti,
  q,
  J,
  Mi,
  Y,
  ki,
  Oi,
  Ni,
  ji,
  Ai,
}) {
  return {
    id: `kmp`,
    title: `KMP Search`,
    createScene: (e) =>
      Kr(e, { values: Di, cells: Ti.length, behind: { cells: Ti.length } }),
    cards: [q, J(Mi), Y(`The search`)],
    steps: [
      {
        label: `Never look twice`,
        kind: `Problem`,
        body: [
          `The simple search found A B A C in this text with nine comparisons. Each time it failed it moved along one place and started the pattern again from its first letter, re-reading text it had already seen.`,
          `The <strong>Knuth–Morris–Pratt</strong> search, KMP, reads each letter of the text once and never goes back.`,
        ],
        state: { key: `k1`, row: ki(0), piles: Oi },
        facts: Ni(0, 0),
      },
      {
        label: `Three match, then a miss`,
        kind: `Step`,
        body: [
          `It begins the same way. A, B, A all match. The fourth letter does not: the pattern wants C and the text has B.`,
          `The simple search would now throw those three matches away.`,
        ],
        state: {
          key: `k2`,
          after: `k1`,
          row: ki(0),
          piles: Oi,
          script: [
            ji(0, 0, `A = A`),
            ji(1, 1, `B = B`),
            ji(2, 2, `A = A`),
            ji(3, 3, `C ≠ B`),
          ],
          lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`],
          dim: [`p3`, `t3`],
          say: { over: 3, text: `C ≠ B` },
        },
        facts: Ni(0, 4),
        lines: [5, 6],
      },
      {
        label: `What the matches already say`,
        kind: `Idea`,
        body: [
          `Three letters matched, so the text there is known to be A B A, without looking at it again. Could a match start one place along? It would need B to equal A. No.`,
          `Two places along? It would need A to equal A. Yes. That works because the matched part <strong>ends the way it begins</strong>: with an A.`,
        ],
        state: {
          key: `k3`,
          row: ki(0),
          piles: Oi,
          found: [`p0`, `p2`],
          lit: [`p1`, `t0`, `t1`, `t2`],
          dim: [`p3`, `t3`],
          say: { over: 1, text: `starts and ends with A` },
        },
        facts: Ni(
          0,
          4,
          `ABA: its longest start that is also its end has length 1.`,
        ),
        lines: [2, 3],
      },
      {
        label: `Slide so they line up`,
        kind: `Step`,
        body: [
          `So slide the pattern two places, putting its first A under the A that ended the match. That letter is already known to match. It is not compared again.`,
          `One of the pattern’s letters is accounted for before a single new comparison is made.`,
        ],
        state: {
          key: `k4`,
          after: `k3`,
          row: ki(2),
          piles: Oi,
          script: [...Ai],
          found: [`p0`, `t2`],
          say: { over: 2, text: `known: no need to look` },
        },
        facts: Ni(2, 4),
        lines: [6, 7],
      },
      {
        label: `Carry on from where the text stopped`,
        kind: `Found`,
        body: [
          `The text was at its fourth letter, and it stays there. Compare it with the pattern’s second letter: B = B. Then A = A, then C = C.`,
          `Found at place 2 with seven comparisons instead of nine, and no letter of the text read twice.`,
        ],
        state: {
          key: `k5`,
          after: `k4`,
          row: ki(2),
          piles: Oi,
          script: [ji(1, 3, `B = B`), ji(2, 4, `A = A`), ji(3, 5, `C = C`)],
          found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`],
          say: { over: 3, text: `found at 2` },
        },
        facts: Ni(2, 7),
        lines: [8, 9],
      },
      {
        label: `The table that makes it work`,
        kind: `Result`,
        body: [
          `How far to fall back depends only on the pattern, so it is worked out once, before the search. For every beginning of the pattern, note the length of its longest start that is also its end: A is 0, AB is 0, ABA is 1, ABAC is 0.`,
          `After a miss with m letters matched, keep table[m − 1] of them and carry on.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n + m) for a text of n letters and a pattern of m. The simple search is O(n × m) at worst.`,
        },
        state: {
          key: `k6`,
          row: ki(2),
          piles: Oi,
          found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`],
        },
        facts: Ni(2, 7),
        lines: [2, 3],
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonTwoPointers({ gr, _r, vr, q, J, br, Y, xr }) {
  return {
    id: `two-pointers`,
    title: `Two Pointers`,
    createScene: (e) => gr(e, { values: _r, target: vr }),
    cards: [q, J(br), Y(`How many looks`)],
    steps: [
      {
        label: `A sorted row`,
        kind: `Problem`,
        body: [
          `Seven numbers, in order. Which two of them add up to <strong>14</strong>?`,
          `You could try every pair, but there are 21 of them. Because the row is sorted, two markers can do it in a handful of looks.`,
        ],
        note: {
          title: `Needs`,
          icon: `alert`,
          text: `Like binary search, this only works on sorted data.`,
        },
        state: {},
        facts: xr(0, `Trying every pair is O(n²).`),
      },
      {
        label: `Start at both ends`,
        kind: `Compare`,
        body: [
          `Put <strong>left</strong> on the smallest value and <strong>right</strong> on the largest, and add them.`,
          `1 + 15 = 16. That is more than 14.`,
        ],
        note: {
          title: `So`,
          text: `15 is too big to pair with anything: even with the smallest value it overshoots.`,
        },
        state: { left: 0, right: 6, say: `1 + 15 = 16 · too big` },
        facts: xr(1),
        lines: [2, 4],
      },
      {
        label: `Too big: step right in`,
        kind: `Narrow`,
        body: [
          `So 15 is out for good. Move <strong>right</strong> one place in, and add again.`,
          `1 + 12 = 13. Now it is less than 14.`,
        ],
        note: {
          title: `So`,
          text: `1 is too small to pair with anything that is left.`,
        },
        state: { left: 0, right: 5, out: [6], say: `1 + 12 = 13 · too small` },
        facts: xr(2),
        lines: [7],
      },
      {
        label: `Too small: step left in`,
        kind: `Narrow`,
        body: [
          `1 is out. Move <strong>left</strong> one place in.`,
          `4 + 12 = 16. Too big again, so it is right’s turn to move.`,
        ],
        state: { left: 1, right: 5, out: [6, 0], say: `4 + 12 = 16 · too big` },
        facts: xr(3),
        lines: [6],
      },
      {
        label: `Found`,
        kind: `Result`,
        body: [
          `12 is out, and <strong>right</strong> steps in to 10.`,
          `4 + 10 = 14. That is the pair, at indexes 1 and 4.`,
          `Had the two markers met without a match, there would be no such pair.`,
        ],
        state: {
          left: 1,
          right: 4,
          out: [6, 0, 5],
          say: `4 + 10 = 14`,
          found: !0,
        },
        facts: xr(4, `Four looks, instead of up to 21.`),
        lines: [5],
      },
      {
        label: `Why it is fast`,
        kind: `Cost`,
        body: [
          `Every look ruled one value out for good, and a marker never moves back.`,
          `So there can be at most n looks before the markers meet: <strong>O(n)</strong>, against O(n²) for trying every pair.`,
        ],
        note: {
          title: `Elsewhere`,
          text: `The same two-ended squeeze reverses a list in place and checks for a palindrome.`,
        },
        state: {
          left: 1,
          right: 4,
          out: [6, 0, 5],
          say: `4 + 10 = 14`,
          found: !0,
          recap: !0,
        },
        facts: xr(4, `Four looks, instead of up to 21.`),
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMedianOfAStream({ S, en, s, p, tn, m, nn }) {
  return {
    id: `median-of-a-stream`,
    title: `Median of a Stream`,
    createScene: (e) => S(e, { labels: en, spread: [192.5, 96.25] }),
    cards: [s, p(tn), m(`The two halves`)],
    steps: [
      {
        label: `The middle of a moving list`,
        kind: `Problem`,
        body: [
          `Numbers arrive one at a time, and after each you may be asked for the <strong>median</strong>: the middle value. Sorting after every arrival is far too slow.`,
          `The trick is that the median only depends on the numbers either side of the middle. So keep the numbers in two halves, and watch where they meet.`,
        ],
        state: { tree: { mid: `` }, say: { at: `mid`, text: `the middle` } },
        facts: nn([], [], `–`),
      },
      {
        label: `A heap each side`,
        kind: `Setup`,
        body: [
          `After 5 and 2: the smaller goes on the left, the bigger on the right. The left side is a <em>max</em>-heap, so its biggest is on top. The right is a <em>min</em>-heap, with its smallest on top.`,
          `Those two tops are the numbers nearest the middle. With one each, the median is halfway between: 3.5.`,
        ],
        state: {
          tree: { mid: ``, n2: `L`, n5: `R` },
          found: [`n2`, `n5`],
          say: { at: `mid`, text: `median 3.5` },
        },
        facts: nn([2], [5], 3.5),
        lines: [8, 9],
      },
      {
        label: `Which side does it belong to?`,
        kind: `Add`,
        body: [
          `8 arrives. It is bigger than the top of the lower half, so it goes on the right, and sinks below 5.`,
          `The right side now has one more. The median is the top of the bigger side: 5.`,
        ],
        state: {
          tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL` },
          found: [`n5`],
          lit: [`n8`],
          say: { at: `mid`, text: `median 5` },
        },
        facts: nn([2], [5, 8], 5),
        lines: [3, 10],
      },
      {
        label: `Even again`,
        kind: `Add`,
        body: [
          `1 arrives and belongs on the left, under 2. Two each: the median is the average of the tops again, 3.5.`,
        ],
        state: {
          tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL`, n1: `LL` },
          found: [`n2`, `n5`],
          lit: [`n1`],
          say: { at: `mid`, text: `median 3.5` },
        },
        facts: nn([2, 1], [5, 8], 3.5),
        lines: [2, 8, 9],
      },
      {
        label: `Lopsided`,
        kind: `Add`,
        body: [
          `9 and then 7 both belong on the right. That would leave four on the right against two on the left: the halves are no longer halves.`,
        ],
        state: {
          tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL`, n1: `LL`, n9: `RR` },
          found: [`n5`],
          lit: [`n9`],
          say: { at: `mid`, text: `median 5` },
        },
        facts: nn([2, 1], [5, 8, 9], 5, `7 is still to come.`),
        lines: [3],
      },
      {
        label: `Pass one across`,
        kind: `Rebalance`,
        body: [
          `So when 7 goes in on the right, the right’s top, 5, moves over to the left. It is the smallest of the upper half, which makes it the biggest of the lower.`,
          `Three each. The tops are 5 and 7, and the median is 6.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(log n) to add a number, O(1) to read the median.`,
        },
        state: {
          tree: {
            mid: ``,
            n5: `L`,
            n2: `LL`,
            n1: `LR`,
            n7: `R`,
            n8: `RL`,
            n9: `RR`,
          },
          found: [`n5`, `n7`],
          say: { at: `mid`, text: `median 6` },
        },
        facts: nn([5, 2, 1], [7, 8, 9], 6),
        lines: [4, 5],
      },
    ],
  };
}

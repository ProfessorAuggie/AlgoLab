// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonIntervalScheduling({
  w,
  la,
  s,
  p,
  da,
  m,
  ua,
  pa,
  Q,
}) {
  return {
    id: `interval-scheduling`,
    title: `Interval Scheduling`,
    createScene: (e) =>
      w(e, {
        rows: 5,
        cols: 8,
        across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`],
        down: la,
      }),
    cards: [s, p(da), m(`The room`)],
    steps: [
      {
        label: `One room, five requests`,
        kind: `Problem`,
        body: [
          `Five meetings want the same room. Each row is one request, and each block is an hour it needs. Two meetings cannot overlap.`,
          `Which ones should be accepted to fit in <strong>as many meetings as possible</strong>?`,
        ],
        state: { values: ua },
        facts: pa([], [], `hour 0`),
      },
      {
        label: `A rule that sounds right`,
        kind: `Wrong turn`,
        body: [
          `A <strong>greedy</strong> algorithm makes one simple choice after another and never takes one back. The whole question is which rule to choose by.`,
          `Try “whichever starts first”. That is D, and D holds the room for six hours. Every other request overlaps it: one meeting.`,
        ],
        state: {
          values: ua,
          found: Q(`D`),
          dim: Q(`A`, `B`, `C`, `E`),
          say: { at: `3,2`, text: `starts first, blocks four` },
        },
        facts: pa([`D`], [`A`, `B`, `C`, `E`], `hour 6`),
      },
      {
        label: `Whichever finishes first`,
        kind: `Rule`,
        body: [
          `The rule that works: take the meeting that <strong>finishes earliest</strong>. It hands the room back soonest, leaving the most time for everything else.`,
          `The rows are already in that order. A finishes first, at hour 3. Take it.`,
        ],
        state: {
          values: ua,
          found: Q(`A`),
          say: { at: `0,1`, text: `finishes first` },
        },
        facts: pa([`A`], [], `hour 3`),
        lines: [2, 3, 6, 7],
      },
      {
        label: `Skip what overlaps`,
        kind: `Step`,
        body: [
          `Go down the list. B starts at hour 2, while A still has the room. Turn it down.`,
          `C starts at hour 3, exactly as A leaves. Take it. The room is now busy until hour 5.`,
        ],
        state: {
          values: ua,
          found: Q(`A`, `C`),
          dim: Q(`B`),
          say: { at: `2,3`, text: `starts as A ends` },
        },
        facts: pa([`A`, `C`], [`B`], `hour 5`),
        lines: [4, 5, 6, 7],
      },
      {
        label: `One pass to the end`,
        kind: `Step`,
        body: [
          `D started back at hour 0: turned down. E starts at hour 5, as C leaves: taken.`,
          `Three meetings, A, C and E, and each request was looked at once.`,
        ],
        state: {
          values: ua,
          found: Q(`A`, `C`, `E`),
          dim: Q(`B`, `D`),
          say: { at: `4,5`, text: `starts as C ends` },
        },
        facts: pa([`A`, `C`, `E`], [`B`, `D`], `hour 8`),
        lines: [4, 5, 6, 7],
      },
      {
        label: `Why it cannot be beaten`,
        kind: `Result`,
        body: [
          `Take any best possible schedule and look at its first meeting. Swap it for A. A finishes no later, so nothing after it is disturbed, and the schedule is just as long.`,
          `So there is always a best schedule that starts with the greedy choice. The same argument then applies to whatever comes after A.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n log n) to sort, then one pass.`,
        },
        state: { values: ua, found: Q(`A`, `C`, `E`), dim: Q(`B`, `D`) },
        facts: pa(
          [`A`, `C`, `E`],
          [`B`, `D`],
          `hour 8`,
          `No schedule fits in four.`,
        ),
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMonotonicStack({ ic, oc, q, J, sc, Y, cc }) {
  return {
    id: `monotonic-stack`,
    title: `Monotonic Stack`,
    createScene: (e) => ic(e, oc),
    cards: [q, J(sc), Y(`Where it has got to`)],
    steps: [
      {
        label: `Next greater`,
        kind: `Problem`,
        body: [
          `For every number in 5, 3, 2, 6, 4, 8, find the <strong>next greater</strong> one: the first bigger number that comes after it. For 5 that is 6. For 4 it is 8.`,
          `Checking each number against everything after it works, but that is O(n²). A stack does it in one pass.`,
        ],
        note: {
          title: `The idea`,
          text: `Keep the numbers still waiting for an answer. A block here is as wide as its value is big.`,
        },
        state: { stack: [], inbox: `v5` },
        facts: cc(0, [], []),
      },
      {
        label: `Wait on the stack`,
        kind: `Push`,
        body: [
          `5 has seen nothing bigger yet, because it has seen nothing at all. It goes on the stack to wait.`,
          `The stack holds exactly the numbers that have no answer so far.`,
        ],
        state: { stack: [`v5`], inbox: `v3` },
        facts: cc(1, [5], []),
        lines: [2, 5],
      },
      {
        label: `Smaller ones wait`,
        kind: `Push`,
        body: [
          `3 arrives. Is it the answer for 5? No, it is smaller. So 5 keeps waiting, and 3 starts waiting too, on top of it.`,
        ],
        state: { stack: [`v5`, `v3`], inbox: `v2` },
        facts: cc(2, [5, 3], []),
        lines: [3, 5],
      },
      {
        label: `Always in order`,
        kind: `Invariant`,
        body: [
          `2 is smaller again, so it waits as well. Look at the shape: every block is smaller than the one beneath it.`,
          `That is what <strong>monotonic</strong> means, and it is no accident. Anything that would break the order is dealt with before the new value goes on.`,
        ],
        note: {
          title: `Notice`,
          text: `The smallest waiting value is always on top, so it is the first one a new value should be compared with.`,
        },
        state: { stack: [`v5`, `v3`, `v2`], inbox: `v6` },
        facts: cc(3, [5, 3, 2], []),
        lines: [3, 5],
      },
      {
        label: `A bigger one arrives`,
        kind: `Pop`,
        body: [
          `6 is bigger than the top, 2. So 6 is what 2 was waiting for: pop it, with its answer. The same goes for 3, and then for 5.`,
          `Three answers from one arrival. Then 6 itself goes on the stack to wait.`,
        ],
        state: { stack: [`v6`], inbox: `v4`, out: `v5`, answer: `6` },
        facts: cc(4, [6], [`2 → 6`, `3 → 6`, `5 → 6`]),
        lines: [3, 4, 5],
      },
      {
        label: `And a smaller one`,
        kind: `Push`,
        body: [
          `4 is smaller than 6, so nothing is answered. It waits on top, and the stack is in order again.`,
        ],
        state: { stack: [`v6`, `v4`], inbox: `v8` },
        facts: cc(5, [6, 4], [`2 → 6`, `3 → 6`, `5 → 6`]),
        lines: [3, 5],
      },
      {
        label: `Clear it again`,
        kind: `Pop`,
        body: [
          `8 is bigger than 4 and bigger than 6: both come off, both with the answer 8.`,
          `Then 8 waits. It is the last value, so nothing is coming to answer it.`,
        ],
        state: { stack: [`v8`], out: `v6`, answer: `8` },
        facts: cc(6, [8], [`2 → 6`, `3 → 6`, `5 → 6`, `4 → 8`, `6 → 8`]),
        lines: [3, 4, 5],
      },
      {
        label: `One pass`,
        kind: `Result`,
        body: [
          `Whatever is still on the stack at the end never met anything bigger. 8 has no next greater value.`,
          `Every number was pushed once and popped once, however the pops were bunched together. That is 2n steps: <strong>O(n)</strong>.`,
        ],
        note: {
          title: `Where you meet it`,
          text: `Days until a warmer day, the span of a stock price, the largest rectangle in a histogram.`,
        },
        state: { stack: [], out: `v8`, answer: `none` },
        facts: cc(
          6,
          [],
          [`2 → 6`, `3 → 6`, `5 → 6`, `4 → 8`, `6 → 8`, `8 → none`],
          `Six values, six pushes, six pops.`,
        ),
        lines: [6],
      },
    ],
  };
}

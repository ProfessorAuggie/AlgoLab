// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMonotonicQueue({
  Kr,
  dc,
  q,
  J,
  mc,
  Y,
  fc,
  hc,
  pc,
}) {
  return {
    id: `monotonic-queue`,
    title: `Monotonic Queue`,
    createScene: (e) => Kr(e, { values: dc, cells: 6 }),
    cards: [q, J(mc), Y(`Candidates`)],
    steps: [
      {
        label: `The biggest in every window`,
        kind: `Problem`,
        body: [
          `Slide a window of three along this row and report the largest value in it each time.`,
          `Scanning each window afresh costs three looks per window. A deque that keeps only the values that could still win does it in one pass.`,
        ],
        state: { key: `w1`, row: fc },
        facts: hc([], []),
      },
      {
        label: `Keep the candidates`,
        kind: `Step`,
        body: [
          `4 arrives: a candidate. 2 arrives. It is smaller than 4, but it is also newer, so it will outlast 4 in the window. It might be the maximum later. Keep both.`,
        ],
        state: {
          key: `w2`,
          row: fc,
          bands: [[0, 1]],
          lit: pc(0, 1),
          say: { over: 1, text: `smaller, but newer` },
        },
        facts: hc([4, 2], []),
        lines: [5],
      },
      {
        label: `Bigger and newer beats both`,
        kind: `Step`,
        body: [
          `5 arrives. It is bigger than 2 and bigger than 4, and it will be in the window longer than either. Neither can ever be the maximum again: throw them out.`,
          `The window is full, and the front of the deque is its maximum: 5.`,
        ],
        note: {
          title: `Why “monotonic”`,
          text: `What is left in the deque always runs from biggest to smallest.`,
        },
        state: {
          key: `w3`,
          row: fc,
          bands: [[0, 2]],
          dim: pc(0, 1),
          found: pc(2),
          say: { over: 2, text: `max = 5` },
        },
        facts: hc([5], [5]),
        lines: [3, 4, 5],
      },
      {
        label: `Slide`,
        kind: `Step`,
        body: [
          `The window moves on and 1 arrives. It beats nothing, so it queues up behind 5. The maximum is still the front: 5.`,
        ],
        state: {
          key: `w4`,
          row: fc,
          bands: [[1, 3]],
          dim: pc(0, 1),
          found: pc(2),
          lit: pc(3),
          say: { over: 2, text: `max = 5` },
        },
        facts: hc([5, 1], [5, 5]),
        lines: [7],
      },
      {
        label: `Out of the back`,
        kind: `Step`,
        body: [
          `3 arrives and knocks out 1, which is smaller and older. 5 is still inside the window, and still the maximum.`,
        ],
        state: {
          key: `w5`,
          row: fc,
          bands: [[2, 4]],
          dim: pc(0, 1, 3),
          found: pc(2),
          lit: pc(4),
          say: { over: 2, text: `max = 5` },
        },
        facts: hc([5, 3], [5, 5, 5]),
        lines: [3, 4],
      },
      {
        label: `One pass`,
        kind: `Result`,
        body: [
          `6 arrives and clears the deque. 5 would have left anyway: the window has moved past it, and values that fall out of the window are dropped from the front.`,
          `Every value entered the deque once and left it once.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n) in total, whatever the window size.`,
        },
        state: {
          key: `w6`,
          row: fc,
          bands: [[3, 5]],
          dim: pc(0, 1, 2, 3, 4),
          found: pc(5),
          say: { over: 5, text: `max = 6` },
        },
        facts: hc([6], [5, 5, 5, 6]),
        lines: [6, 7],
      },
    ],
  };
}

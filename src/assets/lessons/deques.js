// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonDeques({ Fs, Is, q, J, Ls, Y, zs, Bs }) {
  return {
    id: `deques`,
    title: `Deques`,
    createScene: (e) => Fs(e, Is),
    cards: [q, J(Ls), Y(`At a glance`)],
    steps: [
      {
        label: `Open at both ends`,
        kind: `Concept`,
        body: [
          `A stack lets you in and out at one end. A queue lets you in at one end and out at the other. A <strong>deque</strong> (say “deck”) is a double-ended queue: you can add or remove at <em>either</em> end.`,
          `It has a front and a back, and a way in and out at each.`,
        ],
        note: {
          title: `Picture it`,
          text: `A train: carriages can be coupled or uncoupled at either end, never in the middle.`,
        },
        state: { line: [`d20`, `d30`, `d40`], start: 1 },
        facts: zs(null, `Nothing in the middle is ever touched.`),
      },
      {
        label: `push_back`,
        kind: `Operation`,
        body: [
          `<strong>push_back(10)</strong> adds at the back. 10 becomes the new back; nothing else moves.`,
          `So far this is just a queue’s enqueue.`,
        ],
        state: {
          line: [`d10`, `d20`, `d30`, `d40`],
          start: 0,
          say: { back: `push_back(10)` },
        },
        facts: zs(`push_back`),
        lines: [4, 5],
      },
      {
        label: `push_front`,
        kind: `Operation`,
        body: [
          `<strong>push_front(50)</strong> adds at the other end, in front of everything.`,
          `A queue cannot do this: nobody is allowed to join at the front of a line.`,
        ],
        state: {
          line: [`d10`, `d20`, `d30`, `d40`, `d50`],
          start: 0,
          say: { front: `push_front(50)` },
        },
        facts: zs(`push_front`),
        lines: [1, 2],
      },
      {
        label: `pop_front`,
        kind: `Operation`,
        body: [
          `<strong>pop_front()</strong> takes the front item off and hands it back.`,
          `50 went in at the front and came straight back out of it. Use only this end and a deque behaves as a <strong>stack</strong>.`,
        ],
        state: {
          line: [`d10`, `d20`, `d30`, `d40`],
          start: 0,
          front: `d50`,
          say: { front: `pop_front() → 50` },
        },
        facts: zs(`pop_front`, `In and out at one end: last in, first out.`),
        lines: [7, 8],
      },
      {
        label: `pop_back`,
        kind: `Operation`,
        body: [
          `<strong>pop_back()</strong> takes from the back instead.`,
          `Push at one end and pop at the other and it is a <strong>queue</strong>. A deque is both, and every one of its four operations is O(1).`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `Only the ends change, so the length of the deque never matters.`,
        },
        state: {
          line: [`d20`, `d30`, `d40`],
          start: 1,
          back: `d10`,
          say: { back: `pop_back() → 10` },
        },
        facts: zs(
          `pop_back`,
          `In at one end, out at the other: first in, first out.`,
        ),
        lines: [10, 11],
      },
      {
        label: `Using both ends`,
        kind: `Example`,
        body: [
          `Some jobs need both ends at once. Is LEVEL a <strong>palindrome</strong>, a word that reads the same backwards?`,
          `Put its letters in a deque. If it is one, the letter at the front must always match the letter at the back.`,
        ],
        state: { line: [`l1`, `e1`, `v`, `e2`, `l2`], start: 0 },
        facts: Bs(`–`, `–`, 5),
        lines: [13, 14],
      },
      {
        label: `Compare the ends`,
        kind: `Example`,
        body: [
          `Pop one letter from each end and compare them. L and L: they match, so carry on with what is left.`,
          `Neither pop had to search for anything. Each took one step.`,
        ],
        state: {
          line: [`e1`, `v`, `e2`],
          start: 1,
          back: `l1`,
          front: `l2`,
          say: { over: `L = L` },
        },
        facts: Bs(`L`, `L`, 3, `They match.`),
        lines: [15, 16],
      },
      {
        label: `Until one is left`,
        kind: `Result`,
        body: [
          `Again: E and E. They match too. One letter is left, and a single letter has nothing to disagree with.`,
          `LEVEL is a palindrome, found by working inwards from both ends.`,
        ],
        note: {
          title: `Where you meet them`,
          text: `Undo histories with a size limit, sliding-window maximums, schedulers that take work from either end.`,
        },
        state: {
          line: [`v`],
          start: 2,
          back: `e1`,
          front: `e2`,
          say: { over: `E = E: palindrome` },
        },
        facts: Bs(`E`, `E`, 1, `LEVEL is a palindrome.`),
        lines: [15, 16, 17],
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMemoization({
  S,
  oo,
  ao,
  s,
  p,
  fo,
  m,
  so,
  po,
  uo,
}) {
  return {
    id: `memoization`,
    title: `Memoization`,
    createScene: (e) => S(e, { labels: oo, spread: ao }),
    cards: [s, p(fo), m(`What is remembered`)],
    steps: [
      {
        label: `A recursion that branches`,
        kind: `Problem`,
        body: [
          `Each Fibonacci number is the sum of the two before it: fib(n) = fib(n − 1) + fib(n − 2). Written as a recursive function, every call makes two more.`,
          `Here is every call made to work out fib(4). Each node is one call, labelled with its n. Nine calls, for a very small number.`,
        ],
        state: { tree: so },
        facts: po([], 9),
        lines: [1, 2, 4],
      },
      {
        label: `The same work, twice`,
        kind: `Problem`,
        body: [
          `Look at the two calls for fib(2). They are the same question, and each works out the same answer from scratch, with its own calls below it.`,
          `It gets worse quickly. fib(5) repeats the whole of fib(3) twice. fib(40) makes over 300 million calls, nearly all of them repeats.`,
        ],
        note: {
          title: `Cost`,
          icon: `alert`,
          text: `About 1.6 times as many calls for each step up in n: exponential.`,
        },
        state: {
          tree: so,
          lit: [`f2a`, `f2b`],
          dim: [`f4`, `f3`, `f1b`],
          say: { at: `f2b`, text: `worked out again` },
        },
        facts: po([], 9, `fib(2) is worked out twice, fib(1) three times.`),
      },
      {
        label: `Write the answers down`,
        kind: `Fix`,
        body: [
          `The fix is almost embarrassingly simple. The first time a call finishes, save its answer in a table, the <strong>memo</strong>, under its n.`,
          `Follow the left side down and back up: fib(2) is 1, then fib(3) is 2. Both are now written down.`,
        ],
        state: {
          tree: so,
          marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2` },
          found: [`f2a`, `f3`],
        },
        facts: po([`2 → 1`, `3 → 2`], 5),
        lines: [4, 5],
      },
      {
        label: `Look it up instead`,
        kind: `Fix`,
        body: [
          `Now the right side asks for fib(2) again. Before doing any work, check the memo: the answer is already there.`,
          `That call returns at once, and the calls it would have made never happen. A whole subtree is gone.`,
        ],
        state: {
          tree: uo,
          marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2`, f2b: `1` },
          found: [`f2a`, `f2b`],
          say: { at: `f2b`, text: `from the memo` },
        },
        facts: po([`2 → 1`, `3 → 2`], 6),
        lines: [3],
      },
      {
        label: `Each question once`,
        kind: `Result`,
        body: [
          `fib(4) is 2 + 1 = 3, from seven calls instead of nine. The saving grows fast: with a memo, fib(40) takes 79 calls, not 300 million.`,
          `This is <strong>dynamic programming</strong>, top-down: ordinary recursion, plus a table so that no subproblem is solved twice.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n): there are only n + 1 different questions, and each is answered once.`,
        },
        state: {
          tree: uo,
          marks: {
            f1a: `1`,
            f0a: `0`,
            f2a: `1`,
            f1b: `1`,
            f3: `2`,
            f2b: `1`,
            f4: `3`,
          },
          found: [`f4`],
          say: { at: `f4`, text: `fib(4) = 3` },
        },
        facts: po([`2 → 1`, `3 → 2`, `4 → 3`], 7),
        lines: [4, 5, 6],
      },
      {
        label: `When it works`,
        kind: `Recognise`,
        body: [
          `Memoization pays off when two things are true. The problem breaks into smaller problems of the same kind. And those smaller problems <em>overlap</em>: the same ones come up again and again.`,
          `Fibonacci has both. Merge sort has only the first: its halves never repeat, so there is nothing to remember.`,
        ],
        note: {
          title: `Rule of thumb`,
          text: `A recursion that keeps asking the same questions wants a memo.`,
        },
        state: {
          tree: uo,
          marks: {
            f1a: `1`,
            f0a: `0`,
            f2a: `1`,
            f1b: `1`,
            f3: `2`,
            f2b: `1`,
            f4: `3`,
          },
          lit: [`f2a`, `f2b`],
        },
        facts: po(
          [`2 → 1`, `3 → 2`, `4 → 3`],
          7,
          `Overlapping subproblems are the sign.`,
        ),
      },
    ],
  };
}

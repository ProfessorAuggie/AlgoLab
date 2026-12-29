// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonHeapSort({ S, on, s, p, cn, m, sn, ln }) {
  return {
    id: `heap-sort`,
    title: `Heap Sort`,
    createScene: (e) => S(e, { labels: on, spread: [192.5, 96.25] }),
    cards: [s, p(cn), m(`In the array`)],
    steps: [
      {
        label: `A heap knows its biggest`,
        kind: `Idea`,
        body: [
          `This is a <strong>max-heap</strong>: every parent is bigger than its children, so the biggest value is at the root.`,
          `Sorting with it is simple to state. Take the biggest, then the biggest of what is left, and so on. The clever part is where the taken values are kept.`,
        ],
        state: {
          tree: sn(9, 7, 8, 3, 5, 4),
          found: [`n9`],
          say: { at: `n9`, text: `the biggest` },
        },
        facts: ln([9, 7, 8, 3, 5, 4], 0),
        lines: [2],
      },
      {
        label: `Swap it to the end`,
        kind: `Step`,
        body: [
          `Swap the root with the last item of the heap. 9 is now in the last cell of the array, which is exactly where the biggest value belongs.`,
          `Fence that cell off. The heap is one smaller, and its root is wrong.`,
        ],
        state: {
          tree: sn(4, 7, 8, 3, 5, 9),
          dim: [`n9`],
          lit: [`n4`],
          say: { at: `n9`, text: `in its final place` },
        },
        facts: ln([4, 7, 8, 3, 5, 9], 1),
        lines: [4],
      },
      {
        label: `Repair the heap`,
        kind: `Step`,
        body: [
          `Sift the new root down, as when taking from any heap: 4 swaps with its bigger child, 8. The fenced cell is not looked at.`,
          `The biggest of what remains is on top again.`,
        ],
        state: { tree: sn(8, 7, 4, 3, 5, 9), dim: [`n9`], found: [`n8`] },
        facts: ln([8, 7, 4, 3, 5, 9], 1),
        lines: [5],
      },
      {
        label: `Again`,
        kind: `Step`,
        body: [
          `Swap 8 to the end of the heap, beside 9, and fence it off. Sift 5 down past 7.`,
          `The sorted part grows from the back of the array as the heap shrinks from the front.`,
        ],
        state: { tree: sn(7, 5, 4, 3, 8, 9), dim: [`n8`, `n9`], found: [`n7`] },
        facts: ln([7, 5, 4, 3, 8, 9], 2),
        lines: [3, 4, 5],
      },
      {
        label: `And again`,
        kind: `Step`,
        body: [
          `7 goes to the end of the heap and is fenced off. 3, now on top, sifts down past 5.`,
          `Half the array is sorted, and the heap is down to three.`,
        ],
        state: {
          tree: sn(5, 3, 4, 7, 8, 9),
          dim: [`n7`, `n8`, `n9`],
          found: [`n5`],
        },
        facts: ln([5, 3, 4, 7, 8, 9], 3),
        lines: [3, 4, 5],
      },
      {
        label: `Until the heap is gone`,
        kind: `Result`,
        body: [
          `Two more rounds and nothing is left in the heap. Read the tree level by level, which is the order of the array: 3, 4, 5, 7, 8, 9.`,
          `No second array was needed. The heap and the sorted part shared the one array throughout.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n log n) always, with O(1) extra memory. It does not keep equal items in their original order.`,
        },
        state: {
          tree: sn(3, 4, 5, 7, 8, 9),
          found: [`n3`, `n4`, `n5`, `n7`, `n8`, `n9`],
        },
        facts: ln([3, 4, 5, 7, 8, 9], 6),
      },
    ],
  };
}

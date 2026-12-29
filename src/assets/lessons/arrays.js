// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonArrays({ $n, nr, q, J, tr }) {
  return {
    id: `arrays`,
    title: `Arrays`,
    createScene: (e) => $n(e, nr),
    cards: [
      q,
      J(`
read(i):
    return a[i]

insert(i, x):
    for each item from the last down to i:
        move it one cell right
    a[i] ← x

remove(i):
    for each item after i, from left to right:
        move it one cell left

append(x):
    put x in the first free cell
`),
      tr,
    ],
    steps: [
      {
        label: `Cells in a row`,
        kind: `Concept`,
        body: [
          `An array is one block of memory cut into equal cells, numbered from 0. The values sit side by side, in order, with no gaps.`,
          `This one has room for seven values and is holding five. Call it <strong>a</strong>.`,
        ],
        note: {
          title: `Picture it`,
          text: `A row of numbered lockers, all the same size.`,
        },
        state: { cells: [`v7`, `v12`, `v19`, `v25`, `v31`] },
      },
      {
        label: `Jump straight there`,
        kind: `Read`,
        body: [
          `Because every cell is the same size, the computer can work out where cell 3 is: the start of the array, plus three cells along.`,
          `So it goes straight there. It does not visit cells 0, 1 and 2 on the way, however long the array is.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1). A linked list would have to hop there node by node.`,
        },
        state: {
          cells: [`v7`, `v12`, `v19`, `v25`, `v31`],
          read: 3,
          say: `a[3] → 25`,
        },
        cost: { op: `read`, moved: 0 },
        lines: [1, 2],
      },
      {
        label: `Insert in the middle`,
        kind: `Insert`,
        body: [
          `To put 15 at index 2, cell 2 has to be empty first. So 31, 25 and 19 each move one cell to the right, starting from the end.`,
          `Only then can 15 go in.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n): the nearer the front you insert, the more there is to move.`,
        },
        state: { cells: [`v7`, `v12`, `v15`, `v19`, `v25`, `v31`] },
        cost: { op: `insert`, moved: 3 },
        lines: [4, 5, 6, 7],
      },
      {
        label: `Remove from the middle`,
        kind: `Remove`,
        body: [
          `Taking 12 out leaves a hole at index 1, and an array may not have holes.`,
          `So everything after it moves one cell to the left to close the gap.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n) again: four values moved to remove one.`,
        },
        state: { cells: [`v7`, `v15`, `v19`, `v25`, `v31`] },
        cost: { op: `remove`, moved: 4 },
        lines: [9, 10, 11],
      },
      {
        label: `Add at the end`,
        kind: `Append`,
        body: [
          `Adding at the end is the cheap case. 40 goes into the first free cell, and nothing else has to move.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1), as long as there is a free cell.`,
        },
        state: { cells: [`v7`, `v15`, `v19`, `v25`, `v31`, `v40`] },
        cost: { op: `append`, moved: 0 },
        lines: [13, 14],
      },
      {
        label: `When it is full`,
        kind: `Limit`,
        body: [
          `Add 52 and every cell is used. An array cannot grow where it stands: the memory just past it belongs to something else.`,
          `To hold more you need a bigger array, and to copy everything across. A dynamic array does that for you.`,
        ],
        note: {
          title: `Rule of thumb`,
          text: `Lots of “give me item i”: array. Lots of inserting in the middle: linked list.`,
        },
        state: {
          cells: [`v7`, `v15`, `v19`, `v25`, `v31`, `v40`, `v52`],
          full: !0,
        },
        cost: { op: `append`, moved: 0 },
        lines: [13, 14],
      },
    ],
  };
}

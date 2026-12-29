// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonDynamicArrays({ lr, ur, q, J, dr, Y, fr }) {
  return {
    id: `dynamic-arrays`,
    title: `Dynamic Arrays`,
    createScene: (e) => lr(e, ur),
    cards: [q, J(dr), Y(`Size and capacity`)],
    steps: [
      {
        label: `A fixed number of cells`,
        kind: `Concept`,
        body: [
          `An array is given its cells when it is made, and it cannot be given more later: the memory after it may already belong to something else.`,
          `This one has room for three. Two are in use. That is its <strong>size</strong> (2) and its <strong>capacity</strong> (3).`,
        ],
        note: {
          title: `The question`,
          text: `How do lists that “just grow” work, if arrays cannot?`,
        },
        state: { old: [5, 8] },
        facts: fr(2, 3, 2, 0),
      },
      {
        label: `Append, while there is room`,
        kind: `Append`,
        body: [
          `Adding at the end is easy when a cell is free: put the value in the next one and count it.`,
          `13 goes into cell 2. Nothing else has to move, so it is O(1). But now the array is full.`,
        ],
        state: { old: [5, 8, 13], full: !0, say: `full` },
        facts: fr(3, 3, 3, 0),
        lines: [1, 4, 5],
      },
      {
        label: `No room`,
        kind: `Problem`,
        body: [
          `Now append 21. There is no cell 3: the array ends at cell 2, and it cannot be stretched.`,
          `The value has nowhere to go.`,
        ],
        state: { old: [5, 8, 13], waiting: 21 },
        facts: fr(3, 3, 3, 0, `Size equals capacity: time to grow.`),
        lines: [1, 2],
      },
      {
        label: `Make a bigger one`,
        kind: `Grow`,
        body: [
          `The way out is to ask for a whole new array, somewhere there <em>is</em> room.`,
          `Not one cell bigger: <strong>twice as big</strong>. That choice is what makes this cheap, as you will see.`,
        ],
        note: {
          title: `Why double`,
          text: `One extra cell would mean moving everything again on the very next append.`,
        },
        state: { old: [5, 8, 13], grown: [], waiting: 21 },
        facts: fr(3, 3, 3, 0),
        lines: [3, 7, 8],
      },
      {
        label: `Move everything across`,
        kind: `Grow`,
        body: [
          `Every item is moved into the new array, one at a time, keeping its index.`,
          `This is the expensive part: three items, three moves. With a million items it would be a million.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `A grow is O(n). It is the price of the append that triggered it.`,
        },
        state: { old: [], grown: [5, 8, 13], waiting: 21 },
        facts: fr(3, 6, 3, 3),
        lines: [9, 10],
      },
      {
        label: `Swap, then append`,
        kind: `Append`,
        body: [
          `The old array is let go and the new one takes its place. To the rest of the program it is the same list: same items, same indexes.`,
          `And now there is a cell 3. 21 goes in.`,
        ],
        state: { grown: [5, 8, 13, 21] },
        facts: fr(4, 6, 4, 3),
        lines: [11, 4, 5],
      },
      {
        label: `Cheap again`,
        kind: `Result`,
        body: [
          `34 and 55 go straight in: the doubling bought three free cells. Then it is full again, and the next grow will make 12.`,
          `Each grow is twice as far away as the last. Spread over all the appends, the moving comes to about one extra step each: appending is O(1) <strong>on average</strong>. Averaging a cost over a whole run of operations like this is called <strong>amortized</strong> analysis.`,
        ],
        note: {
          title: `In real life`,
          text: `This is the list in Python, the ArrayList in Java, the vector in C++.`,
        },
        state: { grown: [5, 8, 13, 21, 34, 55], full: !0, say: `full` },
        facts: fr(6, 6, 6, 3, `Six appends, three moves.`),
        lines: [4, 5],
      },
    ],
  };
}

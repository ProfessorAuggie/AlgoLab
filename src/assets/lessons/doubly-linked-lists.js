// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonDoublyLinkedLists({
  ga,
  Ta,
  q,
  J,
  Da,
  Y,
  Ea,
  ka,
}) {
  return {
    id: `doubly-linked-lists`,
    title: `Doubly Linked Lists`,
    createScene: (e) => ga(e, Ta, { double: !0 }),
    cards: [q, J(Da), Y(`Singly or doubly`)],
    steps: [
      {
        label: `A pointer each way`,
        kind: `Concept`,
        body: [
          `A singly linked node knows only what comes after it. A <strong>doubly linked</strong> node keeps a second pointer, <em>prev</em>, to the node before.`,
          `The list also remembers both ends: <em>head</em> and <em>tail</em>. Now it can be read in either direction.`,
        ],
        note: {
          title: `Picture it`,
          text: `A train where every carriage is coupled to the one in front and the one behind.`,
        },
        state: Ea,
        facts: ka(null),
      },
      {
        label: `Walk it backwards`,
        kind: `Traverse`,
        body: [
          `Start at the tail and follow the prev pointers: 27, then 20, then 12.`,
          `A singly linked list cannot do this at all. Its pointers only lead one way.`,
        ],
        state: { ...Ea, walk: [`c`, `b`, `a`] },
        facts: ka(0),
        lines: [2, 3, 4, 5],
      },
      {
        label: `Holding a node`,
        kind: `Problem`,
        body: [
          `Suppose you already have hold of 20, and want it out of the list.`,
          `With one pointer per node you would be stuck: removing it means changing the node <em>before</em> it, and the only way to find that is to walk from the head.`,
        ],
        state: { ...Ea, walk: [`b`] },
        facts: ka(1),
      },
      {
        label: `Unhook it both sides`,
        kind: `Remove`,
        body: [
          `Here 20 knows both its neighbours. Tell the one before to skip ahead, and the one after to skip back: two pointers rewritten, no walking.`,
          `Nothing points at 20 any more, so it is out of the list, and the list closes up.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1), wherever the node is. At either end, head or tail moves instead.`,
        },
        state: {
          row: [`a`, `c`],
          off: { b: 61.875 },
          next: { a: `c`, b: `c`, c: null },
          back: { a: null, b: `a`, c: `a` },
          head: `a`,
          tail: `c`,
          dead: [`b`],
          fresh: [`a`],
          freshBack: [`c`],
        },
        facts: ka(1),
        lines: [7, 8, 9],
      },
      {
        label: `Add at the tail`,
        kind: `Insert`,
        body: [
          `The tail pointer makes the far end as easy to reach as the near one. To add 33, hook it to the old tail both ways and move tail along.`,
          `Removing the last node is just as quick, because the tail knows what is before it.`,
        ],
        state: {
          row: [`a`, `c`, `d`],
          next: { a: `c`, c: `d`, d: null },
          back: { a: null, c: `a`, d: `c` },
          head: `a`,
          tail: `d`,
          fresh: [`c`],
          freshBack: [`d`],
        },
        facts: ka(2),
        lines: [11, 12, 13, 14, 15],
      },
      {
        label: `What it costs`,
        kind: `Trade-off`,
        body: [
          `None of this is free. Every node carries a second pointer, and every change has more pointers to keep right: miss one and the list reads differently forwards and backwards.`,
          `Use one when you need to move both ways or remove from the middle: browser history, undo and redo, caches that drop the oldest entry.`,
        ],
        note: {
          title: `Rule of thumb`,
          text: `Singly linked when you only ever go forwards. Doubly linked when you do not.`,
        },
        state: {
          row: [`a`, `c`, `d`],
          next: { a: `c`, c: `d`, d: null },
          back: { a: null, c: `a`, d: `c` },
          head: `a`,
          tail: `d`,
        },
        facts: ka(3),
      },
    ],
  };
}

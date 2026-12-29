// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonHashTables({ N, R, s, p, oe, m, z, L }) {
  return {
    id: `hash-tables`,
    title: `Hash Tables`,
    createScene: (e) => N(e, { keys: R, cells: 7 }),
    cards: [s, p(oe), m(`Finding a key`)],
    steps: [
      {
        label: `Find without searching`,
        kind: `Problem`,
        body: [
          `An array finds things instantly, but only by index: “what is in cell 4?”. Real questions are about <em>names</em>: “is cat in here?”. Answering that from a list means checking it item by item.`,
          `A <strong>hash table</strong> gets the speed of an index for any kind of key. It starts as a plain array of <strong>buckets</strong>.`,
        ],
        state: {},
        facts: z(0, `–`, `Seven buckets, all empty.`),
      },
      {
        label: `Turn the key into a number`,
        kind: `Hash`,
        body: [
          `The trick is a <strong>hash function</strong>: a fixed recipe that turns a key into a number. Here: add up the code numbers of the letters. For cat that is 99 + 97 + 116 = 312.`,
          `There is no bucket 312, so keep only the remainder after dividing by the number of buckets: 312 mod 7 = <strong>4</strong>.`,
        ],
        note: {
          title: `The one rule`,
          text: `The same key must always give the same number. Nothing random, nothing that changes.`,
        },
        state: { tray: `cat` },
        facts: z(0, `–`),
        lines: [1, 2, 3],
      },
      {
        label: `Store it there`,
        kind: `Put`,
        body: [
          `The hash says bucket 4, so cat goes in bucket 4. No other bucket was even looked at.`,
        ],
        state: { table: { 4: [`cat`] } },
        facts: z(1, 1),
        lines: [5, 6],
      },
      {
        label: `More keys`,
        kind: `Put`,
        body: [
          `Each key is hashed in the same way and goes straight to its own bucket: dog to 6, owl to 2.`,
          `The buckets fill in no particular order. A hash table does not keep its keys sorted, or in the order they arrived.`,
        ],
        state: { table: L },
        facts: z(3, 1),
        lines: [5, 6],
      },
      {
        label: `Look one up`,
        kind: `Lookup`,
        body: [
          `Is dog in the table? Hash it again. The recipe has not changed, so the answer is 6 again. Look in bucket 6: there it is.`,
          `One bucket checked, however many keys are stored. That is the whole point.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1) on average, for storing and for finding. A list would be O(n).`,
        },
        state: {
          table: L,
          tray: `qdog`,
          look: { path: [[6, 0]], found: !0, note: `dog: found` },
        },
        facts: z(3, 1),
        lines: [8, 9],
      },
      {
        label: `A miss is just as quick`,
        kind: `Lookup`,
        body: [
          `Is ant in the table? It hashes to 1, and bucket 1 is empty. If ant were stored, that is the only place it could be.`,
          `So it is not here. One look answered that too.`,
        ],
        note: {
          title: `Next`,
          text: `Two different keys can hash to the same bucket. What then is the next lesson.`,
        },
        state: {
          table: L,
          tray: `qant`,
          look: { path: [[1, 0]], found: !1, note: `empty: not stored` },
        },
        facts: z(3, 1),
        lines: [8, 9],
      },
    ],
  };
}

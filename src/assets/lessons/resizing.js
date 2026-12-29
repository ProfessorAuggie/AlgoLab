// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonResizing({ y, me, s, p, ge, m, B, _e, he }) {
  return {
    id: `resizing`,
    title: `Resizing & Rehashing`,
    createScene: (e) => y(e, { values: me, cells: 4, behind: { cells: 8 } }),
    cards: [s, p(ge), m(`How full`)],
    steps: [
      {
        label: `A table filling up`,
        kind: `Problem`,
        body: [
          `The table in front has four buckets and three keys: cat in 0, fox in 1, dog in 2. It is three-quarters full.`,
          `How full a table is, keys divided by buckets, is its <strong>load factor</strong>. The row behind is a table twice the size, not yet in use.`,
        ],
        state: { key: `h1`, row: [`cat`, `fox`, `dog`, B] },
        facts: _e(3, 4),
      },
      {
        label: `Collisions get likelier`,
        kind: `Problem`,
        body: [
          `Store bee. Its letters add up to 300, and 300 mod 4 is 0: where cat already is.`,
          `With three of four buckets taken, a new key has a three-in-four chance of colliding. Chains lengthen, probes wander, and lookups stop being O(1).`,
        ],
        state: {
          key: `h2`,
          row: [`cat`, `fox`, `dog`, B],
          lit: [`cat`],
          say: { over: 0, text: `bee wants bucket 0 too` },
        },
        facts: _e(3, 4, `Past about 0.7 it is time to grow.`),
        lines: [2, 3],
      },
      {
        label: `Move to a bigger table`,
        kind: `Rehash`,
        body: [
          `So the table grows: twice the buckets. But the keys cannot just be copied across. A key’s bucket depends on the table size, so every one has to be <strong>rehashed</strong>.`,
          `cat: 312 mod 8 = 0. fox: 333 mod 8 = 5. dog: 314 mod 8 = 2. fox has moved from bucket 1 to bucket 5.`,
        ],
        state: {
          key: `h3`,
          after: `h2`,
          row: [B, B, B, B],
          piles: he({ 0: `cat`, 5: `fox`, 2: `dog` }),
          script: [{ hop: `cat` }, { hop: `fox` }, { hop: `dog` }],
        },
        facts: _e(3, 8),
        lines: [6, 7, 8, 9],
      },
      {
        label: `Room again`,
        kind: `Result`,
        body: [
          `Now bee: 300 mod 8 = 4. Bucket 4 is free. The collision has gone, because the same keys are spread over twice as many buckets.`,
        ],
        state: {
          key: `h4`,
          row: [B, B, B, B],
          piles: he({ 0: `cat`, 5: `fox`, 2: `dog`, 4: `bee` }),
          lit: [`bee`],
        },
        facts: _e(4, 8),
        lines: [4],
      },
      {
        label: `Expensive, but rare`,
        kind: `Cost`,
        body: [
          `A resize touches every key, so that one insert costs O(n). But the table doubles each time, so resizes come twice as far apart as the table grows.`,
          `Spread over all the inserts, the extra work averages out to a constant: the insert is O(1) <strong>amortized</strong>. It is the same argument as for a dynamic array.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1) amortized per insert, with an occasional O(n) pause.`,
        },
        state: {
          key: `h5`,
          row: [B, B, B, B],
          piles: he({ 0: `cat`, 5: `fox`, 2: `dog`, 4: `bee` }),
          found: [`cat`, `fox`, `dog`, `bee`],
        },
        facts: _e(4, 8, `Half full: comfortable.`),
      },
    ],
  };
}

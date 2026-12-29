// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonSegmentTrees({ S, Ct, s, p, Et, m, wt, Dt, Tt }) {
  return {
    id: `segment-trees`,
    title: `Segment Trees`,
    createScene: (e) => S(e, { labels: Ct, spread: [192.5, 96.25] }),
    cards: [s, p(Et), m(`Work done`)],
    steps: [
      {
        label: `Range sums that keep changing`,
        kind: `Problem`,
        body: [
          `Prefix sums answer “what do cells i to j add up to?” instantly. But change one value and every total after it is wrong: an update costs O(n).`,
          `When the data keeps changing, something else is needed. Start with the array itself: 2, 5, 1, 4.`,
        ],
        state: { tree: wt },
        facts: Dt([2, 5, 1, 4], `–`),
      },
      {
        label: `Sums of pairs, then pairs of pairs`,
        kind: `Build`,
        body: [
          `Above each pair of cells put their sum: 7 and 5. Above those, their sum: 12.`,
          `Every node holds the total of the stretch of the array beneath it. This is a <strong>segment tree</strong>.`,
        ],
        state: { tree: Tt },
        facts: Dt([2, 5, 1, 4], 7, `Built once, in O(n).`),
        lines: [1, 2, 3],
      },
      {
        label: `A query takes whole nodes`,
        kind: `Query`,
        body: [
          `What do cells 0 to 2 add up to? Cells 0 and 1 are covered exactly by the node 7, so take it whole. Cell 2 is the leaf 1.`,
          `7 + 1 = 8, from two nodes instead of three cells. On a big array a query never needs more than about two nodes per level.`,
        ],
        state: {
          tree: Tt,
          found: [`left`, `v2`],
          dim: [`v0`, `v1`, `right`, `v3`],
          say: { at: `left`, text: `7 + 1 = 8` },
        },
        facts: Dt([2, 5, 1, 4], 2),
        lines: [5, 6, 7, 8],
      },
      {
        label: `An update starts at a leaf`,
        kind: `Update`,
        body: [`Change cell 1 from 5 to 6. Only one leaf holds that value.`],
        state: {
          tree: { ...Tt, v1: void 0, v1b: `LR` },
          lit: [`v1b`],
          say: { at: `v1b`, text: `was 5` },
        },
        facts: Dt([2, 6, 1, 4], 1),
        lines: [10, 11],
      },
      {
        label: `Then fixes the path above it`,
        kind: `Update`,
        body: [
          `The nodes that include cell 1 are the ones on the way up to the root: 7 becomes 8, and 12 becomes 13.`,
          `Nothing else in the tree covers that cell, so nothing else changes.`,
        ],
        state: {
          tree: {
            top: void 0,
            left: void 0,
            topb: ``,
            leftb: `L`,
            right: `R`,
            v0: `LL`,
            v1b: `LR`,
            v2: `RL`,
            v3: `RR`,
          },
          lit: [`v1b`, `leftb`, `topb`],
        },
        facts: Dt([2, 6, 1, 4], 3),
        lines: [12],
      },
      {
        label: `Quick both ways`,
        kind: `Result`,
        body: [
          `A query and an update each touch a handful of nodes per level, and there are about log n levels.`,
          `Swap the + for “smaller of” or “bigger of” and the same tree answers range minimum or range maximum.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(log n) to query and to update. Prefix sums are O(1) and O(n).`,
        },
        state: {
          tree: {
            topb: ``,
            leftb: `L`,
            right: `R`,
            v0: `LL`,
            v1b: `LR`,
            v2: `RL`,
            v3: `RR`,
          },
          found: [`topb`],
        },
        facts: Dt([2, 6, 1, 4], `–`),
      },
    ],
  };
}

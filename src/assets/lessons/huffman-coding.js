// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonHuffmanCoding({
  S,
  ha,
  _a,
  s,
  p,
  Ca,
  m,
  va,
  ga,
  wa,
  ya,
  ba,
  xa,
  Sa,
}) {
  return {
    id: `huffman-coding`,
    title: `Huffman Coding`,
    createScene: (e) => S(e, { labels: ha, spread: _a }),
    cards: [s, p(Ca), m(`The codes`)],
    steps: [
      {
        label: `Short codes for common letters`,
        kind: `Problem`,
        body: [
          `A message of 13 letters uses only four: A eight times, B three times, C and D once each. Giving every letter a 2-bit code takes 26 bits.`,
          `It would be shorter if A, which is most of the message, had a 1-bit code. The price is longer codes for the rare letters. <strong>Huffman coding</strong> finds the best trade.`,
        ],
        state: { tree: va, marks: ga },
        facts: wa([`00`, `01`, `10`, `11`], 26, `Two bits each.`),
      },
      {
        label: `Join the two rarest`,
        kind: `Step`,
        body: [
          `Find the two smallest counts: C and D, 1 each. Hang them from a new node worth their sum, 2.`,
          `From now on that pair is treated as a single item that appears twice.`,
        ],
        state: {
          tree: ya,
          marks: ga,
          lit: [`c`, `d`],
          found: [`two`],
          say: { at: `two`, text: `1 + 1 = 2` },
        },
        facts: wa(null, `–`),
        lines: [4, 5, 6, 7],
      },
      {
        label: `And again`,
        kind: `Step`,
        body: [
          `Three items are left: A at 8, B at 3 and the pair at 2. The two smallest are B and the pair. Join them under a node worth 5.`,
          `C and D have just sunk a level deeper. Every time something is joined, everything under it gets one bit longer.`,
        ],
        state: {
          tree: ba,
          marks: ga,
          lit: [`b`, `two`],
          found: [`five`],
          say: { at: `five`, text: `3 + 2 = 5` },
        },
        facts: wa(null, `–`),
        lines: [3, 4, 5, 6, 7],
      },
      {
        label: `Until one tree is left`,
        kind: `Step`,
        body: [
          `Two items left, A at 8 and the node at 5. Join them: 13, the length of the whole message. That node is the root.`,
          `A was never one of the two smallest, so it was joined last and sits right under the root.`,
        ],
        state: { tree: xa, marks: ga, lit: [`a`, `five`], found: [`all`] },
        facts: wa(null, `–`),
        lines: [8],
      },
      {
        label: `Read the codes off the branches`,
        kind: `Result`,
        body: [
          `Going left is a 0 and going right is a 1. A letter’s code is the path to it from the root.`,
          `A is 0. B is 10. C is 110 and D is 111. The message takes 8 × 1 + 3 × 2 + 1 × 3 + 1 × 3 = 20 bits, down from 26.`,
        ],
        state: { tree: xa, marks: Sa, found: [`a`, `b`, `c`, `d`] },
        facts: wa(
          [`0`, `10`, `110`, `111`],
          20,
          `Six bits saved on thirteen letters.`,
        ),
        lines: [10, 11, 12],
      },
      {
        label: `No commas needed`,
        kind: `Decoding`,
        body: [
          `Letters only ever sit at the ends of branches, so no code is the beginning of another. To decode, start at the root and follow the bits until you land on a letter: 1, 1, 0 is C. Then start again at the root.`,
          `Always joining the two rarest is a greedy rule, and here greedy is provably the best possible.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n log n) with a min-heap. It is the last stage of ZIP, JPEG and MP3.`,
        },
        state: {
          tree: xa,
          marks: Sa,
          walk: [`all`, `five`, `two`, `c`],
          found: [`c`],
        },
        facts: wa([`0`, `10`, `110`, `111`], 20),
      },
    ],
  };
}

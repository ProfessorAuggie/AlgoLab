// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonBitsAndMasks({
  y,
  is,
  ns,
  s,
  p,
  cs,
  m,
  as,
  os,
  ls,
}) {
  return {
    id: `bits-and-masks`,
    title: `Bits & Masks`,
    createScene: (e) =>
      y(e, { values: is, cells: 8, face: ns, behind: { cells: 8, face: ns } }),
    cards: [s, p(cs), m(`The byte`)],
    steps: [
      {
        label: `A number is a row of switches`,
        kind: `Concept`,
        body: [
          `Inside the machine every number is a row of <strong>bits</strong>: switches that are on or off. Each is worth twice the one to its right: 1, 2, 4, 8 and so on.`,
          `A block means the bit is on. Here that is 32, 8, 4 and 1, so this byte holds 45. The empty row behind is for a second number.`,
        ],
        state: {
          key: `b1`,
          row: as(32, 8, 4, 1),
          piles: os(),
          say: { over: 2, text: `32 + 8 + 4 + 1 = 45` },
        },
        facts: ls(45, null, `–`, 45),
      },
      {
        label: `A mask points at one bit`,
        kind: `Test`,
        body: [
          `To ask about a single bit, make a second number with only that bit on: a <strong>mask</strong>.`,
          `<strong>AND</strong> keeps a bit only where both rows have one. The 8 bit is on in both, so something survives: the bit is set.`,
        ],
        state: {
          key: `b2`,
          row: as(32, 8, 4, 1),
          piles: os(8),
          found: [`x8`, `m8`],
          say: { over: 4, text: `on in both` },
        },
        facts: ls(45, 8, `x AND mask`, `not 0: the bit is on`),
        lines: [1, 2, 3],
      },
      {
        label: `OR switches a bit on`,
        kind: `Set`,
        body: [
          `Now a mask with only the 64 bit. <strong>OR</strong> gives a 1 wherever either row has one.`,
          `The 64 bit comes on and nothing else is touched. 45 becomes 109.`,
        ],
        state: {
          key: `b3`,
          row: as(64, 32, 8, 4, 1),
          piles: os(64),
          lit: [`x64`, `m64`],
          say: { over: 1, text: `45 + 64 = 109` },
        },
        facts: ls(45, 64, `x OR mask`, 109),
        lines: [5, 6],
      },
      {
        label: `AND with the opposite switches it off`,
        kind: `Clear`,
        body: [
          `To switch the 4 bit off, the mask is turned inside out: every bit on <em>except</em> the 4. Then AND.`,
          `Every block in front has one behind it apart from the 4, so that is the only one to go. 109 becomes 105.`,
        ],
        state: {
          key: `b4`,
          row: as(64, 32, 8, 1),
          piles: os(128, 64, 32, 16, 8, 2, 1),
          say: { over: 5, text: `109 − 4 = 105` },
        },
        facts: ls(109, 251, `x AND mask`, 105, void 0, !0),
        lines: [8, 9],
      },
      {
        label: `XOR flips`,
        kind: `Toggle`,
        body: [
          `<strong>XOR</strong> gives a 1 where the two rows differ. Wherever the mask has a 1, the bit in front turns over.`,
          `This mask has the 2 and the 1. The 2 bit comes on, the 1 bit goes off. 105 becomes 106.`,
        ],
        state: {
          key: `b5`,
          row: as(64, 32, 8, 2),
          piles: os(2, 1),
          lit: [`x2`, `m2`, `m1`],
          say: { over: 6, text: `both flipped` },
        },
        facts: ls(105, 3, `x XOR mask`, 106),
        lines: [11, 12],
      },
      {
        label: `Eight answers in a byte`,
        kind: `Result`,
        body: [
          `Each of these is a single machine instruction, and takes the same time whatever the number.`,
          `That makes bits ideal for flags: file permissions, feature switches, which keys are held down. One 64-bit number holds sixty-four yes-or-no answers.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1) for every operation here.`,
        },
        state: { key: `b6`, row: as(64, 32, 8, 2), piles: os() },
        facts: ls(106, null, `–`, 106),
      },
    ],
  };
}

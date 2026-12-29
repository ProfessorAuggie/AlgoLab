// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMemory({ Wt, Gt, q, J, Kt, Y, qt }) {
  return {
    id: `memory`,
    title: `Memory & Pointers`,
    createScene: (e) => Wt(e, Gt),
    cards: [q, J(Kt), Y(`Who holds what`)],
    steps: [
      {
        label: `Numbered cells`,
        kind: `Concept`,
        body: [
          `A computer’s memory is one long row of cells. Every cell has a number, its <strong>address</strong>, and can hold one value.`,
          `Here are seven of them, at addresses 100 to 106. Real memory has billions.`,
        ],
        note: {
          title: `Picture it`,
          text: `A street of houses. The address tells you where; the house holds what.`,
        },
        state: { sweep: !0 },
        facts: qt([], `Nothing is stored yet.`),
      },
      {
        label: `A variable is a named cell`,
        kind: `Store`,
        body: [
          `Writing <strong>x ← 42</strong> picks a free cell, puts 42 in it, and remembers that <em>x</em> means that cell.`,
          `You say x; the computer goes to address 102.`,
        ],
        note: {
          title: `Notice`,
          text: `The name is for you. The machine only ever uses the address.`,
        },
        state: { blocks: [`v42`], names: [`x`] },
        facts: qt([[`x`, `at 102`, `42`, !0]]),
        lines: [1],
      },
      {
        label: `A pointer holds an address`,
        kind: `Point`,
        body: [
          `A cell can hold any number, and an address is a number. So a cell can hold the address of another cell.`,
          `That is a <strong>pointer</strong>. Here <em>p</em> lives at 105 and holds 102: it points at x.`,
        ],
        note: {
          title: `Read it as`,
          text: `“p knows where x is,” not “p is 42.”`,
        },
        state: { blocks: [`v42`, `p102`], names: [`x`, `p`], arrows: [`p`] },
        facts: qt([
          [`x`, `at 102`, `42`],
          [`p`, `at 105`, `102`, !0],
        ]),
        lines: [2],
      },
      {
        label: `Follow the pointer`,
        kind: `Read`,
        body: [
          `To use a pointer you <strong>follow</strong> it: read the address it holds, go to that cell, and take what is there.`,
          `Following p leads to cell 102, which holds 42.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `One extra hop. This is the hop a linked list makes for every node.`,
        },
        state: {
          blocks: [`v42`, `p102`],
          names: [`x`, `p`],
          arrows: [`p`],
          follow: `p`,
          lit: 2,
          say: `value at p → 42`,
        },
        facts: qt([
          [`x`, `at 102`, `42`, !0],
          [`p`, `at 105`, `102`],
        ]),
        lines: [3],
      },
      {
        label: `Write through it`,
        kind: `Write`,
        body: [
          `You can also store through a pointer. Putting 7 “at p” goes to cell 102 and replaces what is there.`,
          `Nobody mentioned x, but x is now 7. It is the same cell.`,
        ],
        note: {
          title: `Watch out`,
          icon: `alert`,
          text: `This is how one part of a program changes data another part thought was its own.`,
        },
        state: {
          blocks: [`v7`, `p102`],
          names: [`x`, `p`],
          arrows: [`p`],
          follow: `p`,
          lit: 2,
          say: `x is now 7`,
        },
        facts: qt([
          [`x`, `at 102`, `7`, !0],
          [`p`, `at 105`, `102`],
        ]),
        lines: [4],
      },
      {
        label: `Two pointers, one cell`,
        kind: `Copy`,
        body: [
          `Copying a pointer copies the <em>address</em>, not the thing it points at. <strong>q ← p</strong> gives q the number 102 too.`,
          `Now p and q both lead to the same cell. Change it through either and both see the change.`,
        ],
        state: {
          blocks: [`v7`, `p102`, `q102`],
          names: [`x`, `p`, `q`],
          arrows: [`p`, `q`],
        },
        facts: qt([
          [`x`, `at 102`, `7`],
          [`p`, `at 105`, `102`],
          [`q`, `at 100`, `102`, !0],
        ]),
        lines: [5],
      },
      {
        label: `Pointing at nothing`,
        kind: `Null`,
        body: [
          `A pointer does not have to point anywhere. A special value, usually called <strong>null</strong>, means “nothing”.`,
          `p is now null. q still points at x, and x is untouched.`,
        ],
        note: {
          title: `Watch out`,
          icon: `alert`,
          text: `Following a null pointer is an error. It is what ends a linked list.`,
        },
        state: {
          blocks: [`v7`, `pNull`, `q102`],
          names: [`x`, `p`, `q`],
          arrows: [`q`],
        },
        facts: qt([
          [`x`, `at 102`, `7`],
          [`p`, `at 105`, `null`, !0],
          [`q`, `at 100`, `102`],
        ]),
        lines: [6],
      },
    ],
  };
}

// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonQueues({ us, fs, q, J, ds }) {
  return {
    id: `queues`,
    title: `Queues`,
    createScene: (e) => us(e, fs),
    cards: [
      q,
      J(`
enqueue(x):
    put x at the rear

dequeue():
    if the queue is empty: error
    take the front item off
    return it

front():
    return the front item, leaving it there
`),
      ds,
    ],
    steps: [
      {
        label: `What is a queue?`,
        kind: `Concept`,
        body: [
          `A queue is a line. You join at the back and you leave from the front, and nobody jumps ahead.`,
          `So the first item in is the first one out: <strong>FIFO</strong>, first in, first out.`,
        ],
        note: {
          title: `Picture it`,
          text: `The line at a checkout. Whoever has waited longest is served next.`,
        },
        state: { line: [`q10`, `q20`, `q30`], inbox: `q40` },
        order: { joined: [`10`, `20`, `30`], left: [] },
      },
      {
        label: `Enqueue`,
        kind: `Operation`,
        body: [
          `<strong>enqueue(x)</strong> adds a new item at the <strong>rear</strong>. Here 40 leaves the input tray and joins the back of the line.`,
          `Nobody already waiting has to move.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1): one step, however long the line is.`,
        },
        state: { line: [`q10`, `q20`, `q30`, `q40`] },
        order: { joined: [`10`, `20`, `30`, `40`], left: [] },
        lines: [1, 2],
      },
      {
        label: `Front`,
        kind: `Operation`,
        body: [
          `<strong>front()</strong> tells you who is next without taking them out of the line. You will also see it called <em>peek</em>.`,
          `The queue is exactly as it was afterwards.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(1): the front is always in the same place.`,
        },
        state: {
          line: [`q10`, `q20`, `q30`, `q40`],
          peek: !0,
          say: { front: `front() → 10` },
        },
        order: { joined: [`10`, `20`, `30`, `40`], left: [] },
        lines: [9, 10],
      },
      {
        label: `Dequeue`,
        kind: `Operation`,
        body: [
          `<strong>dequeue()</strong> removes the item at the <strong>front</strong> and hands it back. 10 has waited longest, so 10 goes.`,
          `Everyone behind moves up one place, and 20 is now at the front.`,
        ],
        note: {
          title: `Watch out`,
          icon: `alert`,
          text: `Dequeuing from an empty queue is an error.`,
        },
        state: {
          line: [`q20`, `q30`, `q40`],
          out: `q10`,
          say: { out: `dequeue() → 10` },
        },
        order: { joined: [`10`, `20`, `30`, `40`], left: [`10`] },
        lines: [4, 5, 6, 7],
      },
      {
        label: `First in, first out`,
        kind: `Idea`,
        body: [
          `Dequeue again and 20 comes out. They joined as 10, 20, 30, 40 and they are leaving as 10, 20, …`,
          `A queue gives things back in exactly the order they arrived. A stack gives them back in reverse.`,
        ],
        note: {
          title: `Notice`,
          text: `You add at one end and remove at the other. A stack does both at the same end.`,
        },
        state: {
          line: [`q30`, `q40`],
          out: `q20`,
          say: { out: `dequeue() → 20` },
        },
        order: { joined: [`10`, `20`, `30`, `40`], left: [`10`, `20`] },
        lines: [4, 5, 6, 7],
      },
      {
        label: `Where you meet them`,
        kind: `In practice`,
        body: [
          `Whenever work arrives faster than it can be done, it waits in a queue. Send three files to a printer and they come out in the order you sent them.`,
          `Requests to a web server, keys you have typed, messages between programs: all queued.`,
        ],
        note: {
          title: `By the way`,
          text: `Exploring a maze level by level, or a graph breadth-first, also runs on a queue.`,
        },
        state: { line: [`j1`, `j2`, `j3`], cascade: !0 },
        order: { joined: [`doc`, `photo`, `pdf`], left: [] },
      },
    ],
  };
}

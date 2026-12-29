// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonPVsNp({
  U,
  As,
  js,
  s,
  p,
  Ps,
  m,
  Fs,
  Ms,
  Ns,
  Is,
}) {
  return {
    id: `p-vs-np`,
    title: `P vs NP`,
    createScene: (e) => U(e, { nodes: As, edges: js }),
    cards: [s, p(Ps), m(`The round`)],
    steps: [
      {
        label: `A delivery round`,
        kind: `Problem`,
        body: [
          `A van leaves A, has to call at every town once, and come home. Which order makes the cheapest round trip?`,
          `It sounds like a shortest-path problem, and those were easy. This one is the <strong>travelling salesman problem</strong>, and it is not.`,
        ],
        state: {},
        facts: Fs([], `–`),
      },
      {
        label: `Checking an answer is quick`,
        kind: `Check`,
        body: [
          `Someone hands you a route: A, D, B, C and home. Is it a round trip costing 21 or less? Follow it and add up: 3 + 2 + 7 + 9 = 21. Yes.`,
          `One pass along the route settles it. Checking a proposed answer is fast however many towns there are.`,
        ],
        state: {
          lit: Ms,
          hot: [`d-a`, `b-d`, `b-c`, `a-c`],
          cold: [`a-b`, `c-d`],
          tour: [
            { to: `a` },
            { to: `d`, from: `a` },
            { to: `b`, from: `d` },
            { to: `c`, from: `b` },
            { to: `a`, from: `c` },
          ],
          say: { at: `a`, text: `total 21` },
        },
        facts: Fs([`A`, `D`, `B`, `C`, `A`], 21),
        lines: [1, 2, 3],
      },
      {
        label: `Finding the best is not`,
        kind: `Search`,
        body: [
          `That route went to the nearest town each time, and it is not the best. Round the outside, A, B, C, D and home, costs 4 + 7 + 6 + 3 = 20.`,
          `How do you know 20 cannot be beaten? Only by ruling out every other order. Every known method that guarantees the best answer takes time that explodes as towns are added.`,
        ],
        state: {
          found: Ms,
          hot: Ns,
          cold: [`a-c`, `b-d`],
          say: { at: `c`, text: `total 20` },
        },
        facts: Fs([`A`, `B`, `C`, `D`, `A`], 20),
        lines: [5, 6, 7, 8, 9, 10],
      },
      {
        label: `The count explodes`,
        kind: `Scale`,
        body: [
          `Four towns have only 3 different round trips. Each extra town multiplies the count: 12 for five towns, 181,440 for ten.`,
          `At twenty towns there are sixty million billion. A machine checking a billion routes a second would need about two years. At thirty towns, far longer than the age of the universe.`,
        ],
        state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] },
        facts: Is(`(n − 1)! ÷ 2 round trips for n towns.`),
      },
      {
        label: `P and NP`,
        kind: `Concept`,
        body: [
          `<strong>P</strong> is the class of problems that can be <em>solved</em> in polynomial time: n, n², n³. Sorting, shortest paths, spanning trees: almost everything in this course.`,
          `<strong>NP</strong> is the class whose answers can be <em>checked</em> in polynomial time. “Is there a round trip costing 20 or less?” is in NP. Everything in P is in NP too. Whether the two classes are really the same, whether quick to check always means quick to solve, is the most famous open question in computing.`,
        ],
        note: {
          title: `Unsolved`,
          icon: `alert`,
          text: `Almost everyone believes P ≠ NP. No one has proved it. There is a million-dollar prize.`,
        },
        state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] },
        facts: Is(),
      },
      {
        label: `Knowing when to stop looking`,
        kind: `In practice`,
        body: [
          `The hardest problems in NP are called <strong>NP-complete</strong>: a fast method for any one of them would give a fast method for all. This round trip question is one. So are timetabling, packing, colouring a map, and Sudoku on large grids.`,
          `When a problem turns out to be one of these, stop hunting for a fast exact algorithm. Use backtracking or dynamic programming if the input is small, or settle for a method that gets close to the best quickly.`,
        ],
        note: {
          title: `Good to know`,
          text: `The knapsack table from earlier is fast only while the capacity is a small number.`,
        },
        state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] },
        facts: Is(),
      },
    ],
  };
}

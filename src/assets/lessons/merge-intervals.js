// Adapted from the Algo Lab browser build. See NOTICE.md for provenance.
export default function lessonMergeIntervals({
  ci,
  q,
  J,
  fi,
  Y,
  di,
  pi,
  ui,
  li,
}) {
  return {
    id: `merge-intervals`,
    title: `Merge Intervals`,
    createScene: (e) =>
      ci(e, {
        rows: 4,
        cols: 8,
        across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`],
        down: [`A`, `B`, `C`, `merged`],
      }),
    cards: [q, J(fi), Y(`On the timeline`)],
    steps: [
      {
        label: `Overlapping stretches`,
        kind: `Problem`,
        body: [
          `Three bookings on a timeline. Each row is one booking; the blocks are the hours it covers. Some overlap.`,
          `Combine any that overlap, so that what is left is a list of separate busy stretches. Calendars, memory allocators and genome tools all need this.`,
        ],
        state: { values: di },
        facts: pi([]),
      },
      {
        label: `Sort by start`,
        kind: `Setup`,
        body: [
          `Put the intervals in order of where they begin. These already are: 0, 1, 6.`,
          `Sorted this way, anything that overlaps an interval must come straight after it. One pass will be enough.`,
        ],
        state: { values: di, lit: [`0,0`, `1,1`, `2,6`] },
        facts: pi([]),
        lines: [2],
      },
      {
        label: `Start a run`,
        kind: `Step`,
        body: [`Begin the result with the first interval: a run from 0 to 2.`],
        state: { values: { ...di, ...ui(3, 0, 2, `1`) }, lit: li(0, 0, 2) },
        facts: pi([`0–2`]),
        lines: [3],
      },
      {
        label: `It overlaps: stretch`,
        kind: `Step`,
        body: [
          `B starts at 1. The run does not end until 2, so they overlap. Stretch the run to wherever B ends: 4.`,
          `Only two numbers were compared: B’s start and the run’s end.`,
        ],
        state: {
          values: { ...di, ...ui(3, 0, 4, `1`) },
          lit: li(1, 1, 4),
          say: { at: `1,1`, text: `starts inside the run` },
        },
        facts: pi([`0–4`]),
        lines: [5, 6],
      },
      {
        label: `A gap: start again`,
        kind: `Step`,
        body: [
          `C starts at 6, after the run has ended at 4. There is a gap, so the run is finished. Keep it, and start a new one at C.`,
        ],
        state: {
          values: { ...di, ...ui(3, 0, 4, `1`), ...ui(3, 6, 7, `2`) },
          lit: li(2, 6, 7),
          say: { at: `2,6`, text: `starts after it ended` },
        },
        facts: pi([`0–4`, `6–7`]),
        lines: [7, 8],
      },
      {
        label: `Two stretches`,
        kind: `Result`,
        body: [
          `Three bookings became two busy stretches. Each interval was looked at once, after sorting.`,
          `Sorting first is what makes it easy. Without it, every interval would have to be checked against every other.`,
        ],
        note: {
          title: `Cost`,
          icon: `bolt`,
          text: `O(n log n) for the sort, then O(n) for the pass.`,
        },
        state: {
          values: { ...di, ...ui(3, 0, 4, `1`), ...ui(3, 6, 7, `2`) },
          found: [...li(3, 0, 4), ...li(3, 6, 7)],
        },
        facts: pi([`0–4`, `6–7`]),
        lines: [9],
      },
    ],
  };
}

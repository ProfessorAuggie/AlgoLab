// Small chapter illustrations share the same ink and hatching as the sorting scene.
export const illustrationDefs = `<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <defs>
    <pattern id="lab-lines" width="5" height="5" patternUnits="userSpaceOnUse">
      <path d="M-1 1l2-2M0 5l5-5M4 6l2-2" stroke="var(--art-outline)" opacity=".56" stroke-width="1"/>
    </pattern>
    <pattern id="lab-fine-lines" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
      <path d="M0 3.5L3.5 0" stroke="var(--art-outline)" opacity=".6" stroke-width=".85"/>
    </pattern>
  </defs>
</svg>`;

const paint = (accent) => (accent ? "is-accent" : "");
function block(x, y, w, h, accent = false, label = "") {
  const d = w * 0.4;
  return `<g class="${paint(accent)}" transform="translate(${x} ${y - h})">
    <path d="M-${w} 0v${h}l${w} ${d} ${w} -${d}v-${h}" fill="var(--face)"/>
    <path d="M-${w} 0v${h}l${w} ${d}v-${h}" fill="var(--side)"/>
    <path d="M-${w} 0v${h}l${w} ${d}v-${h}" fill="url(#lab-fine-lines)"/>
    <path d="M-${w} 0L0 -${d} ${w} 0 0 ${d}Z" fill="var(--top)"/>
    ${label ? `<text fill="var(--art-outline)" stroke="none" text-anchor="middle" font-size="15" transform="translate(${w / 2} ${d / 2 + h / 2 + 5}) skewY(-21.8)">${label}</text>` : ""}
  </g>`;
}

const line = (d, dashed = false) =>
  `<path fill="none" d="${d}" ${dashed ? 'stroke-dasharray="3 5"' : ""}/>`;
const node = (x, y, accent = false, r = 10) => `<g class="${paint(accent)}">
  <circle cx="${x + 1}" cy="${y + 3}" r="${r}" fill="var(--side)"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="var(--face)"/></g>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const tiles = (width, level = 0) =>
  repeat(3, (i) =>
    repeat(3, (j) =>
      block(
        90 + (i - j) * width,
        46 + (i + j) * width * 0.4 - level * 18,
        width,
        level === 0 ? 9 : 17,
        (i === j || i + j === 3) !== (level === 1),
      ),
    ),
  );
function coin(x, y, accent) {
  return `<g class="${paint(accent)}" transform="translate(${x} ${y})">
    <path d="M-21 0v9a21 8 0 0 0 42 0V0" fill="var(--face)"/>
    <ellipse rx="21" ry="8" fill="var(--top)"/>
    <ellipse rx="13" ry="4.5" fill="none" stroke-width="1"/>
  </g>`;
}

const scenes = [
  // Foundations
  () =>
    block(90, 54, 27, 25) +
    block(63, 65, 27, 25) +
    block(117, 65, 27, 25) +
    block(90, 76, 27, 25) +
    block(90, 39, 27, 25, true),
  // Arrays & Strings
  () =>
    repeat(5, (i) =>
      block(140 - i * 25, 45 + i * 10 - (i === 2 ? 9 : 0), 23, 25, i === 2),
    ),
  // Linked Lists
  () =>
    line("M48 62l18-7m-8-4 8 4-4 8M111 38l18-7m-8-4 8 4-4 8") +
    block(30, 83, 20, 21) +
    block(90, 60, 20, 21, true) +
    block(150, 37, 20, 21),
  // Stacks & Queues
  () => repeat(3, (i) => block(90, 77 - i * 24, 39, 11, i === 2)),
  // Hashing
  () =>
    repeat(3, (i) => block(124 - i * 28, 63 + i * 11, 26, 22, i === 1)) +
    line(
      "M40 28L65 49m-10-1 10 1-1-10M82 15l14 21m-10-3 10 3 2-9M128 12l-5 14m-4-8 4 8 8-4",
    ) +
    node(39, 27, false, 7) +
    node(82, 15, true, 7) +
    node(128, 12, false, 7),
  // Trees
  () =>
    line("M31 79 56 47 90 16 124 47 149 79M56 47 79 79M124 47 105 79") +
    node(90, 16, true) +
    node(56, 47) +
    node(124, 47) +
    node(31, 79) +
    node(79, 79, true) +
    node(105, 79) +
    node(149, 79),
  // Heaps
  () =>
    repeat(3, (i) => block(123 - 33 * i, 68 + i * 6, 24, 22)) +
    block(105, 51, 24, 22) +
    block(74, 56, 24, 22) +
    block(90, 34, 24, 22, true),
  // Graphs
  () =>
    line("M29 42 82 15 146 36 118 79 52 77Z M29 42 118 79 82 15 52 77 146 36") +
    node(29, 42, true) +
    node(82, 15) +
    node(146, 36) +
    node(118, 79, true) +
    node(52, 77),
  // Sorting & Searching
  () =>
    repeat(5, (i) =>
      block(138 - 24 * i, 64 + i * 6, 19, 52 - i * 10, i === 0 || i === 1),
    ),
  // Greedy Algorithms
  () =>
    repeat(3, (i) => coin(53, 63 - i * 11, false)) +
    repeat(5, (i) => coin(94, 62 - i * 11, i > 2)) +
    coin(131, 75, true),
  // Backtracking
  () =>
    line("M90 16 50 50 25 79M50 50 74 79M90 16 130 50 154 79", true) +
    line("M90 16 130 50 108 79M65 71l17 17m0-17L65 88") +
    node(90, 16) +
    node(50, 50) +
    node(130, 50, true) +
    node(25, 79) +
    node(108, 79, true) +
    node(154, 79),
  // Dynamic Programming
  () => tiles(23),
  // Bits
  () =>
    repeat(4, (i) =>
      block(135 - i * 30, 46 + i * 12, 27, 29, i === 1, "1011"[i]),
    ),
  // Hard Problems
  () =>
    `<g transform="translate(0 13)">${tiles(18) + tiles(18, 1) + tiles(18, 2)}</g>`,
];

export function chapterArt(i) {
  return `<svg class="home-art" viewBox="0 0 180 100" aria-hidden="true" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" dir="ltr">${scenes[i]()}</svg>`;
}

// A small orthographic model for the chapter illustrations. The palette keeps
// the paper faces bright on both themes, with theme-aware wires in open space.
const ink = '#18234a'
const wire = 'var(--ink,#18234a)'
const mint = 'var(--mint,#008479)'
const paper = ['#fff', '#eef0ff', '#c6cbef']
const violet = ['#afacff', '#746fed', '#5349cc']
const sea = ['#96f6e1', '#44d5bd', '#169d94']
const line = (d, stroke = wire, width = 2) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`
const face = (d, fill) => `<path d="${d}Z" fill="${fill}"/>`
const point = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const draw = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('')
const round = x => Math.round(x * 10) / 10

// A prism starts at the back corner of its lid. Hatch marks are inset on
// the shaded face so the icons need no shared clip paths or document IDs.
function brick(x, y, width, height, paint = paper, depth = width) {
  const [top, front, side] = paint
  const u = round(width * .4), v = round(depth * .4)
  const right = width - depth, low = round(u + v)
  let marks = ''
  for (let k = 4; k < height + depth; k += 4) {
    const a = Math.max(0, k - height), b = Math.min(depth, k)
    marks += `M${a} ${k-a}L${b} ${k-b}`
  }
  return `<g transform="translate(${x} ${y})">` +
    face(`M0 0L${width} ${u} ${right} ${low} ${-depth} ${v}`, top) +
    face(`M${-depth} ${v}l${width} ${u}v${height}l${-width} ${-u}`, front) +
    face(`M${right} ${low}l${depth} ${-v}v${height}l${-depth} ${v}`, side) +
    `<path transform="matrix(1 -.4 0 1 ${right} ${low})" d="${marks}" opacity=".3" stroke-width=".9"/></g>`
}

function growth() {
  const stairs = draw(4, i => {
    const height = [7,18,33,55][i]
    return brick(45+i*21, round(40+i*8.4-height), 20, height, i===3?violet:paper)
  })
  return stairs + line('M26 29Q58 26 81 7m-12 1 12-1-2 12', mint, 3) +
    point(26,29,4,sea[0])
}

function array() {
  const cells = draw(5, i => {
    const raised = i===1 || i===2
    return brick(35+22*i, round(13+8.8*i-(raised?7:0)), 19, 20, raised?violet:paper)
  })
  return cells + line('M40 56v6l39 15v-6', mint, 3)
}

function list() {
  return line('M46 50l12-9m-8-1 8 1-2 8M102 41l12 9m-2-8 2 8-8 1') +
    brick(28,40,15,19) + brick(80,12,19,21,violet) + brick(132,40,15,19) +
    point(80,27,4,sea[0])
}

function stack() {
  return line('M45 31v6m0 12v5M115 31v6m0 12v5', wire, 1.5) +
    brick(80,49,35,8) + brick(80,32,35,8) + brick(80,8,35,9,violet) +
    line('M129 16v27m-6-6 6 6 6-6', mint, 2.6)
}

function hash() {
  return brick(103,7,24,10) + brick(103,32,24,10,violet) + brick(103,57,24,10) +
    face('M31 29a13 13 0 1 0 12 19h9v8h8v-8h10l7-6-7-6H43A13 13 0 0 0 31 29', sea[0]) +
    point(29,42,5,paper[0])
}

function letters() {
  return draw(3, i => {
    const x = 55+i*29, y = i===1 ? 6 : 29
    return brick(x, y, 30, 32, i===1?violet:paper, 20) +
      `<text transform="matrix(1 .4 0 1 ${x-5} ${y+37})" text-anchor="middle" font-size="20" font-weight="800" stroke="none" fill="${i===1?'#fff':ink}">${'ABC'[i]}</text>`
  })
}

function tree() {
  return line('M80 20 46 43 25 68M46 43l22 25M80 20l34 23 20 25') +
    brick(80,6,16,15,violet) + brick(46,34,13,12) + brick(114,34,13,12) +
    brick(25,62,12,13) + brick(68,62,12,13,sea) + brick(134,62,12,13)
}

function heap() {
  return draw(3, level => draw(3-level, i =>
    brick(42+level*19+i*38,56-level*24,19,17,level===2?violet:paper)))
}

function search() {
  return draw(4, i => brick(34+23*i, 33-i*8, 19, 10+i*12, i===3?violet:paper, 16)) +
    line('M98 56l25 21',ink,10) + line('M98 56l25 21',sea[0],6) +
    `<circle cx="86" cy="45" r="19" fill="#f8ffff" fill-opacity=".6" stroke-width="7"/>`+
    line('M78 42q3-6 9-6','#fff',3)
}

function graph() {
  const nodes = [[27,54],[58,20],[80,47],[123,23],[125,71],[65,76]]
  return line('M27 54 58 20 123 23 125 71 65 76 27 54 80 47 58 20M65 76 80 47 123 23M80 47 125 71') +
    nodes.map(([x,y],i) => {
      const r = i===2 ? 13 : 9, colors = i===2?violet:i===1?sea:paper
      return face(`M${x-r} ${y-4}a${r} 6 0 0 1 ${2*r} 0v8a${r} 6 0 0 1 ${-2*r} 0`,colors[2]) +
        face(`M${x-r} ${y-4}a${r} 6 0 1 1 ${2*r} 0a${r} 6 0 1 1 ${-2*r} 0`,colors[0])
    }).join('')
}

function path() {
  return brick(80,25,61,9) +
    line('M47 52 73 41 95 50 74 59 87 64 117 52',violet[2],3) +
    point(47,52,4,sea[0]) + point(117,52,4,violet[0]) +
    line('M47 51V21M117 51V9') + line('M47 51V38M117 51V40',ink) +
    face('M47 21l17 6-17 6',sea[1]) + face('M117 9l19 6-19 7',violet[1])
}

function choices() {
  return brick(80,58,24,8) + brick(80,12,5,50) +
    face('M75 25 39 11 24 17 39 35 75 49', violet[0]) +
    face('M85 37 121 23 136 29 121 47 85 61', sea[0]) +
    line('M65 33l-23-9m5 7-5-7 7-1M95 45l23-9m-5 7 5-7-7-1',ink,2)
}

function grid() {
  return draw(4, row => draw(4, col => {
    const selected = col===row || col===row+1
    return brick(80+15*(col-row), 19+6*(col+row), 15, 13,
      col+row===6 ? sea : selected ? violet : paper)
  }))
}

function bits() {
  const pins = draw(5, i => line(`M${33+i*14} ${round(47+i*5.6)}l-13 6M${73+i*14} ${round(20+i*5.6)}l13-6`, wire, 3))
  return pins + brick(62,11,81,18,violet,42) + point(61,20,3,sea[0]) +
    `<text transform="matrix(1 .4 -1 .4 75 45)" text-anchor="middle" font-family="monospace" font-size="31" font-weight="800" stroke="none" fill="${ink}">101</text>`
}

const models = {
  curve:growth, series:array, links:list, stack, hash, text:letters, tree,
  heap, order:search, network:graph, path, branch:choices, grid, bits
}

export function miniature(symbol) {
  return `<svg class="miniature" viewBox="0 0 160 92" aria-hidden="true" direction="ltr" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${models[symbol]()}</svg>`
}

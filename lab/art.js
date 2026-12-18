// All drawings are constructed in this module, including the pictograms.
const paths = {
  home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  pulse:'M2 13H7L10 4L14 20L17 10L19 13H22',
  flag:'M5 22V4Q9 1 13 4T21 4V14Q17 17 13 14T5 14',
  file:'M5 3H15L20 8V21H5ZM14 3V9H19M9 13H16M9 17H14',
  chart:'M3 3V21H22M8 17V13M13 17V6M18 17V10',
  search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10 M15 15L21 21',
  globe:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M2 12H22 M12 2Q3 12 12 22Q21 12 12 2Z',
  moon:'M21 14A9 9 0 1 1 10 3A9 9 0 0 0 21 14Z',
  sun:'M17 12A5 5 0 1 1 7 12A5 5 0 0 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5.5 5.5M18.5 18.5L20 20M4 20L5.5 18.5M18.5 5.5L20 4',
  menu:'M3 5H21M3 12H21M3 19H21',
  x:'M5 5L19 19M19 5L5 19',
  right:'M4 12H20M13 5L20 12L13 19',
  left:'M20 12H4M11 5L4 12L11 19',
  down:'M12 4V20M5 13L12 20L19 13',
  chevron:'M9 5L16 12L9 19',
  up:'M6 15L12 9L18 15',
  grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
  list:'M8 5H21M8 12H21M8 19H21M3 5H4M3 12H4M3 19H4',
  check:'M3 12L9 18L21 5',
  play:'M6 3L21 12L6 21Z',
  pause:'M8 5V19M16 5V19',
  reset:'M3 4V10H9M3 10A9 9 0 1 1 5 18',
  print:'M6 8V2H18V8M6 17H2V8H22V17H18M6 13H18V22H6Z',
  code:'M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21',
  layers:'M2 8L12 3L22 8L12 13ZM2 12L12 17L22 12M2 16L12 21L22 16',
  clock:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 6V12L16 14',
  route:'M7 6A2.5 2.5 0 1 1 2 6A2.5 2.5 0 1 1 7 6H16Q22 6 21 10Q21 13 17 13H8Q3 13 4 17Q4 19 8 19H17M14 16L17 19L14 22',
  expand:'M6 9L12 15L18 9',
  info:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 11V16M12 7V7.5'
}
export const icon = (key, n=19) => `<svg width="${n}" height="${n}" aria-hidden="true" viewBox="0 0 24 24" fill="${key==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${key==='pause'?4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
export function escape(text) {
  return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
}
const path = (d,c='currentColor',w=3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const dot = (x,y,r=6,color='currentColor') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const rect = (x,y,w,h,fill,r=5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')

// A different visual metaphor for each group. Coordinates live in a 200 x 96 canvas.
export function motif(key) {
  const a='currentColor', b='var(--tone)', c='var(--strong)', d='var(--tile)'
  const tree = (heap) => path('M40 76L64 46L100 16L136 46L160 76M64 46L87 76M136 46L113 76',b,5)+
    [[100,16],[64,46],[136,46],[40,76],[87,76],[113,76],[160,76]]
    .map(([x,y],i)=>dot(x,y,heap?14-i:10,i===0?c:i<3?a:b)).join('')
  const draw = {
    curve:()=> path('M39 14V78H167',b,3)+path('M48 70C80 70 125 66 152 14',a,5)+path('M48 70Q60 35 157 35',c,4)+dot(149,20,6)+dot(75,46,5,c),
    series:()=>many(6,i=>rect(18+28*i,32,24,32,i===3?a:b))+path('M44 24V17H126V24M84 82L114 72M109 79L114 72L106 71',c,3)+dot(114,48,4,d),
    links:()=>many(3,i=>rect(20+58*i,32,44,34,i===1?a:b,9)+dot(32+58*i,49,4,i===1?d:c)) + path('M52 49H79M73 43L79 49L73 55M110 49H137M131 43L137 49L131 55',c,3),
    stack:()=>many(4,i=>rect(49,69-i*16,86,12,[b,b,a,c][i],4))+path('M146 46V17M139 24L146 17L153 24M33 16V46M26 39L33 46L40 39',c,3),
    hash:()=>many(4,i=>rect(116,10+i*20,43,16,[a,b,b,c][i],3))+many(3,i=>dot(46,21+27*i,8,i===2?c:a))+path('M54 21C84 21 74 78 116 78M54 48C85 48 88 18 116 18M54 75C86 75 84 58 116 58',c,2.5),
    text:()=>many(2,i=>many(6,j=>rect(24+j*26,18+i*31,22,26,j>=i+1&&j<=i+3?i?a:c:b,4)+
      `<text x="${35+26*j}" y="${36+i*31}" font-size="13" font-weight="700" text-anchor="middle" fill="${j>=i+1&&j<=i+3?d:c}">${'ACGTCAG'[i+j]}</text>`)),
    tree:()=>tree(false),heap:()=>tree(true),
    order:()=>[25,48,16,58,31,71,43].map((v,i)=>rect(29+21*i,82-v,14,v,i===5?c:i%2?a:b)).join(''),
    network:()=>path('M36 44L84 13L137 23L167 59L101 78L36 44L137 23L101 78L84 13',b,4)+
      [[36,44],[84,13],[137,23],[101,78],[167,59]].map(([x,y],i)=>dot(x,y,i===2?12:9,i%2?c:a)).join(''),
    path:()=>path('M29 62L57 18L126 16L170 52L129 80L74 66L57 18M126 16L129 80',b,3)+path('M29 62L74 66L126 16L170 52',c,4)+[[29,62],[74,66],[126,16],[170,52]].map(([x,y])=>dot(x,y,9,a)+dot(x,y,4,d)).join(''),
    branch:()=>path('M38 48H68L97 20H132M68 48L97 76H132M68 48H132',b,5)+path('M38 48H68L97 20H132',a,5)+dot(38,48,10,c)+dot(68,48,7,c)+dot(143,20,12,a)+dot(143,48,9,c)+dot(143,76,9,c),
    grid:()=>many(5,x=>many(3,y=>rect(42+x*24,14+24*y,20,20,[0,1,6,7,8,13,14].includes(x+y*5)?x===4?c:a:b,5))),
    bits:()=>many(6,x=>many(3,y=>rect(34+x*23,15+y*23,18,18,(0x2a7b2>>(y*6+x))&1?a:b,5)))
  }
  return `<svg class="motif" viewBox="0 0 200 96" aria-hidden="true">${draw[key]()}</svg>`
}

// The homepage lets visitors choose a destination. Compute the actual cheapest path.
const vertices = [[52,147],[159,50],[170,224],[280,134],[373,38],[404,227],[509,123]]
const links = [[0,1,4],[0,2,2],[1,2,3],[1,3,6],[1,4,9],[2,3,2],[2,5,8],[3,4,2],[3,5,4],[3,6,9],[4,6,3],[5,6,5]]
const label = i => 'ABCDEFG'[i]
export function shortest(target) {
  const dist = vertices.map(()=>Infinity), prev=[], used=new Set()
  dist[0]=0
  while (!used.has(target)) {
    let current
    dist.forEach((v,i) => { if(!used.has(i) && v < (dist[current] ?? Infinity)) current=i })
    if (current == null) break
    used.add(current)
    for(const [u,v,w] of links) {
      if (u!==current && v!==current) continue
      const next = u===current ? v : u
      if (dist[next]>dist[current]+w) {
        dist[next]=dist[current]+w
        prev[next]=current
      }
    }
  }
  const route=[]
  for(let n=target;n!=null;n=prev[n]) route.unshift(n)
  return {route,cost:dist[target]}
}

export function network(target=6) {
  const {route,cost} = shortest(target)
  const wires = links.map(([a,b,w])=>{
    const [x,y]=vertices[a], [u,v]=vertices[b],m=(x+u)/2,n=(y+v)/2
    const active=route.some((id,i)=>id===a&&route[i+1]===b || id===b&&route[i+1]===a)
    return `<g class="wire ${active?'lit':''}">
      <path d="M${x} ${y}L${u} ${v}"/><circle cx="${m}" cy="${n}" r="12"/>
      <text x="${m}" y="${n+5}">${w}</text></g>`
  }).join('')
  const nodes = vertices.map(([x,y],i)=>`<g transform="translate(${x} ${y})" class="vertex ${route.includes(i)?'lit':''} ${i===target||i===0?'terminal':''}" ${i?`role="button" tabindex="0" data-dest="${i}" aria-pressed="${i===target}" aria-label="A → ${label(i)}"`:''}>
    <circle r="32" class="halo"/><circle r="22"/><text y="7">${label(i)}</text></g>`).join('')
  const line=route.map(i=>vertices[i].join(',')).join(' ')
  return `<svg class="map" viewBox="0 0 564 278" dir="ltr" aria-label="A → ${label(target)} = ${cost}">
    <polyline class="trace" points="${line}" pathLength="1"/>
    ${wires}${nodes}</svg><div class="path-stats" dir="ltr" aria-live="polite">${icon('route',18)}<strong>${route.map(label).join(' → ')}</strong><b>= ${cost}</b></div>`
}

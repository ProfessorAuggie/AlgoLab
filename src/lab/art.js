// All drawings are constructed in this module, including the pictograms.
const paths = {
  lock:'M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM12 15v2',
  account:'M16 8A4 4 0 1 1 8 8A4 4 0 0 1 16 8M4 21V20A7 6 0 0 1 11 14H13A7 6 0 0 1 20 20V21',
  folder:'M2 6Q2 4 4 4H9L11 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18Z',
  library:'M3 4V20M8 4V20M13 4V20M17 4L22 19',
  sheet:'M5 3H14L19 8V21H5ZM14 3V9H19',
  diagonal:'M5 19L18 6M6 6H18V18',
  bulb:'M9 18V16Q5 13 5 9A7 7 0 0 1 19 9Q19 13 15 16V18ZM10 21H14M12 18V11M10 9L12 11L14 9',
  trophy:'M6 3H18V7C18 17 6 17 6 7ZM6 5H2V7Q2 11 7 11M18 5H22V7Q22 11 17 11M12 15V21M7 21H17',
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
export function icon(key, n=19) {
  const label=key==='lock'?'role="img" lang="en" aria-label="Sign in required"':'aria-hidden="true"'
  return `<svg width="${n}" height="${n}" ${label} viewBox="0 0 24 24" fill="${key==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${key==='pause'?4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path ${key==='lock'?'fill="none" ':''}d="${paths[key]}"/></svg>`
}
export function escape(text) {
  return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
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

import { escape } from './art.js'

const states = { '*':'focus', '+':'fixed', '~':'past' }
export function parseRows(data) {
  return data.split('|').map(row => {
    const colon = row.indexOf(':')
    const label = row.slice(0,colon).trim()
    const items = row.slice(colon+1).trim().split(/\s+/).map(raw => {
      const state = raw.length > 1 ? states[raw[0]] : ''
      return { state: state || '', text: state ? raw.slice(1) : raw }
    })
    return { label, items }
  })
}
function vertex(x,y,text,state) {
  return `<g transform="translate(${x} ${y})" class="point ${state}">
    <circle r="19"/><text y="5" font-size="${text.length>2?12:16}">${escape(text)}</text></g>`
}
function tree(items) {
  const pos = [[220,26],[116,87],[324,87],[63,148],[167,148],[271,148],[377,148]]
  const nodes=[], paths=[]
  items.forEach(({text,state},i) => {
    if (text === '_' || !pos[i]) return
    const [x,y] = pos[i]
    if (i) {
      const [a,b] = pos[(i-1)>>1]
      paths.push(`<path class="arc ${state}" d="M${a} ${b}L${x} ${y}"/>`)
    }
    nodes.push(vertex(x,y,text,state))
  })
  return `<svg class="mini-graph" viewBox="0 0 440 178">${paths.join('')}${nodes.join('')}</svg>`
}
function graph(items) {
  const edges = items.map(({text,state})=>{
    const match=text.match(/^([A-Z])([->])([A-Z])(-?\d+)?$/)
    return match && {a:match[1],b:match[3],arrow:match[2]==='>',weight:match[4],state}
  }).filter(Boolean)
  const ids = [...new Set(edges.flatMap(e=>[e.a,e.b]))].sort()
  const points = Object.fromEntries(ids.map((name,i) => {
    const theta=Math.PI*(2*i/ids.length + .5)
    return [name,[220-173*Math.cos(theta),109-81*Math.sin(theta)]]
  }))
  const curves = [], labels=[]
  for (const {a,b,weight,arrow,state} of edges) {
    const [x,y]=points[a], [u,v]=points[b]
    const len=Math.hypot(u-x,v-y) || 1, dx=(u-x)/len, dy=(v-y)/len
    const offset=edges.some(e=>e.a===b && e.b===a)?6:0
    const s=x+dx*19-dy*offset, t=y+dy*19+dx*offset
    const r=u-dx*21-dy*offset, q=v-dy*21+dx*offset
    const rot=Math.atan2(dy,dx)*180/Math.PI
    curves.push(`<g class="arc ${state}"><path d="M${s} ${t}L${r} ${q}"/>${arrow?`<path transform="translate(${r} ${q}) rotate(${rot})" d="M-8 -4L0 0L-8 4"/>`:''}</g>`)
    if(weight) labels.push(`<g class="weight ${state}" transform="translate(${s+(r-s)*.36} ${t+(q-t)*.36})"><circle r="11"/><text y="4">${weight}</text></g>`)
  }
  const circles = ids.map(name=>vertex(...points[name],name,
    edges.some(e=>e.state==='focus' && (e.a===name || e.b===name))?'focus':''))
  return `<svg class="mini-graph" viewBox="0 0 440 218">${curves.join('')}${labels.join('')}${circles.join('')}</svg>`
}

export function diagram(data,id) {
  const rows=parseRows(data)
  const stack = ['stacks','monotonic-stack','balanced-brackets'].includes(id)
  return `<div class="board" dir="ltr" role="img" aria-label="${escape(data)}">`+
    rows.map(({label,items})=>{
      if (label==='Tree' && items.length<=7) return tree(items)
      if (label==='Edges' && items.every(t=>/^[A-Z][->][A-Z]/.test(t.text))) return graph(items)
      const vertical=stack && ['Stack','Trays','Need'].includes(label) && items.length<6
      const chain=/list|chain|path|route/i.test(label) && !items.some(x=>/^[→↔←]$/.test(x.text))
      return `<div class="lane ${vertical?'pile':''} ${chain?'chain':''}">
      <strong>${escape(label)}</strong>
      <div class="slots" style="--count:${items.length}">${items.map(({text,state})=>
        `<span class="cell ${state} ${/^[→↔←]$/.test(text)?'connector':''} ${text.length>=4?'long':''}">${escape(text)}</span>`).join('')}</div></div>`
    }).join('')+'</div>'
}

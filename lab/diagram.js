import { index as lessons } from './course.js'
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

// Scene coordinates are 560 by 360. The anchor of a block is the centre of
// its front face. Only its rear edge projects out from that anchor.
const path = (name,d) => `<path class="${name}" d="${d}"/>`
const rect = (name,x,y,w,h,r=6) =>
  `<rect class="${name}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`
const group = (name,body,transform='') => `<g class="${name}" transform="${transform}">${body}</g>`
const translate = (x,y) => `translate(${x} ${y})`
const dot = (name,x,y,r=3) => `<circle class="${name}" cx="${x}" cy="${y}" r="${r}"/>`
function print(value,x,y,size=22,name='',width=500) {
  const font = Math.min(size, width / (.62 * [...String(value)].length))
  return `<text x="${x}" y="${y+font*.34}" class="${name}" font-size="${font}">${escape(String(value))}</text>`
}
const cell = (item,html) => group('diagram-cell '+item.state,html)
const flag = (label,x,y,w=96,state='') =>
  rect('flag '+state,x-w/2,y-17,w,34,9)+print(label,x,y,19,'label bright',w-12)
const pointer = (x,y) => group('cursor',path('pin','M0 0l-7 -9h14Z M0 -9v-13'),translate(x,y))

function prism({text,state},x,y,w=60,h=49,d=18,angle=-.22,base=false) {
  const left=-w/2, top=-h/2, lift=d*.74
  const flank = `M${left} ${top}l${-d} ${-lift}v${h}l${d} ${lift}Z`
  const lid = `M${left} ${top}l${-d} ${-lift}h${w}l${d} ${lift}Z`
  const face = `M${left} ${top}h${w}v${h}h${-w}Z`
  const outline = path(base?'edge':'flank',flank)+path(base?'platform':'lid',lid)+path(base?'plate':'panel',face)
  const pos = translate(x,y)+` skewY(${Math.atan(angle)*180/Math.PI})`

  let hatch=''
  for (let n=4;n<d+h;n+=5) {
    const a=Math.min(d,n), b=Math.max(0,n-h)
    hatch += `M${left-a} ${top+n-1.74*a}L${left-b} ${top+n-1.74*b} `
  }
  if(base) return group('deck',outline+path('hatch',hatch),pos)
  const empty = !state && ['_','·','.'].includes(text)
  const digit = print(text,0,0,Math.min(29,h*.61),'digit',w-7)
  return group('tile3d '+state+(empty?' empty':''),outline + path('hatch',hatch) + digit,pos)
}

// Secondary registers sit beneath the principal data structure. Keep the
// original ordering and groupings, including repeated values and blanks.
function gauges(rows) {
  const lanes=[]
  for (const {label,items} of rows) {
    const width=items.reduce((s,t)=>s+Math.max(38,t.text.length*14+12),0)
    const size=Math.max(width+16,label.length*12+19,114)
    let lane=lanes.at(-1)
    if(!lane || lane.width+size+12>534) {
      lane={width:0,list:[]}
      lanes.push(lane)
    }
    lane.width+=size+(lane.list.length?12:0)
    lane.list.push({label,items,size,width})
  }
  const height=lanes.length*80
  const svg=lanes.map(({width:total,list},i)=>{
    let x=(560-total)/2
    const y=360-height+i*80+15
    return list.map(({label,items,size,width})=>{
      let html=rect('instrument',x+1,y-12,size-2,70,10)+print(label,x+size/2,y,17,'label')
      let start=x+(size-width)/2
      for(const item of items) {
        const w=Math.max(38,item.text.length*14+12)
        html+=cell(item,rect('readout '+item.state,start+2,y+16,w-4,36,7)+
          print(item.text,start+w/2,y+34,21,'read-value '+item.state,w-7))
        start+=w
      }
      x+=size+12
      return html
    }).join('')
  }).join('')
  return {svg,room:360-height}
}

function strip(items,x,y,step,slant,w,heights,index) {
  const n=items.length, length=step*(n-1)+w+20
  const depth=Math.min(27,step*.34)
  const at=i=>x+(i-(n-1)/2)*step
  let deck=prism({},x,y,length,32,depth+12,slant,true)
  let faces=''
  const indexLine = (item,dx) => {
    const mark=item?.state==='focus'
    const line=mark?rect('bright',dx-15,-12,30,24):''
    return line+print(item.text,dx,0,18,mark?'dark-digit':'bright',26)
  }
  for(let i=n-1;i>=0;i--) {
    const item=items[i], bx=at(i), by=y+(bx-x)*slant
    const h=heights[i]
    const raised=item.state==='focus'?8:0
    const bottom=by-19-raised
    const top=bottom-h-depth*.53
    const shape = prism(item,bx,bottom-h/2,w,h,depth,slant)
    const stripe=path('index-mark '+item.state,`M${bx-w*.32} ${by-17-w*.32*slant}l${w*.64} ${w*.64*slant}`)
    deck+=stripe
    const active=item.state==='focus'?pointer(bx-depth/2,top-7):''
    faces+=cell(item,shape+active)
    const value=index?.items[i]
    const tick=indexLine(value||{text:i},bx-x)
    deck+=group('ticks',value?cell(value,tick):tick,translate(x,y)+` skewY(${Math.atan(slant)*180/Math.PI})`)
  }
  return deck+faces
}

const numericBars=new Set(['simple-sorts','quick-sort','quickselect','merge-sort','counting-radix-sort','heap-sort','longest-increasing-subsequence'])
function sequence(rows,id) {
  const candidates=rows.filter(row=>!['Index','Weight','Size','Rank','Word'].includes(row.label))
  const values=candidates.find(row=>row.items.length>1) || candidates[0] || rows[0]
  const items=values.items, n=items.length
  const index=rows.find(row=>row!==values && row.label==='Index' && row.items.length===n)
  const other=rows.filter(row=>row!==values && row!==index)
  const {svg,room}=gauges(other)
  const pitch=Math.min(n<3?115:90,484/n), w=pitch-7, slant=-.215
  const max=numericBars.has(id)?Math.max(...items.map(t=>Number(t.text)||0)):0
  const h=Math.min(66,Math.max(42,w*.72))
  const heights=items.map(t=>max?36+((Number(t.text)||0)/max)*Math.min(76,room*.245):h)
  const ranged=id==='two-pointers'||id==='sliding-window'
  const x=290, y=room*.52+Math.max(...heights)*.45+(ranged?58:21)
  const deck=strip(items,x,y,pitch,slant,w,heights,index)
  const labelX= Math.max(83,x-(n-1)*pitch/2-7)
  const labelY= Math.max(23,Math.min(45,room*.14))
  const anchorY=y+(labelX-x)*slant-heights[0]-49
  const guide=anchorY>labelY+39?path('guide',`M${labelX} ${labelY+17}V${anchorY}`):''
  const title=flag(values.label,labelX,labelY,Math.max(91,values.label.length*13+20))
  const last=x+(n-1)*pitch/2
  const indexY=y+(last-x)*slant+40
  const indexName=index?path('guide',`M${last} ${indexY-23}v11`)+print(index.label,last,indexY,18,'label'):''
  if(ranged) {
    const slots=items.flatMap((item,i)=>item.state==='focus'||item.state==='fixed'?[i]:[])
    if(slots.length) {
      const left=slots[0],right=slots.at(-1)
      const tip=i=>x+(i-(n-1)/2)*pitch-Math.min(27,pitch*.34)/2
      const a=tip(left),b=tip(right)
      const bar=path('wire focus',`M${a} 61V54H${b}V61`)
      const tags=id==='two-pointers'&&left!==right?
        flag('L',a,33,44,'focus')+flag('R',b,33,44,'focus'):
        flag(values.label,(a+b)/2,33,124,'focus')
      return deck+bar+tags+indexName+svg
    }
  }
  return guide+deck+title+indexName+svg
}

// Each pip stands for one input element. The result and the actual work
// are intentionally separate so equal input lengths can give different hits.
function countExample([input,counts,tests]) {
  if(input.label==='n') {
    const {label,items}=counts
    let plot=flag(label,91,41)+print('O(n)',446,40,25,'read-value focus')
    plot+=path('wire','M84 82V278H492')
    plot+=print(input.label,74,313,21,'label')
    items.forEach((item,i)=>{
      const h=Number(item.text)*11, x=161+i*132
      plot+=cell(item,prism(item,x,273-h/2,79,h,25,-.14))
      const tick=input.items[i]
      plot+=cell(tick,rect('readout '+tick.state,x-26,295,52,36)+
        print(tick.text,x,313,22,'read-value '+tick.state))
    })
    return plot
  }
  const {items}=input
  const deck=strip(items,291,184,101,-.215,92,items.map(()=>67))
  const modules=[counts,tests].map(({label,items:[item]},i)=>{
    const x=i?301:55
    const state=item.state
    let panel=rect('readout '+state,x,264,204,71,12)
    panel+=print(label,x+56,286,19,'label')+print(item.text,x+162,286,25,'read-value '+state)
    for(let k=0;k<items.length;k++) {
      const on=k<Number(item.text)
      panel+=rect(on?(i?'count-work':'count-size'):'count-blank',x+18+k*43,309,38,10,3)
    }
    return cell(item,panel)
  }).join('')
  const leader=path('guide','M102 62V102L129 125')
  const focus=items.findIndex(item=>item.state==='focus')
  let comparison=''
  if(focus>=0) {
    const x=291+(focus-1.5)*101
    const y=184+(x-291)*-.215-115
    const sign=Number(items[focus].text)>0?'>':'≤'
    const cx=focus<2?413:141
    comparison=path('guide',`M${cx} 41H${x-14}V${y-25}`)+
      flag(items[focus].text+' '+sign+' 0',cx,41,114,'focus')
  }
  return (focus<0?leader+flag(input.label,102,44,105):comparison)+deck+modules
}

function queue([line,...other],id) {
  const {room,svg}=gauges(other)
  const x=292, y=room/2+60, slope=-.155
  const chain=group('track',
    group('rollers',[-156,-119,-82,82,119,156].map(cx=>
      dot('bright',cx,0,8)+dot('pin',cx,0,2)).join(''))+
    print(line.label,0,0,19,'bright label'),translate(x,y)+' skewY(-8.81)')
  const positions=line.items.map((item,i)=>x+100*(i-(line.items.length-1)/2))
  let stage=prism({},x,y,359,34,46,slope,true)+chain
  line.items.forEach((item,i)=>{
    const bx=positions[i], by=y+(bx-x)*slope
    stage+=cell(item,prism(item,bx,by-54,89,65,32,slope))
  })
  const both=id==='deques'
  const tipY=room/2-100
  const arrow=both?'↔':'←'
  const ends=[[91,'Head',positions[0]-32],[459,'Tail',positions.at(-1)+4]]
  ends.forEach(([cx,name,anchor],i)=>{
    const target=y+(anchor-x)*slope-116
    const caption=both?(i===0?'Left':'Right'):name
    stage+=flag(caption,cx,tipY,86)+path('guide',`M${cx} ${tipY+17}V${target}H${anchor}`)
    stage+=dot('pin',anchor,target)+print(arrow,i?516:44,i?y-73:y-15,42,'read-value focus')
  })
  return stage+svg
}

function registers(rows) {
  const gap=rows.length===2?209:161
  return rows.map(({label,items:[item]},i)=>{
    const x=280+(i-(rows.length-1)/2)*gap
    const plate=prism({},x+15,244,134,34,36,-.15,true)
    return flag(label,x,91,126)+path('guide',`M${x} 108V135`)+plate+
      cell(item,prism(item,x+15,182,108,80,29,-.15))
  }).join('')
}

function circularBuffer([slots,...other]) {
  const {svg,room}=gauges(other)
  const corners=[[275,47],[445,room/2],[275,room-49],[106,room/2]]
  const links=corners.map(([x,y],i)=>{
    const [u,v]=corners[(i+1)%corners.length]
    const theta=Math.atan2(v-y,u-x)*180/Math.PI
    return path('wire',`M${x} ${y}L${u} ${v}`)+
      group('tip',path('wire','M-10 -6L0 0L-10 6'),translate((x+u)/2,(y+v)/2)+` rotate(${theta})`)
  }).join('')
  const cells=slots.items.map((item,i)=>{
    const [x,y]=corners[i]
    const box=prism(item,x+10,y+5,68,51,21,-.15)
    return cell(item,box+flag(i,x+40,y+23,33,item.state))
  }).join('')
  return links+cells+flag(slots.label,275,room/2,85)+svg
}

// Project a block along two ground axes. The anchor is the lower left
// corner of the numbered face. Clip the hatch to the right parallelogram.
function solid(x,y,w,d,h,item,base=false) {
  const slope=.34, rise=d*slope, drop=w*slope
  const face=path(base?'plate':'panel',`M0 0l${w} ${drop}v-${h}l-${w} -${drop}Z`)
  const roof=path(base?'platform':'lid',`M0 -${h}l${d} -${rise}l${w} ${drop}l-${d} ${rise}Z`)
  const side=path(base?'edge':'flank',`M0 0h${d}v-${h}H0Z`)
  let lines=''
  for(let t=3;t<d+h;t+=4) {
    const a=Math.max(0,t-h), b=Math.min(t,d)
    lines+=`M${a} ${a-t}L${b} ${b-t}`
  }
  const wall=group('wall',side+path('hatch',lines),translate(w,drop)+' skewY(-18.78)')
  const value=group('number',print(item.text,w/2,-h/2,Math.min(24,h*.6),base?'bright':'digit',w-9),'skewY(18.78)')
  return group(base?'deck':'tile3d '+item.state,roof+face+wall+value,translate(x,y))
}

function traySystem([trays,readout]) {
  const empty=trays.items[0].text==='∅'
  const size=empty?0:trays.items.length
  const popped=readout.label==='Popped', peek=readout.label==='Peek'
  const top=trays.items.at(-1)
  const op=empty?'Empty':popped?'Pop':peek?'Peek':'Push'
  const nextY=236-39*size
  const base=(x,y,w,text)=>solid(x,y,w,w,22,{text},true)
  const tray=(item,x,y,w)=>group('parcel '+escape(item.text),solid(x,y,w,w,34,item))
  let s=base(160,251,114,'STACK')+base(15,251,61,'IN')+base(411,288,65,'OUT')
  // The dotted rails mark the next free layer, even on an empty stack.
  s+=path('guide',`M198 225V${nextY-48}l76 -26 76 26V226 M198 ${nextY-48}l76 26 76 -26 M274 ${nextY-22}v35`)
  s+=path('flow', 'M77 202V89Q77 75 91 75H169')+path('pin','M170 75l-10 -5v10Z')
  s+=path('flow','M369 123H463Q476 123 476 136V212')+path('pin','M476 214l-5 -10h10Z')
  s+=flag(op,77,42,92,'focus')
  if(empty) {
    s+=cell(top,flag('∅',274,207,55,'focus'))
  } else {
    trays.items.forEach((item,i)=>{s+=cell(item,tray(item,198,235-i*39,76))})
    const y=nextY+32
    s+=path('wire focus',`M146 ${y}H191`)+path('pin',`M193 ${y}l-9 -5v10Z`)
    s+=flag('top',114,y,64,'focus')
  }
  const item=readout.items[0]
  if(popped) s+=cell(item,tray(item,420,261,56))
  else if(!empty&&!peek) s+=path('guide','M24 225l52 -18 52 18 -52 18Z')
  s+=flag(readout.label,475,43,116)
  const read=print(item.text,475,86,20,'read-value '+item.state,102)
  s+=rect('readout '+item.state,417,67,116,38,8)+(popped?read:cell(item,read))
  return s+flag('LIFO',272,331,90)+print('Size '+size,128,307,18,'label')
}

// Retain the discarded values on a higher, faded row. The original array
// indices stay on the front edge of the platform as the window narrows.
function searchWindow([values,...other]) {
  const {items}=values
  const index=other.find(row=>row.label==='Index')
  const result=other.some(row=>row.label==='Result')
  const low=result?items.findIndex(t=>t.state==='focus'):items.findIndex(t=>t.state!=='past')
  const high=result?low:items.findLastIndex(t=>t.state!=='past')
  const x=i=>62+i*48, y=i=>115+i*48*.34
  let s=solid(35,154,444,65,33,{text:''},true)
  const target=other.find(row=>row.label==='Target')
  const goal=target||parseRows(lessons.get('binary-search').steps[0][2]).find(r=>r.label==='Target')
  const targetBlock=solid(429,74,61,44,43,{text:goal.items[0].text,state:'focus'})
  s+=solid(414,100,76,60,23,{text:goal.label},true)+(target?cell(target.items[0],targetBlock):targetBlock)
  for(let i=0;i<items.length;i++){
    const item=items[i], past=i<low||i>high
    const tick=index?.items[i]
    const number=print(i,x(i),146+i*48*.34,17,'bright')
    s+=tick?cell(tick,number):number
    const lift=past?39:item.state==='focus'?16:0
    const face={text:item.text,state:past?'past':result?'fixed':item.state}
    s+=cell(item,solid(x(i)-4,y(i)-lift,40,32,41,face))
    if(!past&&item.state==='focus') s+=pointer(x(i)+30,y(i)-lift-60)
  }
  for(const i of new Set([low,high])) {
    const label=low===high?'low = high':i===low?'low':'high'
    const px=x(i), py=y(i)+50
    s+=dot('pin',px,py,4)+path('guide',`M${px} ${py}v22`)+flag(label,px,py+39,label.length>5?124:67,'focus')
  }
  const notes=other.filter(r=>r!==index&&r!==target)
  const caption=notes[0]
  if(caption) {
    s+=flag(caption.label,218,34,105)
    caption.items.forEach((item,i)=>{s+=cell(item,flag(item.text,300+i*49,34,42,item.state))})
  }
  return s
}

function stack(rows) {
  const main=rows.find(row=>['Trays','Stack','Need','Calls'].includes(row.label))
  const remaining=rows.filter(row=>row!==main)
  const active=remaining.find(row=>['Popped','Peek','Top','Return'].includes(row.label))
  const {svg,room}=gauges(remaining.filter(r=>r!==active))
  const {items,label}=main
  const x=242, y=room-55, tilt=-.17
  const base=prism({},x,y,211,33,62,tilt,true)
  const lift=Math.min(57,(room-139)/Math.max(3,items.length))
  let result=base+group('tray-caption',print(label,0,0,19,'bright label'),translate(x,y)+' skewY(-9.65)')
  const empty=items[0].text==='∅'
  const count=empty?0:items.length
  const upper=y-20-lift*count
  const rail=Math.max(30,upper-(count?56:125))
  result+=path('guide',`M160 ${y-21}V${rail+30}l-39 -20V${y-40} M324 ${y-49}V${rail+2}l-39 -20L121 ${rail+10}`)
  items.forEach((item,i)=>{
    const by=y-24-lift*(i+.5)
    let tray=prism(item,x,by,160,lift-4,36,tilt)
    if(empty) tray=rect('readout focus',x-43,by-29,86,45)+print('∅',x,by-7,24,'read-value focus')
    const swatch={blue:'#4eaaff',green:'#33d7ac',gold:'#ffd05b',red:'#ff7979'}[item.text]
    if (swatch) tray+=`<circle cx="${x-64}" cy="${by+10}" r="7" fill="${swatch}" stroke="#182341"/>`
    result+=cell(item,tray)
  })
  if (active) {
    const center=room*.43
    const target=upper+(count?lift/2-38:-40)
    result+=path('guide',`M330 ${target}H370V${center}H423`)+dot('pin',330,target)
    result+=flag(active.label,467,center-60,109,'focus')
    result+=cell(active.items[0],prism(active.items[0],478,center+14,105,47,20,tilt))
  } else {
    result+=path('pin',`M342 ${upper-12}h48 M342 ${upper-12}l10 -5v10Z`)
  }
  return group('trays',result,translate(active?0:48,0))+svg
}

function chains(rows,id) {
  const links=rows.filter(row=>row.label==='Chain'||row.items.some(t=>/^[→←↔]$/.test(t.text)))
  if(!links.length) return sequence(rows)
  const {svg,room}=gauges(rows.filter(r=>!links.includes(r)))
  const arrows = links.map(({items,label},k)=>{
    const nodes=items.filter(item=>!/^[→↔←]$/.test(item.text))
    const pointers=items.filter(item=>/^[→↔←]$/.test(item.text))
    const step=Math.min(116,490/nodes.length)
    const width=step*.56, x=i=>290+(i-(nodes.length-1)/2)*step
    const y=i=>(room/links.length)*(k+.58)-(x(i)-290)*.17
    let lane=id==='fast-slow'?'':flag(label,82,k*room/links.length+29)
    if(id==='fast-slow' && rows[2]?.label==='Fast') {
      const [slow,fast]=rows.slice(1).map(row=>nodes.findIndex(t=>t.text===row.items[0].text))
      for(const i of new Set([slow,fast])) {
        if(i<0) continue
        const px=x(i)-6
        const name=slow===fast?'S + F':i===slow?'Slow':'Fast'
        lane+=flag(name,px,34,66,'focus')+path('guide',`M${px} 51V${y(i)-36}`)
      }
    }
    nodes.forEach((item,i)=>{
      const h=Math.min(55,width)
      lane+=cell(item,prism(item,x(i),y(i),width,h,step*.17,-.17))
      if(i>0) {
        const arrow=pointers[i-1]
        const center=x(i)-step*.58
        const glyph=print(arrow?.text||'→',center,(y(i)+y(i-1))/2,Math.min(29,step*.33))
        lane+=arrow?cell(arrow,glyph):glyph
      }
      if(item.state==='focus') lane+=pointer(x(i)-6,y(i)-h/2-step*.13-4)
    })
    return lane
  }).join('')
  return arrows+svg
}

function grid(rows,id) {
  const chips=rows.filter(row=>row.items.length===1)
  const matrix=rows.filter(row=>!chips.includes(row))
  if(matrix.length<2) return sequence(rows,id)
  const {svg,room}=gauges(chips)
  const columns=Math.max(...matrix.map(r=>r.items.length))
  const pitch=Math.min(84,397/columns)
  const rowStep=Math.min(room/(matrix.length+.45),76)
  const w=pitch-6,h=Math.min(50,rowStep*.68),d=Math.min(13,pitch*.16)
  const x0=335-(columns-1)*pitch/2, base=room/2-(matrix.length-1)*rowStep/2+5
  let result=''
  matrix.forEach(({items,label},i)=>{
    const y=base+i*rowStep, tilt=-.066
    const x=x0+9*(i-(matrix.length-1)/2)
    const caption=x-pitch/2-64
    result+=flag(label,caption,y+11,Math.max(70,Math.min(98,label.length*12+20)))
    for(let j=items.length-1;j>=0;j--) {
      const item=items[j], bx=x+j*pitch, by=y+(bx-329)*tilt
      const block=prism(item,bx,by,w,h,d,tilt)
      const crown=id==='n-queens' && item.text==='Q' ?
        path('pin',`M${bx-13} ${by-h/2-2}l-2 -14l9 6l5 -9l6 9l9 -6l-2 12Z`):''
      result+=cell(item,block+crown)
    }
  })
  return result+svg
}

// Explicit topology keeps the same vertex in place between snapshots. Points
// are laid out so that the directed and reverse edges remain unambiguous.
const layouts={
  'graph-representation': {A:[73,36],B:[340,28],C:[186,119],D:[483,104]},
  'breadth-first-search': {A:[59,79],B:[207,18],C:[207,138],D:[361,79],E:[506,56]},
  'depth-first-search': {A:[240,20],B:[59,69],C:[360,88],D:[195,139],E:[500,136]},
  'connected-components': {A:[60,37],B:[244,31],C:[350,13],D:[155,134],E:[476,74],F:[335,140]},
  'cycle-detection': {A:[86,56],B:[306,15],C:[266,140],D:[480,83]},
  'topological-sort': {A:[65,15],B:[65,134],C:[283,15],D:[283,134],E:[495,75]},
  'strongly-connected-components': {A:[56,124],B:[170,21],C:[280,124],D:[390,21],E:[502,124]},
  'shortest-paths': {A:[63,78],B:[274,6],C:[274,156],D:[496,78]},
  'a-star': {A:[60,77],B:[230,6],C:[215,151],D:[495,52],E:[395,155]},
  'bellman-ford': {A:[60,56],B:[174,158],C:[317,28],D:[496,122]},
  'floyd-warshall': {A:[99,142],B:[283,4],C:[470,142]},
  'minimum-spanning-trees': {A:[56,119],B:[173,7],C:[247,154],D:[485,124],E:[387,8]},
  'prims-algorithm': {C:[63,78],A:[274,6],B:[274,156],D:[496,78]}
}
function network(rows,id) {
  const {svg,room}=gauges(rows.slice(1))
  const edges=rows[0].items.map(({text,state})=>{
    const [,a,dir,b,weight]=text.match(/^([A-Z])([->])([A-Z])(-?\d+)?$/)
    return {a,b,state,weight,directed:dir==='>'}
  })
  const positions=layouts[id]||layouts['shortest-paths']
  const points=Object.fromEntries(Object.entries(positions).map(([key,[x,y]])=>[key,[x,48+y*(room-92)/160]]))
  let wires='',labels='',nodes=''
  for(const {a,b,state,weight,directed} of edges) {
    const [x,y]=points[a], [u,v]=points[b]
    const len=Math.hypot(u-x,v-y), dx=(u-x)/len, dy=(v-y)/len
    const offset=edges.some(e=>e.a===b && e.b===a)?15:0
    const s=x-dy*offset, t=y+dx*offset
    const r=u-dy*offset, q=v+dx*offset
    const rot=Math.atan2(dy,dx)*180/Math.PI
    wires+=path('wire '+state,`M${s} ${t}L${r} ${q}`)
    if(state==='focus' && directed) {
      const travel=Math.max(0,len-80)
      wires+=group('signal',dot('pin runner',0,0,4),translate(s+dx*39,t+dy*39)+` rotate(${rot}) scale(${travel/100} 1)`)
    }
    if(directed) {
      const arrow=`M-10 -5L0 0L-10 5`
      wires+=group('tip',path('wire '+state,arrow),translate(r-dx*40,q-dy*40)+` rotate(${rot})`)
    }
    if(weight) {
      const bx=(s+r)/2, by=(t+q)/2
      labels+=dot('weight '+state,bx,by,16)+print(weight,bx,by,19,state==='focus'?'bright':'')
    }
  }
  for(const [name,[x,y]] of Object.entries(points)) {
    const state=edges.some(e=>e.state==='focus' && (e.a===name||e.b===name))?'focus':''
    nodes+=prism({text:name,state},x+5,y+3,48,41,13,-.175)
  }
  return wires+nodes+labels+svg
}

function tree(rows) {
  const {items}=rows[0]
  const {room,svg}=gauges(rows.slice(1))
  const levels=1+Math.floor(Math.log2(items.length))
  const pitch=Math.min(98,(room-87)/Math.max(1,levels-1))
  const pt=i=>{
    const layer=Math.floor(Math.log2(i+1)), scale=2**layer
    return [280+((i+1.5)/scale-1.5)*490,room/2+(layer-(levels-1)*.5)*pitch+3]
  }
  let nodes='',links=''
  items.forEach((item,i)=>{
    if(item.text==='_') return
    const [x,y]=pt(i)
    if(i) {
      const [a,b]=pt((i-1)>>1)
      links+=path('wire '+item.state,`M${a} ${b}L${x} ${y}`)
      if(item.state==='focus') {
        const angle=Math.atan2(y-b,x-a)*180/Math.PI
        links+=group('tip',path('pin','M0 0l-12 -6v12Z'),translate((x+a)/2,(y+b)/2)+` rotate(${angle})`)
      }
    }
    nodes+=prism(item,x+7,y+4,63,48,17,-.18)
  })
  return links+nodes+svg
}

const matrixViews = new Set(['hash-tables','lru-cache','bits-and-masks','bit-tricks','bitsets',
  'matrices','sets-and-maps','maze','n-queens','grid-paths','coin-change','edit-distance',
  'sequences','p-vs-np','rod-cutting','knapsack','memoization','tabulation','fenwick-tree',
  'union-find','huffman-coding','subsets','permutations','sieve-of-eratosthenes','pattern-matching',
  'kmp','interval-scheduling','prefix-sums','euclid-gcd','merge-sorted-lists'])
function scene(rows,id) {
  if(id==='stacks') return traySystem(rows)
  if(id==='binary-search') return searchWindow(rows)
  if(id==='big-o') return countExample(rows)
  if(id==='circular-buffer') return circularBuffer(rows)
  if(id==='queues'||id==='deques') return queue(rows,id)
  if(rows[0].label==='Tree') return tree(rows)
  if(rows[0].label==='Edges') return network(rows,id)
  if(['stacks','recursion','balanced-brackets','monotonic-stack'].includes(id)
    && rows.some(row=>['Trays','Stack','Need','Calls'].includes(row.label))) return stack(rows)
  if(rows.some(row=>row.label==='Chain'||row.items.some(t=>/^[→↔←]$/.test(t.text)))) return chains(rows,id)
  if(rows.every(row=>row.items.length===1)) return registers(rows)
  if(matrixViews.has(id)) return grid(rows,id)
  return sequence(rows,id)
}

export function diagram(data,id) {
  return `<div class="board" dir="ltr" role="img" aria-label="${escape(data)}">
    <svg class="scene" viewBox="0 0 560 360" aria-hidden="true">${scene(parseRows(data),id)}</svg></div>`
}

// Read the previous SVG coordinates before replacing the frame. Match by
// value, reserving stationary duplicates first so repeated keys don't jump.
function blocks(field) {
  return Array.from(field.querySelectorAll('.tile3d'),node=>{
    const {e:x,f:y}=node.transform.baseVal.getItem(0).matrix
    return {node,x,y,value:node.querySelector('.digit').textContent}
  })
}
export function showDiagram(field,data,id,delay) {
  const animate=field.dataset.lesson===id && typeof field.animate==='function'
    && !matchMedia('(prefers-reduced-motion: reduce)').matches
  const previous=animate?blocks(field):[]
  const cursors=animate?Array.from(field.querySelectorAll('.cursor'),node=>
    node.transform.baseVal.getItem(0).matrix):[]
  field.innerHTML=diagram(data,id)
  field.dataset.lesson=id
  if(!animate) return
  const duration=Math.min(610,delay*.82)
  const options={duration,easing:'cubic-bezier(.35,0,.2,1)'}
  field.querySelectorAll('.cursor').forEach((node,i)=>{
    const old=cursors[i]
    if(!old) return
    const pos=node.transform.baseVal.getItem(0).matrix
    node.animate([{translate:`${old.e-pos.e}px ${old.f-pos.f}px`},{translate:'0 0'}],options)
  })
  const current=blocks(field)
  for(const block of current) {
    const i=previous.findIndex(old=>old.value===block.value && old.x===block.x && old.y===block.y)
    if(i<0) continue
    const old=previous.splice(i,1)[0]
    if(!old.node.classList.contains('focus') && block.node.classList.contains('focus')) {
      block.node.animate([{translate:'0 0'},{translate:'0 -8px'},{translate:'0 0'}],options)
    }
    block.still=true
  }
  for(const {node,value,x,y,still} of current) {
    if(still || ['_','·','.','∅'].includes(value)) continue
    const i=previous.findIndex(old=>old.value===value)
    const from=i<0?null:previous.splice(i,1)[0]
    const tray=node.closest('.parcel')
    if(!from && !tray) {
      node.animate([{translate:'0 -24px',opacity:0},{translate:'0 0',opacity:1}],options)
      continue
    }
    const dx=(from?.x??24)-x, dy=(from?.y??222)-y
    // Lift a moving tray clear of the stack. A pair of swapping blocks
    // follows two separate arcs, preserving their identity through a swap.
    const lift=tray?Math.min(105,Math.min(y,dy+y)-64):Math.abs(dx)<2?0:
      dx<0?Math.min(58,y*.45):-18
    node.animate([
      {translate:`${dx}px ${dy}px`},
      {translate:`${dx/2}px ${dy/2-lift}px`},
      {translate:'0 0'}
    ],options)
  }
}

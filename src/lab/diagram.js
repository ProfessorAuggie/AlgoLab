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

const path = (name,d) => `<path class="${name}" d="${d}"/>`
const rect = (name,x,y,w,h,r=6) =>
  `<rect class="${name}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`
const group = (name,body,transform='') => `<g class="${name}" transform="${transform}">${body}</g>`
const translate = (x,y) => `translate(${x} ${y})`
const dot = (name,x,y,r=3) => `<circle class="${name}" cx="${x}" cy="${y}" r="${r}"/>`
function print(value,x,y,size=22,name='',width=500) {
  const font = Math.min(size, Math.max(1,width) / (.62 * Math.max(1,[...String(value)].length)))
  return `<text x="${x}" y="${y+font*.34}" class="${name}" font-size="${font}">${escape(String(value))}</text>`
}
const cell = (item,html) => group('diagram-cell '+item.state,html)
const flag = (label,x,y,w=96,state='') =>
  rect('flag '+state,x-w/2,y-17,w,34,9)+print(label,x,y,19,'label bright',w-12)
// Project a block along two ground axes. The anchor is the lower left
// corner of the numbered face. Clip the hatch to the right parallelogram.
function solid(x,y,w,d,h,item,base=false) {
  const rise=d*slope, drop=w*slope
  const face=path(base?'plate':'panel',`M0 0l${w} ${drop}v-${h}l-${w} -${drop}Z`)
  const roof=path(base?'platform':'lid',`M0 -${h}l${d} -${rise}l${w} ${drop}l-${d} ${rise}Z`)
  const side=path(base?'edge':'flank',`M0 0h${d}v-${h}H0Z`)
  let lines=''
  for(let t=3;t<d+h;t+=5.6) {
    const a=Math.max(0,t-h), b=Math.min(t,d)
    lines+=`M${a} ${t-a-h}L${b} ${t-b-h}`
  }
  const wall=group('wall',side+path('hatch',lines),translate(w,drop)+' skewY(-23.75)')
  const value=group('number',print(item.text,w/2,item.labelY??-h/2,Math.min(item.size??24,h*.6),base?'bright':'digit',w-9),'skewY(23.75)')
  return group(base?'deck':'tile3d '+item.state,roof+face+wall+value,translate(x,y))
}

// A work surface is measured along its two diagonal edges. Its origin is
// the left corner of the top. Increasing the row goes towards the viewer.
const slope=.44
const tile=(item,x,y,w=45,d=w,h=w*.78)=>solid(x-w/2-d/2,y+h/2+(d-w)*slope/2,w,d,h,item)
const deck=(x,y,w,d,label='',h=26)=>solid(x,y+h,w,d,h,{text:label},true)
const slot=(x,y,w,d)=>path('slot',`M${x} ${y}l${w} ${w*slope} ${d} ${-d*slope} ${-w} ${-w*slope}Z`)
const tag=(name,x,y,width,state='')=>flag(name,Math.max(width/2+5,Math.min(555-width/2,x)),y,width,state)
function leader(text,x,y,dy,state='focus',width=Math.max(45,15+text.length*10)) {
  const cx=Math.max(width/2+4,Math.min(556-width/2,x))
  return group('cursor',path('leader',`M0 0V${dy}`)+dot('joint',0,0,4)+
    flag(text,cx-x,dy,width,state),translate(x,y))
}

// Keep supplementary registers on the same surface as the diagram, with
// their labels to the left. Scale wide registers as a whole.
function gauges(rows) {
  if(!rows.length) return {svg:'',room:390}
  const lines=[]
  for(const row of rows) {
    const widths=row.items.map(i=>Math.max(33,i.text.length*10+13))
    const label=Math.max(56,10*row.label.length+15)
    const width=widths.reduce((a,b)=>a+b,label)+10
    if(!lines.length||lines.at(-1).width+width>536) lines.push({width:0,items:[]})
    const line=lines.at(-1)
    line.items.push({...row,labelWidth:label,width,widths})
    line.width+=width
  }
  const room=400-46*lines.length
  const svg=lines.map((line,i)=>{
    const scale=Math.min(1,536/line.width)
    let x=-line.width/2
    const content=line.items.map(({items,label,labelWidth,widths})=>{
      let result=flag(label,x+labelWidth/2,0,labelWidth)
      x+=labelWidth+2
      items.forEach((item,k)=>{
        const w=widths[k]
        result+=cell(item,rect('readout '+item.state,x,-17,w-3,34,5)+
          print(item.text,x+w/2-1,0,18,'read-value '+item.state,w-6))
        x+=w
      })
      x+=8
      return result
    }).join('')
    return group('gauges',content,translate(280,room+19+i*46)+` scale(${scale})`)
  }).join('')
  return {room,svg}
}

function arrayBench(rows,id) {
  const row=rows.find(r=>r.label!=='Index'&&r.items.length>1)||rows[0]
  const items=row.items,n=items.length
  const ticks=rows.find(r=>r!==row&&r.label==='Index'&&r.items.length===n)
  const search=id==='binary-search', queue=id==='queues'||id==='deques'
  const rest=rows.filter(r=>r!==row&&r!==ticks)
  const goal=search?rest.find(r=>r.label==='Target'):null
  const {svg,room}=gauges(rest.filter(r=>r!==goal))
  const capacity=queue?Math.max(4,n):n
  const pitch=Math.min(queue?62:87,(queue?289:search?365:424)/capacity)
  const w=pitch*.79, d=w*.96, height=w*.78
  const length=capacity*pitch+22,depth=d+36
  const x=(560-length-depth)/2+(search?33:0)
  const y=room/2-(length-depth)*slope/2+height*.51
  const origin=x+11+(pitch-w)/2
  const at=i=>origin+i*pitch
  const searchDone=search&&rest.some(r=>r.label==='Result')
  const inWindow=t=>searchDone?t.state==='focus':t.state!=='past'
  const low=items.findIndex(inWindow),high=items.findLastIndex(inWindow)
  let s=deck(x,y,length,depth,queue?id==='queues'?'QUEUE':'DEQUE':'')
  let labels=''
  const focus=[]
  for(let i=0;i<capacity;i++){
    const a=at(i),b=y+(a-x)*slope
    const item=items[i],tick=ticks?.items[i]
    const mark=print(tick?.text??i,0,0,16,'bright',pitch-5)
    if(!queue) {
      const index=group('index',mark,translate(a+w/2,b+w*slope/2+13)+' skewY(23.75)')
      s+=tick?cell(tick,index):index
    }
    s+=slot(a+18,b-18*slope,w,d)
    if(!item) continue
    const selected=item.state==='focus'||tick?.state==='focus'||(id==='two-pointers'&&item.state==='fixed')
    const away=search&&!inWindow(item)
    const offset=away?34:18
    const lift=away?28:selected?7:0
    const face=away?{...item,state:'past'}:searchDone?{...item,state:'fixed'}:
      selected&&!item.state?{...item,state:'focus'}:item
    const bottom=b-offset*slope-lift
    const empty=['·','_','.'].includes(item.text)
    s+=cell(item,empty?(selected?dot('joint',a+18+w,b-8,5):''):solid(a+offset,bottom,w,d,height,face))
    if(selected) focus.push({i,x:a+offset+(w+d)/2,y:empty?b-8:bottom-height})
    if(search&&(i===low||i===high)) {
      const word=low===high?'low = high':i===low?'low':'high'
      labels+=leader(word,a+w/2,b+w*slope/2+16,40,'',word.length>5?112:55)
    }
  }
  if(search) {
    const target=goal||parseRows(lessons.get(id).steps[0][2]).find(r=>r.label==='Target')
    const targetTile=solid(24,y-7,50,39,38,{...target.items[0],state:''})
    s=deck(8,y-6,70,60,'Target',21)+(goal?cell(target.items[0],targetTile):targetTile)+s
    if(focus.length===1) {
      const p=focus[0]
      const mid=rest.some(r=>r.label==='Mid')
      labels+=leader(searchDone?'Found':mid?'mid':row.items[p.i].text,p.x,p.y,-43)
    }
  } else if(queue) {
    const both=id==='deques'
    const end=y+length*slope
    s+=deck(5,y-58,52,52,'OUT',20)+deck(451,end+24,52,52,'IN',20)
    s+=path('wire','M'+(x+14)+' '+(y-6)+'l-32 -14m11 -2l-11 2 6 10')+
      path('wire',`M464 ${end+17}l-33 -15m11 -2l-11 2 6 10`)
    for(const i of new Set([0,n-1])) {
      const name=n===1?(both?'L / R':'Head / Tail'):both?(i?'Right':'Left'):(i?'Tail':'Head')
      labels+=leader(name,at(i)+18+w,y+(at(i)-x-18)*slope-height-4,-40)
    }
  } else if(focus.length) {
    const first=focus[0],last=focus.at(-1)
    const pointers=id==='two-pointers'
    if(pointers||id==='sliding-window') {
      const start=at(first.i),len=(last.i-first.i)*pitch+w
      s+=path('underline',`M${start+6} ${y+(start-x-6)*slope}l${len} ${len*slope}`)
    }
    if(pointers&&first!==last) {
      labels+=leader('left',first.x,first.y,-44)+leader('right',last.x,last.y,-44)
    } else {
      const name=id==='arrays'&&items[first.i].text==='_'?'Gap at '+first.i:id==='arrays'&&!ticks?row.label:first===last?`${row.label}[${first.i}] = ${items[first.i].text}`:
        `${row.label}[${focus.map(p=>p.i).join(', ')}]`
      labels+=leader(name,first.x,first.y,-Math.min(items[first.i].text==='_'?92:43,first.y-22),'focus',Math.min(248,22+name.length*10))
    }
  } else labels+=tag(row.label,x+60,Math.max(24,y-depth*slope-31),110)
  return s+labels+svg
}

// Use the same input size for the drawing and the comparison table.
export function growthSeries(input) {
  const n=Number(input.items[0].text)
  return {n,series:[
    ['O(1)','constant',1],
    ['O(log n)','logarithmic',Math.ceil(Math.log2(n))],
    ['O(n)','linear',n],
    ['O(n²)','quadratic',n*n]
  ]}
}

function growth([input,model]) {
  const {n,series}=growthSeries(input)
  const selected=['O(1)','log','O(n)','O(n²)'].indexOf(model?.items[0].text)
  let s=''
  for(let i=3;i>=0;i--) {
    const [title,,count]=series[i]
    const x=45+77*i, y=303-54*i, h=24+20*i
    const size=Math.ceil(Math.sqrt(count)), pitch=Math.min(24,59/size)
    const margin=(77-pitch*size)/2
    const active=i===selected
    let platform=solid(x,y+h,77,77,h,{text:title,labelY:11-h,size:14},true)
    for(let j=0;j<count;j++){
      const a=(j%size)*pitch+margin,b=count===2?(77-pitch)/2:(size-1-Math.floor(j/size))*pitch+margin
      platform+=solid(x+a+b,y+(a-b)*slope+(i===3?0:7),pitch*.87,pitch*.87,pitch*.75,
        {text:'',state:active?'focus':''})
    }
    const mark=path('leader','M0 0h32')+dot('joint',0,0,4)+
      flag(count+(count===1?' step':' steps'),78,0,94,active?'focus':'')
    platform+=group('work-count',mark,translate(x+102,y+19+h*.52))
    s+=group('growth-level'+(selected>=0&&!active?' dimmed':''),active?cell(model.items[0],platform):platform)
  }
  const marker=path('leader','M0 0l-72 -42')+dot('joint',0,0,5)+flag('n = '+n,-87,-46,88,'focus')
  return s+group('input-size',cell(input.items[0],marker),translate(353,100))
}

// Both allocations keep their positions during a resize. The old block is
// still readable until the last element has been copied.
function resizeArray(rows) {
  const storage=rows.filter(r=>['Data','Old','Next'].includes(r.label))
  const old=storage[0].items.length===2
  let s=gauges(rows.filter(r=>!storage.includes(r))).svg
  for(const row of storage) {
    const small=row.items.length===2
    const x=small?16:156, y=small?97:196
    s+=deck(x,y,row.items.length*70+16,84,small?'Original':old?'New':'Active',28)
    row.items.forEach((item,i)=>{
      const a=x+30+i*70,b=y+(a-x-26)*slope
      const value=item.text==='_'?slot(a,b,55,55):solid(a,b,55,55,42,item)
      s+=cell(item,value)
    })
  }
  if(storage.length===2) {
    const target=storage[1].items.findIndex(item=>item.state==='focus')
    if(target>=0&&target<2&&storage[1].items[target].text!=='_') {
      const x=113+target*70,y=43+target*70*slope
      s+=path('address-link',`M${x} ${y}q117 -54 130 97m-8 -10l8 10 5 -12`)
    }
  }
  return s
}

function memory([addresses,values]) {
  const x=38,y=137,pitch=63
  let s=deck(x,y,396,88,'',32), labels=''
  values.items.forEach((item,i)=>{
    const a=x+16+i*pitch, b=y+(a-x)*slope
    const address=addresses.items[i]
    const mark=print(address.text,0,0,16,'bright')
    s+=cell(address,group('index',mark,translate(a+25,b+27)+' skewY(23.75)'))
    s+=slot(a+19,b-19*slope,50,50)
    if(item.text==='_') {
      s+=cell(item,address.state?dot('joint',a+69,b+3,6):'')
      return
    }
    s+=cell(item,solid(a+19,b-19*slope,50,50,40,item))
    const name=i===1?'score':i===3?'p':'q'
    labels+=leader(name,a+69,b-48,-47,item.state||'',name==='score'?75:40)
    if(i!==1&&item.text!=='null') {
      const target=addresses.items.findIndex(t=>t.text===item.text)
      const tx=x+16+target*pitch+85, ty=y+(16+target*pitch)*slope-52
      const sx=a+88,sy=b-58
      const top=i===3?44:6
      labels+=path('address-link',`M${sx} ${sy}C${sx+64} ${top} ${tx+44} ${top} ${tx} ${ty}m-1 -11l1 11 10 -4`)
    }
  })
  return s+labels
}

function tower(rows,id) {
  const main=rows.find(r=>['Trays','Stack','Calls','Need'].includes(r.label))
  const trays=id==='stacks', calls=id==='recursion'
  const other=rows.filter(r=>r!==main)
  const {room,svg}=gauges(trays?[]:other)
  const empty=['∅','empty'].includes(main.items[0].text)
  const size=empty?0:main.items.length
  const x=trays?251:267, y=room-119
  const pitch=trays?44:Math.min(41,(y-54)/Math.max(4,size))
  const label=trays?'STACK':calls?'CALL STACK':main.label
  let s=deck(x-126,y,126,126,label,34)
  const rim=y-pitch*(trays?4:Math.max(size,4))
  s+=path('cage',`M${x-66} ${y}V${rim}l66 -29 66 29V${y}M${x-66} ${rim}l66 29 66 -29M${x} ${rim-29}V${y-28}`)
  if(trays) {
    const result=other[0],pop=result.label==='Popped'
    const op=empty?'Empty':pop?'Pop':result.label==='Peek'?'Peek':'Push'
    s+=deck(11,150,58,58,'INPUT',22)+deck(426,318,61,61,'OUTPUT',22)
    s+=path('wire','M99 179l44 19 -6 -10m6 10 -12 2 M358 312l60 26 -6 -10m6 10 -12 2')
    s+=rect('readout',405,49,143,181,10)+flag('Operations',476,66,143)
    ;['Push','Pop','Peek','Empty'].forEach((name,i)=>{
      s+=flag(name,476,105+i*35,120,name===op?'focus':'muted')
    })
    if(pop) {
      const item=result.items[0]
      s+=cell(item,group('parcel '+escape(item.text),tile(item,487,301,49,49,32)))
    } else s+=cell(result.items[0],tag(result.label+'  '+result.items[0].text,97,65,146,'focus'))
    s+=tag('Size '+size,250,378,98)
  }
  if(empty) s+=cell(main.items[0],flag('∅',x,y-17,64,'focus'))
  else main.items.forEach((item,i)=>{
    const level=y-i*pitch
    const text=calls?'sumTo('+item.text+')':item.text
    const block=solid(x-65,level,65,65,pitch-3,{...item,text})
    s+=cell(item,trays?group('parcel '+escape(item.text),block):block)
  })
  const top=y-pitch*size+pitch/2+12
  if(!empty) s+=path('leader',`M${x-66} ${top}h-41`)+dot('joint',x-66,top,4)+flag('top',x-103,top,60,'focus')
  if(!trays) s+=tag('Depth '+size,426,105,112)
  return s+svg
}

const isLink=t=>/^[→↔←]$/.test(t.text)
function chains(rows,id) {
  const chains=rows.filter(r=>r.label==='Chain'||r.items.some(isLink))
  const other=rows.filter(r=>!chains.includes(r))
  const {room,svg}=gauges(other)
  let s=''
  chains.forEach(({label,items},k)=>{
    const nodes=items.filter(t=>!isLink(t)),arrows=items.filter(isLink)
    const single=chains.length===1
    const pitch=Math.min(single?107:76,(single?411:300)/nodes.length)
    const w=pitch*.48,d=pitch*.35,h=w*.83
    const span=pitch*nodes.length+10, depth=d+(single?72:34)
    const x=(560-span-depth)/2+(single?0:k?-60:60)
    const y=room/2-(span-depth)*slope/2+(single?15:k?78:-66)
    s+=deck(x,y,span,depth,label==='Chain'?'LINKED LIST':label,24)
    let labels=''
    const slow=other.find(r=>r.label==='Slow')?.items[0].text
    const fast=other.find(r=>r.label==='Fast')?.items[0].text
    nodes.forEach((item,i)=>{
      const a=i*pitch+pitch*.2+5,b=(depth-d)/2
      const cx=x+a+b,cy=y+(a-b)*slope
      const middle=cx+(d+w)/2
      s+=cell(item,solid(cx,cy,w,d,h,item))
      if(i<nodes.length-1) {
        const arrow=arrows[i]
        const from=cx+w+d*.5, to=cx+pitch+d*.5
        const length=to-from-d*.55
        const dir=arrow?.text||'→'
        const line=group('link',path('wire',`M0 0H${length}`)+dot('joint',0,0,3)+
          (dir!=='←'?path('link-tip',`M${length} 0l-7 -4v8Z`):'')+
          (dir!=='→'?path('link-tip','M0 0l7 -4v8Z'):''),
          translate(from,cy+(w-d*.5)*slope-h*.42)+' skewY(23.75)')
        s+=arrow?cell(arrow,line):line
      }
      if(single) {
        const name=id==='fast-slow'&&slow?(item.text===slow?item.text===fast?'S + F':'Slow':item.text===fast?'Fast':''):
          item.state==='focus'?'current':i===0?'head':''
        if(name) labels+=leader(name,middle,cy-h+4,-40,item.state==='focus'?'focus':'')
      }
    })
    s+=labels
  })
  return s+svg
}

function matrix(rows,id) {
  const lines=rows.filter(r=>r.items.length>1)
  if(lines.length<2) return arrayBench(rows,id)
  const {room,svg}=gauges(rows.filter(r=>!lines.includes(r)))
  const n=Math.max(...lines.map(r=>r.items.length)),m=lines.length
  const step=Math.min(84,433/(n+m))
  const w=step*.79,h=step*.43
  const width=step*n+20,depth=step*m+20
  const x=(560-width-depth)/2+27, y=room/2+(depth-width)*slope/2+10
  let s=deck(x,y,width,depth,'',27)
  for(let j=0;j<n;j++) s+=print(j,x+10+(j+.5)*step,y+(10+(j+.5)*step)*slope+14,15,'bright')
  let labels=''
  lines.forEach(({label,items},r)=>{
    const b=10+(m-r-1)*step+(step-w)/2
    const cx=x+b+w/2
    const labelY=y-(b+w/2)*slope-16-(m-r-1)*Math.max(0,37-step*slope)
    labels+=tag(label,cx-49,labelY,Math.min(91,step*1.45),'muted')
    items.forEach((item,j)=>{
      const a=10+j*step+(step-w)/2
      const left=x+a+b, base=y+(a-b)*slope
      const empty=['.','·','_'].includes(item.text)&&!item.state
      let body=empty?slot(left,base,w,w):solid(left,base,w,w,h,item)
      if(item.text==='Q'&&id==='n-queens') body+=path('pin',`M${left+w-10} ${base-h}l-1 -10 6 5 5 -8 5 8 6 -5 -1 10Z`)
      s+=cell(item,body)
    })
  })
  return s+labels+svg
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
    const box=tile(item,x,y,43,43,36)
    return cell(item,box+flag(i,x+40,y+23,33,item.state))
  }).join('')
  return links+cells+flag(slots.label,275,room/2,85)+svg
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
    nodes+=tile({text:name,state},x,y,34,34,30)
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
    nodes+=tile(item,x,y,39,39,33)
  })
  return links+nodes+svg
}

const matrixViews = new Set(['hash-tables','lru-cache','bits-and-masks','bit-tricks','bitsets',
  'matrices','sets-and-maps','maze','n-queens','grid-paths','coin-change','edit-distance',
  'sequences','p-vs-np','rod-cutting','knapsack','memoization','tabulation','fenwick-tree',
  'union-find','huffman-coding','subsets','permutations','sieve-of-eratosthenes','pattern-matching',
  'kmp','interval-scheduling','prefix-sums','euclid-gcd','merge-sorted-lists'])

function scene(rows,id) {
  if(id==='big-o') return growth(rows)
  if(id==='memory') return memory(rows)
  if(id==='dynamic-arrays') return resizeArray(rows)
  if(id==='circular-buffer') return circularBuffer(rows)
  if(rows[0].label==='Tree') return tree(rows)
  if(rows[0].label==='Edges') return network(rows,id)
  if(['stacks','recursion','balanced-brackets','monotonic-stack'].includes(id)
    && rows.some(row=>['Trays','Stack','Need','Calls'].includes(row.label))) return tower(rows,id)
  if(rows.some(row=>row.label==='Chain'||row.items.some(isLink))) return chains(rows,id)
  if(id==='hash-tables'&&rows[0].label==='Index') return arrayBench(rows,id)
  if(matrixViews.has(id)) return matrix(rows,id)
  return arrayBench(rows,id)
}

export function diagram(data,id) {
  return `<div class="board" dir="ltr" role="img" aria-label="${escape(data)}">
    <svg class="scene" viewBox="0 0 560 400" aria-hidden="true">${scene(parseRows(data),id)}</svg></div>`
}

// Read the previous SVG coordinates before replacing the frame. Match by
// value, reserving stationary duplicates first so repeated keys don't jump.
function blocks(field) {
  return Array.from(field.querySelectorAll('.tile3d'),node=>{
    const {e:x,f:y}=node.transform.baseVal.getItem(0).matrix
    const level=node.closest('.growth-level')
    const value=level?level.querySelector('.deck text').textContent:node.querySelector('.digit').textContent
    return {node,x,y,value}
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
    const dx=(from?.x??16)-x, dy=(from?.y??150)-y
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

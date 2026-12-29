import { escape as h, icon } from './art.js'
import { index } from './course.js'

// Capture the comparison before each possible swap. Leave the earlier ordered
// pairs available via Previous, but open on the first interesting decision.
function bubbleTrace() {
  const a = [2, 5, 7, 3, 6, 1, 4]
  const frames = []
  for (let end=a.length-1; end>0; end--) {
    let moved = false
    for (let i=0; i<end; i++) {
      const swap = a[i] > a[i+1]
      frames.push({values:a.slice(), i, end, swap})
      if (!swap) continue
      const left = a[i]
      a[i] = a[i+1]
      a[i+1] = left
      moved = true
    }
    if (!moved) break
  }
  frames.push({values:a, i:-1, end:-1})
  return frames
}

const trace = bubbleTrace()
const opening = trace.findIndex(frame=>frame.swap)
const last = trace.length-1
const labels = {
  en:['Swap','Keep','Sorted'], es:['Cambiar','Conservar','Ordenado'],
  pt:['Trocar','Manter','Ordenado'], fr:['Échanger','Garder','Trié'],
  it:['Scambia','Mantieni','Ordinato'], de:['Tauschen','Lassen','Sortiert'],
  nl:['Wissel','Behoud','Gesorteerd'], pl:['Zamień','Zostaw','Posortowano'],
  tr:['Değiştir','Koru','Sıralandı'], id:['Tukar','Tetap','Terurut'],
  vi:['Đổi chỗ','Giữ','Đã sắp xếp'], el:['Αλλαγή','Διατήρηση','Σε σειρά'],
  uk:['Поміняти','Залишити','Відсортовано'], ru:['Поменять','Оставить','По порядку'],
  'zh-Hans':['交换','保持','已排序'], 'zh-Hant':['交換','保持','已排序'],
  ja:['交換','そのまま','完了'], ko:['교환','유지','정렬 완료'],
  hi:['बदलें','रखें','क्रमबद्ध'], ar:['تبديل','إبقاء','مرتبة'], he:['החלפה','להשאיר','ממוין']
}

// The two ground axes rise and fall by one for every four screen units.
const slot = i => [92+76*i, 336-19*i]
const height = n => 26+14*n
function color(j, {i,end}) {
  if (j>end) return 'placed'
  return j===i || j===i+1 ? 'pair' : 'waiting'
}
function markers(frame) {
  return frame.values.map((_,j)=>{
    const [x,y] = slot(j)
    return `<path class="sort-mark ${color(j,frame)}" d="M${x+12} ${y+9.5}l28 -7"/>`
  }).join('')
}
function block(value, j, frame, before) {
  const [x,y] = slot(j)
  const z = height(value)
  const from = before.values.indexOf(value)
  const motion = j===from ? '' : j>from ? 'pass-behind' : 'pass-ahead'
  const [u,v] = slot(from)
  return `<g class="sort-block ${color(j,frame)} was-${color(from,before)} ${motion}" transform="translate(${x} ${y})"
      style="--from-x:${u-x}px;--from-y:${v-y}px">
    <g class="sort-shift">
      <path class="sort-side" d="M0 0 -52 -13v-${z}l52 13Z"/>
      <path stroke="none" fill="url(#sort-hatch)" d="M0 0 -52 -13v-${z}l52 13Z"/>
      <path class="sort-face" d="M0 0 52 -13v-${z}l-52 13Z"/>
      <path class="sort-top" d="M0 -${z}l52 -13 -52 -13 -52 13Z"/>
      <text class="sort-value" transform="matrix(1 -.25 0 1 26 ${26-z-6.5})">${value}</text>
    </g></g>`
}

function callout({values,i,swap}, word) {
  const complete = i===-1
  const top = j => slot(j)[1] - height(values[j]) - 37
  const x = complete ? 320 : slot(i)[0]+38
  const y = complete ? 73 : Math.max(22, Math.min(top(i),top(i+1))-100)
  const span = Math.max(86,word.length*11+36)
  const width = complete ? span+24 : span+68
  const badge = `<g class="sort-caption"><rect x="${-width/2}" y="-19" width="${width}" height="38" rx="19"/>
    <text x="${complete ? 12 : -34}" y="6">${word}</text>
    ${complete ? `<path d="M${16-width/2} 0l5 5 11 -11"/>` :
      `<path class="sort-divider" d="M${width/2-72} -10v20"/>
      <text class="sort-pair" x="${width/2-38}" y="6">${values[i]} ${swap?'&gt;':'&lt;'} ${values[i+1]}</text>`}</g>`
  if (complete) return `<g class="sort-badge placed" transform="translate(${x} ${y})">${badge}</g>`
  const a = top(i)-y, b = top(i+1)-y
  const arrow = (u,v) => swap ? `<path d="M${u-9} ${v-11}l9 11 9 -11"/>` :
    `<circle cx="${u}" cy="${v}" r="3"/>`
  return `<g class="sort-badge" transform="translate(${x} ${y})">
    <path d="M-38 ${a} C-38 16 38 16 38 ${b}" ${swap?'':'stroke-dasharray="6 6"'}/>
    ${arrow(-38,a)}${arrow(38,b)}${badge}
  </g>`
}

const scene = `<svg class="sort-scene" role="img" viewBox="0 0 640 378" dir="ltr">
  <defs>
    <pattern id="sort-grid" width="74" height="18.5" patternUnits="userSpaceOnUse">
      <path d="M0 9.25 37 0 74 9.25 37 18.5Z" stroke="currentColor" fill="none"/>
    </pattern>
    <pattern id="sort-hatch" width="5" height="5" patternUnits="userSpaceOnUse">
      <path d="M-1 1 1 -1M0 5 5 0M4 6 6 4" stroke="#19235b" stroke-width=".9" opacity=".61"/>
    </pattern>
    <radialGradient id="sort-fade">
      <stop offset=".3" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
    </radialGradient>
    <mask id="sort-soft"><ellipse cx="320" cy="189" rx="357" ry="213" fill="url(#sort-fade)"/></mask>
  </defs>
  <rect width="640" height="378" fill="url(#sort-grid)" class="sort-paper" mask="url(#sort-soft)"/>
  <path class="sort-shadow" d="M23 346 551 214 623 232 95 364Z"/>
  <g class="sort-ink">
    <g class="sort-deck">
      <path class="sort-side" d="M20 323 92 341v15L20 338Z"/>
      <path fill="url(#sort-hatch)" d="M20 323 92 341v15L20 338Z"/>
      <path class="sort-face" d="M92 341 620 209v15L92 356Z"/>
      <path class="sort-top" d="M20 323 548 191 620 209 92 341Z"/>
    </g>
    <g class="sort-pieces"></g>
  </g>
</svg>`

export function mountSort(element,t) {
  const language = labels[document.documentElement.lang] || labels.en
  const skip = `<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor"
      fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="M5 5L15 12 5 19ZM19 5V19"/></svg>`
  const button = (action, label, image) =>
    `<button type="button" data-sort="${action}" title="${h(label)}" aria-label="${h(label)}">${image}</button>`
  element.innerHTML = `${scene}
    <div class="sort-controls" dir="ltr">
      <a href="#/simple-sorts/1" lang="en" title="${h(index.get('simple-sorts').title)}">Bubble sort ${icon('right',15)}</a>
      ${button('prev',t.previous,skip)}
      ${button('play',t.play,icon('play'))}
      ${button('next',t.next,skip)}
      ${button('reset',t.restart,icon('reset'))}
    </div>
    <span class="sort-status" role="status" dir="ltr"></span>`
  const find = selector => element.querySelector(selector)
  const control = action => find(`[data-sort="${action}"]`)
  const play = control('play')
  let step = opening, timer
  function show(n, animate=true) {
    const before = trace[animate ? step : n]
    step = n
    const frame = trace[n]
    const {values,i,swap} = frame
    const word = language[n===last ? 2 : swap ? 0 : 1]
    const cue = n===last ? word : `${word} ${values[i]}, ${values[i+1]}`
    const description = `${t.step} ${n+1} / ${trace.length}. ${values.join(', ')}. ${cue}.`
    find('.sort-scene').setAttribute('aria-label', description)
    find('.sort-status').textContent = description
    element.dataset.step = String(step+1)
    const blocks = values.map((value,j)=>block(value,j,frame,before)).reverse().join('')
    const pieces = find('.sort-pieces')
    pieces.classList.toggle('exchanging',values.some((value,j)=>value!==before.values[j]))
    pieces.innerHTML = markers(frame) + blocks + callout(frame,word)
    control('prev').disabled = step===0
    control('next').disabled = step===last
    if (step===last) pause()
  }
  function playback(on) {
    play.innerHTML = icon(on?'pause':'play')
    play.title=on?t.pause:t.play
    play.setAttribute('aria-label',play.title)
  }
  function pause() {
    clearInterval(timer)
    timer = null
    playback(false)
  }
  play.onclick = ()=>{
    if (timer) return pause()
    if (step===last) show(0,false)
    else show(step+1)
    if (step===last) return
    playback(true)
    timer = setInterval(()=>show(step+1),1350)
  }
  control('prev').onclick = ()=>{ pause(); show(step-1) }
  control('next').onclick = ()=>{ pause(); show(step+1) }
  control('reset').onclick = ()=>{ pause(); show(0,false) }
  const onVisibility = ()=>{ if (document.hidden || element.hidden) pause() }
  const observer = new MutationObserver(onVisibility)
  observer.observe(element,{attributes:true,attributeFilter:['hidden']})
  document.addEventListener('visibilitychange',onVisibility)
  show(opening)
  return ()=>{
    pause()
    observer.disconnect()
    document.removeEventListener('visibilitychange',onVisibility)
  }
}

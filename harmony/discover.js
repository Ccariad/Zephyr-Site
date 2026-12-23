// A discovery is a statement about the pairs on the letter keys. The score,
// the keys and a studio recording may have different pitches or timing.
const harmonyDiscovery=(()=>{
 const list=items=>new Intl.ListFormat('en').format(items.map(String))
 const unique=items=>[...new Set(items)]
 const span=(i,n)=>Array.from({length:n},(_,k)=>i+k)
 const ordinal=i=>['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'][i]||String(i+1)+([11,12,13].includes((i+1)%100)?'th':({1:'st',2:'nd',3:'rd'}[(i+1)%10]||'th'))
 const node=(tag,text,cls)=>{
  const el=document.createElement(tag)
  if(cls)el.className=cls
  if(text)el.textContent=text
  return el
 }
 function analyze(events){
  const a=events.map(e=>{const [x,y]=heard(e);return {x,y,c:String(e.c),v:e.v||0,t:e.t}})
  const n=a.length,z=n-1,first=a[0],last=a[z]
  const same=(x,y)=>x.x===y.x&&x.y===y.y
  const up=e=>e.y>e.x
  const motion=e=>up(e)?'rises':'falls'
  const ratio=e=>Math.max(e.x,e.y)/Math.min(e.x,e.y)
  const step=e=>({2:'an octave',1.125:'a whole tone',1.5:'a perfect fifth'})[ratio(e)]||
   (ratio(e)===4/3?'a perfect fourth':ratio(e)===256/243?'a tiny step from one pitch to its neighbor':'between two pitches')
  const label=i=>{
   const s=a[i].c
   if(!/^[A-Z0-9]+$/.test(s))return 'pair '+(i+1)
   const matches=a.filter(e=>e.c===s&&e.v===a[i].v)
   return matches.length===1?(s==='I'?'the letter I':s):'the '+ordinal(matches.indexOf(a[i]))+' '+s
  }
  const raw=a.map(e=>e.c).join('')
  const typed=phraseTitle().trim()
  const subject=typed.toUpperCase()===raw&&/^[A-Z]{2,16}$/.test(raw)&&!a.some(e=>e.v)?raw[0]+raw.slice(1).toLowerCase():'your sequence'
  const cap=s=>s[0].toUpperCase()+s.slice(1)
  const words=ids=>ids.map(i=>a[i].c).join(' · ')
  const out=(title,detail,ids)=>{
   const hues=unique(ids.map(i=>palette[digitOf(events[i])][1].toLowerCase()))
   const paints=list(hues.slice(0,3))
   const [i,j]=ids
   const place=subject==='your sequence'?'Your sequence':subject+', your name'
   let prose=detail
   if(title==='A journey in reverse'){
    const interval=step(a[i])
    prose=place+' has a little trick up its sleeve. '+cap(label(i))+' '+(up(a[i])?'climbs':'falls')+' '+interval+', and '+label(j)+' travels exactly the same distance home.'
    if([2,1.5,4/3].includes(ratio(a[i])))prose+=' The relationship between those notes is one the ancient Pythagoreans studied.'
   }
   const ink=title==='A journey in reverse'&&hues.length===2&&a[i].c!==a[j].c&&/^[A-Z]+$/.test(raw)?
    'In Harmony 243, a mathematical color system Zephyre Weatherford developed gives those two letters their own colors, painting this little exchange in '+paints+'.':
    'Watch for '+paints+' in the drawing. '+(hues.length===1?'That shade comes':'Those shades come')+' from the mathematical color system Zephyre Weatherford developed for Harmony 243.'
   return {title,text:prose+'\n\n'+ink,detail,ids,pairs:ids.map(i=>[a[i].x,a[i].y])}
  }
  const all=span(0,n)
  const left=all.filter(i=>!a[i].v),right=all.filter(i=>a[i].v)
  if(left.length&&right.length){
   let best
   for(const i of left)for(const j of right){
    const x=a[i],y=a[j],together=x.t===y.t
    const pitch=[x.x,x.y].find(f=>f===y.x||f===y.y)
    const score=(same(x,y)?8:pitch?6:ratio(x)===ratio(y)?4:0)+Number(together)
    if(!best||score>best.score)best={i,j,x,y,together,score,pitch}
   }
   const {i,j,x,y,together,pitch}=best
   const who=cap(label(i))+' in the first voice and '+label(j)+' in the second'
   if(same(x,y))return out('Two voices, one tune','A little echo connects your two voices. '+who+' play exactly the same two notes in the same order.',[i,j])
   if(pitch)return out('A meeting in the middle','Listen for the note your two voices share. '+who+' both touch the same pitch. A small rendezvous in your duet.',[i,j])
   if(ratio(x)===ratio(y))return out('A shared stride','Your voices have a little step in common. '+who+' travel the same musical distance'+(up(x)===up(y)?' in the same direction.':', one up and one down.'),[i,j])
   return out('Two voices in conversation','Two different gestures open your duet. The first voice '+motion(a[left[0]])+' '+step(a[left[0]])+' and the second '+motion(a[right[0]])+' '+step(a[right[0]])+'.',[left[0],right[0]])
  }
  if(n===1){
   if(first.x===243&&first.y===256)return out('The step that started it all','You found the two notes at the heart of Harmony 243. From E to F, just thirteen more vibrations a second. A whole story in one small step.',[0])
   if(ratio(first)===2)return out('One note, two heights','A little octave hides inside '+label(0)+'. One note vibrates exactly twice as fast as the other. Listen for the resemblance.',[0])
   return out('A miniature melody','Two notes are enough for a little journey. '+cap(label(0))+' '+motion(first)+' '+step(first)+'.',[0])
  }
  if(raw==='LOVE'&&a[1].x===243&&a[1].y===256)return out('The heart of LOVE','Look where the two notes that started it all have turned up. Inside the O of LOVE, E rises to F by just thirteen vibrations a second. So little distance between them.',[1])
  if(a.every(e=>same(e,first)))return out('A perfect refrain','Every key sings the same two notes in the same order. A perfect refrain.',[0,z])
  if(n>=3&&a.every((e,i)=>same(e,a[z-i])))return out('A musical mirror','There’s a lovely trick hidden in '+subject+'. Play the pairs from left to right, then from right to left. Keep the two notes within each pair in order and you get exactly the same tune. A musical mirror.',n<=8?all:[0,1,z-1,z])
  // Find the longest non-overlapping passage, favoring a change of spelling.
  let best
  for(let i=0;i<n-1;i++)for(let j=i+2;j<n-1;j++){
   let k=0
   while(i+k<j&&j+k<n&&same(a[i+k],a[j+k]))k++
   if(k<2)continue
   const size=Math.min(4,k),u=span(i,size),v=span(j,size)
   const different=words(u)!==words(v),score=size*10+Number(different)*4+Number(!i)+Number(j+k===n)
   if(!best||score>best.score)best={i,j,u,v,size,different,score}
  }
  if(best){
   const {i,j,u,v,size,different}=best
   const count=['','','four','six','eight'][size]
   const start=!i?'the opening '+count+' notes':'the '+count+' notes beginning at '+label(i)
   const end=words(v)
   if(!i&&size===2&&different&&a[j].c===a[j+1].c&&a[0].c!==a[1].c&&a[j-1].c!==a[j].c&&a[j+2]?.c!==a[j].c)
    return out('A hidden musical echo','Something rather extraordinary happens in '+subject+'. The four opening notes of '+a[0].c+' and '+a[1].c+' return in exactly the same order in your double '+a[j].c+'. Hidden in plain sight, a perfect musical echo.',[...u,...v])
   return out(different?'An echo in disguise':'A returning phrase',(different?'Two different spellings share a melody. ':'Listen for the moment a whole phrase returns. ')+cap(start)+' ('+words(u)+') reappear at '+end+', starting with '+label(j)+'. '+(different?'An echo in disguise.':'A little refrain of your own.'),[...u,...v])
  }
  if(same(first,last)&&n>2){
   const s=first.c===last.c?'Listen to the two ends of '+subject+'. The opening and closing '+first.c+' sing exactly the same pair of notes.':'The '+first.c+' and '+last.c+' in '+subject+' have been keeping a rather lovely secret. They sing exactly the same two notes.'
   return out('A musical homecoming',s+' After everything in between, the last pair brings you right back to the beginning. A musical homecoming.',[0,z])
  }
  const groups=new Map()
  for(const [i,e] of a.entries())for(const f of unique([e.x,e.y])){
   if(!groups.has(f))groups.set(f,[])
   groups.get(f).push(i)
  }
  const ranked=[...groups].sort(([,u],[,v])=>unique(v.map(i=>a[i].c)).length-unique(u.map(i=>a[i].c)).length||v.length-u.length)
  for(const [f,ids] of ranked){
   const p=ids.find(i=>a[i].y===f&&up(a[i]))
   const q=ids.find(i=>a[i].x===f&&a[i].c!==a[p]?.c)
   const r=ids.find(i=>a[i].y===f&&!up(a[i])&&![a[p]?.c,a[q]?.c].includes(a[i].c))
   if(p!=null&&q!=null&&r!=null&&r<p)return out('A meeting in orbit','Follow '+label(r)+' down to its last note. '+cap(label(p))+' arrives from below, and '+label(q)+' sets off from that very pitch. Three paths, one meeting place in '+subject+'.',[r,p,q])
   if(p!=null&&q!=null&&r!=null)return out('A musical conjunction','Three paths meet on a single note in '+subject+'. '+cap(label(p))+' rises to it, '+label(q)+' begins there, and '+label(r)+' descends to meet it. A little musical conjunction.',[p,q,r])
  }
  for(let i=0;i<z;i++)for(let j=i+1;j<n;j++){
   if(a[i].x===a[j].y&&a[i].y===a[j].x&&a[i].x<a[i].y&&a[i].c!==a[j].c&&/^[A-Z]+$/.test(raw)&&subject!=='your sequence'&&new Set(raw).size>=3)
    return out('A journey in reverse',subject+', '+label(i)+' and '+label(j)+' have a lovely little arrangement. '+cap(label(i))+' climbs from '+displayHz(a[i].x)+' to '+displayHz(a[i].y)+' Hz. '+cap(label(j))+' takes the same two notes home, from '+displayHz(a[j].x)+' to '+displayHz(a[j].y)+' Hz. A perfect return.',[i,j])
   if(a[i].x===a[j].y&&a[i].y===a[j].x)return out('A journey in reverse','In '+subject+', one pair knows the way back. '+cap(label(i))+' '+motion(a[i])+' from '+displayHz(a[i].x)+' to '+displayHz(a[i].y)+' Hz. '+cap(label(j))+' retraces those two notes in reverse. A perfect return.',[i,j])
  }
  if(n>=3&&first.x===last.y)return out('A closed orbit','The very first note of '+label(0)+' comes back as the last note of '+label(z)+'. Your notes complete a little orbit.',[0,z])
  if(n>=3&&a.every((e,i)=>e.y/e.x===a[z-i].y/a[z-i].x)&&a.some(e=>e.y/e.x!==first.y/first.x))
   return out('A mirror in the intervals','There’s a lovely symmetry in '+subject+'. Read the pairs from either end. Their exact pitches change, but the direction and distance of every step follow the same pattern. A mirror made of intervals.',n<=8?all:[0,1,z-1,z])
  const climbs=all.filter(i=>up(a[i]))
  if(n>=4&&(climbs.length===1||climbs.length===n-1)){
   const rising=climbs.length===1,i=rising?climbs[0]:all.find(j=>!up(a[j]))
   const other=rising?'down':'up',e=a[i],keys=unique([Math.max(0,i-1),i,Math.min(z,i+1)])
   if(i===0)return out('An opening flourish',cap(subject)+' opens with a lovely surprise. '+cap(label(i))+' '+motion(e)+' '+step(e)+'. All '+(n-1)+' pairs that follow travel '+other+'. One flourish at the very start.',keys)
   if(i===z)return out('A parting turn','What a way to finish. The first '+z+' pairs in '+subject+' all move '+other+'. Then '+label(i)+' '+motion(e)+' '+step(e)+'. A change of direction on the very last pair.',keys)
   if(i===z-i)return out('The turning point','Right at the center of '+subject+', '+label(i)+' '+motion(e)+' '+step(e)+'. Every pair on either side goes '+other+'. The only turn of its kind, exactly halfway through.',keys)
   if(i===1)return out('The independent voice',cap(label(i))+' has a mind of its own. Between '+label(0)+' and '+label(2)+', it '+motion(e)+' '+step(e)+'. All the other pairs in '+subject+' go '+other+'. A single voice going its own way.',keys)
   return out('A change of direction','There’s a little rebellion in '+subject+'. Watch what happens just after '+label(i-1)+'. '+cap(label(i))+' '+motion(e)+' '+step(e)+', the only pair to go '+(rising?'up':'down')+'.',keys)
  }
  for(let i=0;i<z;i++)for(let j=z;j>i;j--){
   if(same(a[i],a[j])){
    const phrase=a[i].c===a[j].c?'A familiar voice returns. ':'Two different characters have found the same voice. '
    return out('A pair of echoes',phrase+cap(label(i))+' and '+label(j)+' both '+(up(a[i])?'rise':'fall')+' through the very same notes. Two places, one little tune.',[i,j])
   }
  }
  for(let i=0;i<z;i++)if(a[i].y===a[i+1].x)return out('A seamless handoff','There’s a lovely handoff from '+label(i)+' to '+label(i+1)+'. One leaves a note hanging in the air. The next picks it up.',[i,i+1])
  const [f,ids]=ranked[0]
  if(ids.length>1){
   const chosen=ids.slice(0,4)
   if(ids.length===2){
    const [i,j]=ids
    const part=k=>a[k].x===f?'first':'second'
    if(part(i)===part(j))return out('A shared '+(part(i)==='first'?'departure':'landing'),'Listen to '+label(i)+' and '+label(j)+' in '+subject+'. Both pairs '+(part(i)==='first'?'begin':'end')+' on the same note, even though their other notes differ. Two paths with a shared '+(part(i)==='first'?'departure.':'landing.'),ids)
    return out('A note in common','A single note connects '+label(i)+' and '+label(j)+' in '+subject+'. The '+part(i)+' note of one becomes the '+part(j)+' note of the other. Listen for their little echo.',ids)
   }
   return out('A thread of sound','One note weaves through '+list(chosen.map(label))+'. A thread of sound through '+subject+'.',chosen)
  }
  const widest=all.reduce((i,j)=>ratio(a[j])>ratio(a[i])?j:i)
  const narrow=all.reduce((i,j)=>ratio(a[j])<ratio(a[i])?j:i)
  if(widest!==narrow)return out('A leap and a step','There’s a lovely contrast in '+subject+'. '+cap(label(widest))+' '+motion(a[widest])+' '+step(a[widest])+', while '+label(narrow)+' '+motion(a[narrow])+' '+step(a[narrow])+'. A leap beside a smaller step.',[widest,narrow])
  return out('A shared stride','Every pair travels the same musical distance, '+step(first)+'. Compare '+label(0)+' with '+label(z)+'. Different notes, one shared stride.',[0,z])
 }
 // Rank actual note occurrences before comparing them with stellar peaks.
 // Show several pitch classes, never invent a different winner for variety.
 function sky(events){
  const map=new Map()
  for(const [i,e] of events.entries())for(const [j,f] of heard(e).entries()){
   const key=f/2**Math.floor(Math.log2(f))
   if(!map.has(key))map.set(key,[])
   map.get(key).push({e,i,j,f})
  }
  const bodies=new Set(),rows=[]
  const featured=analyze(events).pairs.flat()
  const weight=hits=>hits.length*1000000+hits.filter(h=>featured.includes(h.f)).length*1000+unique(hits.map(h=>h.e.c)).length
  for(const hits of [...map.values()].sort((x,y)=>weight(y)-weight(x))){
   const pitch=hits[0].f
   const near=closestSky([{pitch}],stars)
   if(bodies.has(near.body))continue
   bodies.add(near.body)
   rows.push({hits,near,body:near.body})
   if(rows.length===3)break
  }
  return rows
 }
 function starLinks(rows,menu,panel,events){
  const wrap=node('div','','skyPath')
  wrap.setAttribute('aria-label','Compare your notes with stars')
  for(const row of rows){
   const labels=unique(row.hits.map(h=>String(h.e.c)))
   const b=node('button',labels.slice(0,4).join(' · ')+(labels.length>4?' …':'')+' → '+row.body.name)
   b.type='button'
   b.onclick=()=>{menu.value=row.body.name;menu.dispatchEvent(new Event('change'))}
   wrap.append(b)
  }
  panel.querySelector('.matchLine').before(wrap)
  function sync(){
   const row=rows.find(r=>r.body.name===menu.value)
   Array.from(wrap.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(rows[i]===row)))
   if(!row)return
   const {hits,near,body}=row,h=hits[0],letter=String(h.e.c)
   const repeat=events.filter(e=>e.c===h.e.c&&e.v===h.e.v)
   const marker=repeat.length>1?'the '+ordinal(repeat.indexOf(h.e))+' '+letter:letter
   const who=events.some(e=>e.v)&&events.some(e=>!e.v)?' in the '+(h.e.v?'second':'first')+' voice':''
   const target=panel.querySelector('.skyInvitation')
   const gap=Math.abs(near.tone-h.f)
   const around=gap<.005?'within 0.01 Hz of':displayHz(gap)+' Hz '+(near.tone>h.f?'above':'below')
   const stamp=body.name==='The Sun'?'the Sun':body.name
   const detail=hits.length>1?' That pitch appears '+(hits.length===2?'twice':hits.length+' times')+' in your pairs, counting octaves.':''
   target.textContent='Listen for the '+(h.j?'second':'first')+' note of '+marker+who+'. Shifted by octaves, the pulse of '+stamp+' lands '+around+' that note.'+detail
   const notes=$('skyDrawer').querySelectorAll('.skyNotes span')
   if(notes.length===2){
    notes[0].textContent=letter+' · '+displayHz(h.f)+' Hz'
    notes[1].textContent=body.name+' · '+Number(near.tone.toFixed(3))+' Hz'
   }
   const fact=$('skyDrawer').querySelector('.skyFact')
   if(fact)fact.textContent='The comparison uses the '+(h.j?'second':'first')+' note of '+marker+who+'.'
   const hue=panel.querySelector('.melodyHue')
   if(hue){hue.textContent=palette[digitOf(h.e)][1];hue.style.color=inkFor(h.e);hue.title='Color assigned to '+letter}
  }
  menu.addEventListener('change',sync)
  sync()
 }
 function makeReading(events,duet,header,left,right,share,personal,range,colorStory){
  const discovery=analyze(events)
  const text=discovery.text
  const letters=events.every(e=>/^[A-Z]$/.test(e.c))
  const title='The Hidden Harmony in Your '+(duet?'Duet':letters?'Name':events.every(e=>/^\d+$/.test(e.c))?'Numbers':'Sequence')
  header.querySelector('.readingLabel').textContent=title
  $('readingTitle').textContent=title
  const lead=node('section','','discovery')
  lead.id='discovery'
  const summary=node('p',text);summary.style.whiteSpace='pre-line';summary.id='hiddenHarmony'
  lead.append(summary)
  const actions=node('div','','listenDiscovery')
  const listen=node('button','♪ Hear the pattern')
  listen.type='button'
  const status=node('span');status.setAttribute('role','status')
  listen.onclick=()=>{
   if(listen.getAttribute('aria-pressed')==='true'){sample?.stop();return}
   if(playing&&!paused)pauseNow()
   sample?.stop()
   if(!+$('level').value){status.textContent='Raise the volume to listen.';return}
   const reset=error=>{listen.setAttribute('aria-pressed','false');listen.textContent='♪ Hear the pattern';status.textContent=error?'Tap again to listen.':''}
   listen.textContent='■ Stop';listen.setAttribute('aria-pressed','true')
   try{playReadingNotes(discovery.pairs.flat(),reset,(f,i)=>{status.textContent=events[discovery.ids[Math.floor(i/2)]].c+' · '+displayHz(f)+' Hz'})}catch{reset(true)}
  }
  actions.append(listen,share)
  lead.append(actions,status)
  const colors=unique(events.map(digitOf))
  const groups=colors.map(d=>events.filter(e=>digitOf(e)===d))
  const recurring=groups.find(g=>g.length>1&&g.every(e=>e.c===g[0].c))
  const example=recurring?.[0]??events[0]
  const [f,g]=heard(example)
  const hue=palette[digitOf(example)][1].toLowerCase()
  const first=recurring?'Follow the '+hue+' through the drawing. It marks '+(recurring.length===2?'both appearances':'all '+recurring.length+' appearances')+' of '+example.c+'.':example.c+' brings '+hue+' into your drawing.'
  colorStory.querySelector('h3').after(node('p',first,'colorHint'))
  const math=foldSection('Behind the Music','keyEvidence')
  math.append(node('p','These are the note pairs on your keys. The arrangement can change their pitch and timing.'))
  for(const i of discovery.ids){
   const e=events[i], [x,y]=heard(e)
   math.append(node('p',e.c+' · '+displayHz(x)+' → '+displayHz(y)+' Hz · '+palette[digitOf(e)][1]))
  }
  math.append(node('p','The intervals follow Pythagorean tuning. I use a separate color wheel to assign each key its hue. Different keys can share a color.'))
  lead.append(math)
  const philosophy=foldSection('The Inner Sky · A Symbolic Reflection','philosophy')
  const reflection=recurring?'Imagine the returning notes as stars joined by a thread of '+hue+'. What would you carry back to where you began?': 'Imagine '+hue+' as the first light in a night sky. What would you like to see come into view?'
  philosophy.append(node('p',reflection,'reflection'))
  $('star').querySelector('#philosophy')?.remove()
  $('star').append(philosophy)
  range.querySelector('.earMenu').before(personal)
  for(const [i,row] of [...colorStory.querySelectorAll('.colorLine')].entries()){
   const group=events.filter(e=>digitOf(e)===colors[i])
   const count=group.length
   row.querySelector('span').textContent=unique(group.map(e=>e.c)).join(' · ')
   row.append(node('small',count+(count===1?' pair':' pairs')))
  }
  left.prepend(lead)


  header.querySelector('.readingLabel').setAttribute('aria-hidden','true')
  return text
 }
 function guide(){
  const nav=node('nav','','harmonyIndex')
  nav.setAttribute('aria-label','Harmony guide')
  $('reading').after(nav)
  const groups=[
   ['Discover',[['Hidden harmony','discovery'],['Your colors','readingRight'],['Your place in the universe','star'],['The Inner Sky · A Symbolic Reflection','philosophy']]],
   ['Explore',[['Compose your numbers','quickComposer'],['The mathematics behind your music','learn'],['The hidden geometry','melodyIntro'],['The Colors of 243','colors243'],['Musical experiments','experiments']]],
   ['About',[['How it began','originStory'],['The significance of 243','lab'],['Pythagorean history','historyNotes'],['Sources','inside']]]
  ]
  function visit(id){
   const el=$(id)
   if(!el)return
   for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true
   if(id==='quickComposer'&&!quickOpen())$('keysLink').click()
   const point=id==='quickComposer'?$('composer'):el
   point.tabIndex=-1;point.focus({preventScroll:true});point.scrollIntoView({block:'start'})
  }
  for(const [title,items] of groups){
   const section=node('div')
   if(title==='Discover')section.className='afterTune'
   section.append(node('h3',title))
   for(const [text,id] of items){
    const a=node('a',text)
    a.href='#'+id
    if(['historyNotes','inside'].includes(id))a.className='afterTune'
    a.onclick=e=>{e.preventDefault();visit(id)}
    section.append(a)
   }
   nav.append(section)
  }
  const link=node('button','Read your hidden harmony ↓','readJump')
  link.type='button';link.onclick=()=>visit('reading')
  $('letterMath').after(link)
  const note=node('p','Your drawing changes with your notes. The Adagio recording stays the same.','adagioInfo')
  $('composerChoice').after(note)
  const refresh=()=>note.hidden=!recordedAdagio()
  $('composerStyle').addEventListener('change',refresh)
  document.addEventListener('click',()=>queueMicrotask(refresh))
  refresh()
 }
 return {analyze,sky,starLinks,guide,makeReading}
})()

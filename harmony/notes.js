
'use strict'
const $=id=>document.getElementById(id)
$('inactive').textContent='Loading the piano…'
function unlockPlayback(){
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 try{
  if(!context||context.state==='closed')context=new (window.AudioContext||window.webkitAudioContext)()
  if(context.state!=='running')context.resume().catch(()=>{})
 }catch{}
}
document.addEventListener('click',unlockPlayback,{capture:true})

let notes='CDEGA', ratios=[1,9/8,81/64,1.5,27/16],rootHz=261.625565
let legacy=false
const harmony=()=>!legacy||[8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27].includes(Number($('tone').value))
const pitches=[192,216,243,256,288]
const gcd=(a,b)=>b?gcd(b,a%b):a
// Orient the five intervals for a music-box call and a piano answer.
const pairs=[[0,0,'octave'],[1,2,'whole tone'],[2,3,'limma'],[3,0,'fourth'],[4,0,'fifth']]
// Letter assignments are musical choices. Each pair is stored in hertz.
const tunes=[[192,96],[216,243],[243,256],[256,192],[288,192],[192,256],[192,288],[243,216],[256,243]]
const alphabet={A:0,B:5,C:3,D:6,E:7,F:6,G:5,H:3,I:5,J:3,K:5,L:3,M:3,N:7,O:2,P:7,Q:8,R:0,S:5,T:3,U:6,V:7,W:6,X:5,Y:3,Z:5}
const catalog=Object.values(alphabet).map(i=>{
 const [n,m]=tunes[i],k=[0,1,2,3,4,3,4,1,2][i]
 return {n,m,k,label:pairs[k][2]}
})
const direct=()=>!legacy||+$('tone').value>=17
// Choose a register once for the pair. Never normalize the answer separately.
function heard(e){
 if(e.played)return e.played.slice()
 const p=catalog[e.source]
 if(direct()&&p)return [p.n,p.m].map(hz=>hz/2**(e.v||0))
 return [pitches[e.k],e.k?pitches[pairs[e.k][1]]:96].map(f=>f/2**(e.v||0))
}
function displayHz(f){return Number.isFinite(f)?String(Number(f.toFixed(2))):String(f)}
function calculation(e){return heard(e).map(displayHz).join(' → ')+' Hz'}
function arithmeticStory(e){
 const [f,g]=heard(e)
 return 'Listen for the '+(g>f?'rise':'fall')+' from '+displayHz(f)+' to '+displayHz(g)+' Hz. That distance is '+(['an octave','a whole tone','a small step called a limma','a perfect fourth','a perfect fifth'][e.k])+'.'
}
const studies={"17":[243,[256],1,""]}

// Keep only the most recent Movement in memory, identified by pitches, never by name.
// A cold tap or an unsupported worker still uses the identical foreground renderer.
const movementPrep=(()=>{
 const src=document.getElementById('movementAudio').src
 let job=null,ready=null,timer
 const key=(voice,pairs)=>voice+'|'+pairs.map(q=>q.n+','+q.m).join('|')
 function cancel(){
  clearTimeout(timer)
  job?.worker?.terminate()
  clearTimeout(job?.limit)
  job?.finish?.(ready?.id===job.id?ready:null)
  job=null
 }
 async function prepare(){
  if(document.hidden||!studies[$('tone').value]||sample||playing||pendingStart)return
  const voice=+$('voice').value
  if(voice!==3)return
  const pairs=entryText()?readMovementEntries().map(e=>catalog[e.source]):[]
  const id=key(voice,pairs)
  if(ready?.id===id)return
  const current=job={id}
  await prepareVoice(voice)
  if(current!==job)return
  const worker=current.worker=new Worker(src)
  current.pending=new Promise(resolve=>current.finish=resolve)
  current.limit=setTimeout(()=>{if(current===job)cancel()},3000)
  worker.onmessage=({data})=>{
   if(current===job){ready={id,...data};cancel()}
  }
  worker.onerror=()=>{if(current===job)cancel()}
  worker.postMessage({voice,pairs,bank:recorded.get(voice)})
 }
 function schedule(){
  cancel()
  if(navigator.connection?.saveData||typeof Worker==='undefined')return
  if(!playing&&!pendingStart&&!sample&&+$('voice').value===3)prepareVoice(3)?.catch(()=>{})
  timer=setTimeout(()=>prepare().catch(()=>cancel()),240)
 }
 function get(voice,pairs){
  const id=key(voice,pairs)
  if(job?.id===id&&job.pending)return job.pending
  cancel()
  return ready?.id===id?ready:null
 }
 $('entry').addEventListener('input',schedule)
 $('composerStyle').addEventListener('change',schedule)
 $('voice').addEventListener('change',schedule)
 window.addEventListener('pagehide',()=>{cancel();ready=null})
 window.addEventListener('pageshow',schedule)
 return {get}
})()
$('hearStudy').onclick=async()=>{
 const btn=$('hearStudy'),piece=studies[$('tone').value]
 if(!piece)return
 if(btn.textContent!=='Listen'){sample?.stop();return}
 const study={pairs:[]}
 if(piece[0]===243&&entryText()){
  try{
   study.pairs=readMovementEntries().map(e=>catalog[e.source])
  }catch(err){$('error').textContent=err.message;return}
 }
 if(player&&(playing||pendingStart)&&!paused)pauseNow()
 sample?.stop()
 let anim,url
 const label=$('position').textContent,caption=$('caption').textContent
 $('position').textContent=$('tone').selectedOptions[0].textContent+' · '+$('voice').selectedOptions[0].textContent
 $('caption').textContent=''
 document.querySelectorAll('#pairs .active').forEach(el=>el.classList.remove('active'))
 const voice=+$('voice').value
 let ready=piece[0]===243?movementPrep.get(voice,study.pairs):null
 let flower
 function followStudy(){
  if(sample!==handle)return
  flower.paint(clip.currentTime)
  anim=requestAnimationFrame(followStudy)
 }
 const clip=new Audio()
 clip.setAttribute('playsinline','')
 // The flower follows clip.currentTime. Apply this tempo only to Movement 243.
 const tempoFactor=piece[0]===243?1.10:1
 const handle={update(){mediaLevel(clip)},setSpeed(pct){
   clip.preservesPitch=true
   clip.defaultPlaybackRate=clip.playbackRate=(pct/100)*tempoFactor
 },stop(){
   flower?.remove();unplug(clip)
   cancelAnimationFrame(anim);if(url)URL.revokeObjectURL(url);$('position').textContent=label;$('caption').textContent=caption;clip.pause();clip.onended=null;clip.onerror=null;reveal(player?scoreTime():Infinity,true)
   if(sample===handle){sample=null;btn.textContent='Listen';fitInstrument();if(player&&paused&&!lab)paintAt(scoreTime())}
 }}
 sample=handle;handle.update()
 btn.textContent='Stop';btn.setAttribute('aria-label','Stop movement');$('error').textContent=''
 clip.onended=handle.stop
 try{
  if(ready?.then){
   btn.textContent='Loading…';ready=await ready
   if(sample!==handle)return
  }
  const loading=prepareVoice(voice)
  if(loading){btn.textContent='Loading…';await loading}
  if(sample!==handle)return
  btn.textContent='Stop'
  if(ready){
   study.times=ready.times;study.pitches=ready.pitches
   clip.src=url=URL.createObjectURL(ready.blob)
  }else clip.src=piece[0]!==47||voice?(url=movementURL(piece,voice,study)):piece[3].startsWith('./')?piece[3]:'data:audio/mpeg;base64,'+piece[3]
  // Prepare the paths before the first sound, including on a cached replay.
  flower=studyFlower(study.times,study.pitches)
  handle.setSpeed(+$('tempo').value)
  followStudy()
  await clip.play()
 }catch{if(sample===handle){handle.stop();$('error').textContent='Tap Listen again to play the movement.'}}
}
function fitInstrument(){
 const menu=$('tone'),voice=$('voice')
 voice.parentElement.dataset.title=voice.selectedOptions[0]?.textContent||'Piano'
 menu.parentElement.dataset.title=menu.selectedOptions[0]?.textContent||'243'
 const btn=$('hearStudy')
 btn.hidden=!studies[menu.value]
 btn.setAttribute('aria-label','Listen to '+menu.parentElement.dataset.title+' on '+voice.parentElement.dataset.title)
}
$('tone').addEventListener('change',fitInstrument)
function tune(){
 fitInstrument()
 notes=harmony()?'CDEFG':'CDEGA'
 rootHz=harmony()?pitches[0]:261.625565
 ratios=harmony()?pitches.map(f=>f/rootHz):[1,9/8,81/64,1.5,27/16]
 $('mathKey').hidden=!harmony()
 $('classicKey').hidden=harmony()
}
const petals=[2,8,13,7,5]
function explain(e){
 if(!harmony())return e.c+(/^[A-Z]$/.test(e.c)?' → '+(e.c.charCodeAt(0)-64):'')+' → '+notes[e.k]
 const a=catalog[e.source],pair=notes[e.k]+' → '+notes[pairs[e.k][1]]+(e.k===0?' (lower)':'')
 const source=e.c
 if(direct())return e.c+' · '+calculation(e)+' · '+pairs[e.k][2]
 return source+' · '+pairs[e.k][2]+' · '+pair+' · '+pitches[e.k]/2**e.v+' → '+(e.k?pitches[pairs[e.k][1]]:96)/2**e.v+' Hz'+($('pattern').value==='music'?' · '+petals[e.k]+' petals':'')
}
function splitDate(value){
 const months='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')
 const named=/\b(JAN(?:UARY)?|FEB(?:RUARY)?|MAR(?:CH)?|APR(?:IL)?|MAY|JUN(?:E)?|JUL(?:Y)?|AUG(?:UST)?|SEP(?:T(?:EMBER)?)?|OCT(?:OBER)?|NOV(?:EMBER)?|DEC(?:EMBER)?)\.?\s+(\d{1,2})(?:ST|ND|RD|TH)?\b(?:,?\s+(\d{4})\b)?/g
 const simple=value.toUpperCase().replace(named,(_,m,d,y)=>(months.indexOf(m.slice(0,3))+1)+'/'+d+(y?'/'+y:''))
 const dates=[]
 const text=simple.replace(/\b(?:(\d{4})[-/](\d{1,2})[-/](\d{1,2})|(\d{1,2})[./-](\d{1,2})(?:[./-](\d{4}))?)\b/g,(_,yr,mo,da,mm,dd,yy)=>{
  let m=+(mo||mm),d=+(da||dd),y=yr||yy||''
  if(!mo&&m>12&&d<=12)[m,d]=[d,m]
  if(m<1||m>12||d<1||d>new Date(Date.UTC(+(y||2000)+400,m,0)).getUTCDate()||y&&+y<1)throw Error('Check the date. Try 05/09 or May 9, 2000.')
  dates.push({m,d,sum:[...y].reduce((a,b)=>a+ +b,0),year:!!y,ending:y?Number(y.slice(-2)):null})
  return ' '
 }).replace(/[,]+/g,' ').trim()
 return {text,dates}
}
// Only the musical key reaches the score. Keep the typed title for display.
function phraseKey(text){
 return text.replace(/[0-9#*]\uFE0F?\u20E3/gu,'').normalize('NFD').replace(/\p{M}/gu,'').replace(/ß/gi,'SS').replace(/æ/gi,'AE').replace(/œ/gi,'OE').replace(/ø/gi,'O').replace(/ł/gi,'L').toUpperCase().replace(/[^A-Z0-9]/g,'')
}
function part(name,dt,v){
let raw=name.trim(),digits=!raw&&dt, s=digits?('0'+dt.m).slice(-2)+('0'+dt.d).slice(-2):phraseKey(raw)
if(!s)throw Error('Include at least one letter A–Z or digit 0–9.')
if(harmony()&&!digits&&s==='243'){
 const source='O'.charCodeAt(0)-65
 return [{v,c:s,k:catalog[source].k,source,t:dt?dt.m-1:0,dur:4,accent:true}]
}
let n=dt?4+dt.d%3:4,steps=Array.from({length:n},(_,j)=>(Math.floor(16*j/n)+(dt?dt.m-1:0))%16).sort((a,b)=>a-b)
let j=0,out=[]
for(let c of s){
let k=(/[0-9]/.test(c)?+c:c.charCodeAt(0)-65)%5,t=16*Math.floor(j/n)+steps[j%n]
const source=(/[0-9]/.test(c)?+c:c.charCodeAt(0)-65)%catalog.length
if(harmony())k=catalog[source].k
out.push({v,c,k,t,source,accent:j%n===(dt?dt.sum%n:0),dur:4});j++
}
if(out.length>64)throw Error('Try a shorter melody of up to 64 letters or digits.')
return out
}
function compose(){tune();return readMovementEntries(true)}
function readMovementEntries(updateSolo=false){
 const parts=($('asDuet').checked||$('second').value.trim()?entryText().split(/[+&]/):[entryText()]).map(x=>x.trim()).filter(Boolean).map(splitDate)
 if(!parts.length)throw Error('Enter a name, date or number sequence.')
 let voices=[],spare=[]
 for(const p of parts){
  if(!p.text&&p.dates.length&&voices.length===1&&voices[0].text&&!voices[0].date){voices[0].date=p.dates.shift()}
  if(p.text||p.dates.length)voices.push({text:p.text,date:p.dates.shift()})
  for(const d of p.dates)voices.push({text:'',date:d})
 }
 if(voices.length>2&&voices[2].text===''&&voices.length===3)spare.push(voices.pop().date)
 if(voices.length>2)throw Error('A duet has two voices. Separate two names with &.')
 let a=part(voices[0].text,voices[0].date,0),b=voices[1]?part(voices[1].text,voices[1].date,1):[],dt=spare[0]
 if(updateSolo){
  $('solo').hidden=!b.length
  if(!b.length)$('solo').selectedIndex=0
 }
if(dt){let t=16*(1+Math.floor(Math.max(a.at(-1).t,b.at(-1).t)/16))+dt.m-1
;[a,b].forEach((p,v)=>p.push({v,c:'✧',source:dt.d%catalog.length,k:harmony()?catalog[dt.d%catalog.length].k:dt.d%5,t,dur:dt.year?1+dt.sum%4:4,accent:true}))}
return [...a,...b].sort((a,b)=>a.t-b.t)
}

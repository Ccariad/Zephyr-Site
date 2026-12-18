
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
const lower=n=>{let s=0;for(let i=1;i*i<n;i++)if(n%i===0)s+=i;return s}
const pitches=[12*16,27*8,243,243+lower(243),72*4]
const sources=[2,3,4,6,9,12,18,28,48,56,72,80,96,117,243,702,3072]
const smooth=x=>{for(const p of [2,3])while(x>1&&x%p===0)x/=p;return x===1}
const gcd=(a,b)=>b?gcd(b,a%b):a
// Orient the five intervals for a music-box call and a piano answer.
const pairs=[[0,0,'octave'],[1,2,'whole tone'],[2,3,'limma'],[3,0,'fourth'],[4,0,'fifth']]
const catalog=sources.map(n=>{
 const l=lower(n),valid=[n-l,n+l].filter(m=>m>0&&smooth(m/gcd(n,m))&&smooth(n/gcd(n,m)))
 // Prefer addition when both signs work, except for 2, whose subtraction gives our octave.
 const m=n===2?valid[0]:valid.at(-1)
 const k=pairs.findIndex(([a,b])=>{
  const f=pitches[a],g=a===b?2*f:pitches[b]
  return Math.max(f,g)*Math.min(m,n)===Math.min(f,g)*Math.max(m,n)
 })
 if(k<0)throw Error('Unknown interval')
 return {n,l,m,k,label:pairs[k][2]}
})
const direct=()=>!legacy||+$('tone').value>=17
// Choose a register once for the pair. Never normalize the answer separately.
function audible(n,m,v=0){
 let shift=0
 while(n*2**shift<192)shift++
 while(n*2**shift>=384)shift--
 const factor=2**(shift-v)
 return [n*factor,m*factor]
}
function heard(e){
 const p=catalog[e.source]
 if(direct()&&p)return audible(p.n,p.m,e.v)
 return [pitches[e.k],e.k?pitches[pairs[e.k][1]]:96].map(f=>f/2**(e.v||0))
}
function calculation(e){
 const p=catalog[e.source]
 if(!p)return heard(e).join(' → ')+' Hz'
 return p.n+(p.m>p.n?' + ':' − ')+p.l+' = '+p.m+'   ·   '+heard(e).join(' → ')+' Hz'
}
function arithmeticStory(e){
 const [f,g]=heard(e)
 return 'Listen for the '+(g>f?'rise':'fall')+' from '+f+' to '+g+' Hz. That distance is '+(['an octave','a whole tone','a small step called a limma','a perfect fourth','a perfect fifth'][e.k])+'.'
}
const studies={"17":[243,[256],1,""]}

$('hearStudy').onclick=async()=>{
 const btn=$('hearStudy'),piece=studies[$('tone').value]
 if(!piece)return
 if(btn.textContent!=='Listen'){sample?.stop();return}
 if(player&&(playing||pendingStart)&&!paused)pauseNow()
 sample?.stop()
 let anim,url
 const label=$('position').textContent,caption=$('caption').textContent
 $('position').textContent=$('tone').selectedOptions[0].textContent+' · '+$('voice').selectedOptions[0].textContent
 $('caption').textContent=''
 document.querySelectorAll('#pairs .active').forEach(el=>el.classList.remove('active'))
 const voice=+$('voice').value
 const B=60/72,begin=.04
 const shortRose={roseTimes:[0,1,2,3,4,5,6.78,7.78,8.78,9.78,11.56,12.56,13.84].map(x=>begin+x*B)}
 function followStudy(){
  if(sample!==handle)return
  if(box?.twoPass&&strokes.length){
   if(box.paintArt){
    const saved=box.motion
    shortRose.motion??=shortRose.roseTimes.map((time,i)=>({
     time,id:i%seq.length,pitch:[243,256,288,256,243,256,256,288,256,243,288,256,243][i],section:'study'
    }))
    try{box.motion=shortRose.motion;reveal(clip.currentTime)}
    finally{box.motion=saved}
   }else reveal(clip.currentTime,false,shortRose)
  }
  anim=requestAnimationFrame(followStudy)
 }
 const clip=new Audio()
 clip.setAttribute('playsinline','')
  const handle={update(){mediaLevel(clip)},setSpeed(pct){clip.preservesPitch=true;clip.defaultPlaybackRate=clip.playbackRate=pct/100},stop(){
   unplug(clip)
   cancelAnimationFrame(anim);if(url)URL.revokeObjectURL(url);$('position').textContent=label;$('caption').textContent=caption;clip.pause();clip.onended=null;clip.onerror=null;reveal(player?scoreTime():Infinity,true)
   if(sample===handle){sample=null;btn.textContent='Listen';fitInstrument();if(player&&paused&&!lab)paintAt(scoreTime())}
 }}
 sample=handle;handle.update()
 btn.textContent='Stop';btn.setAttribute('aria-label','Stop movement');$('error').textContent=''
 clip.onended=handle.stop
 try{
  const loading=prepareVoice(voice)
  if(loading){btn.textContent='Loading…';await loading}
  if(sample!==handle)return
  btn.textContent='Stop'
  clip.src=piece[0]!==47||voice?(url=movementURL(piece,voice)):piece[3].startsWith('./')?piece[3]:'data:audio/mpeg;base64,'+piece[3]
  handle.setSpeed(+$('tempo').value);await clip.play();followStudy()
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
 const source=a?e.c+' · '+a.n+(a.m>a.n?' plus ':' less ')+a.l+' gives '+a.m:'Original number unavailable'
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
 if(/[/.]/.test(text))throw Error('Use month/day or month/day/year, like 05/09/2000.')
 return {text,dates}
}
function part(name,dt,v){
let raw=name.trim(),digits=!raw&&dt, s=digits?('0'+dt.m).slice(-2)+('0'+dt.d).slice(-2):raw.normalize('NFD').replace(/\p{M}/gu,'').toUpperCase()
if(!digits&&(!/^[A-Z0-9 ’'\-]+$/.test(s)||!/[A-Z0-9]/.test(s)))throw Error('Try letters A–Z, digits 0–9, or a date.')
if(harmony()&&!digits&&sources.includes(+s)&&String(+s)===s){
 const source=sources.indexOf(+s)
 return [{v,c:s,k:catalog[source].k,source,t:dt?dt.m-1:0,dur:4,accent:true}]
}
let n=dt?4+dt.d%3:4,steps=Array.from({length:n},(_,j)=>(Math.floor(16*j/n)+(dt?dt.m-1:0))%16).sort((a,b)=>a-b)
let j=0,out=[],gap=false
for(let c of s){
if(!/[A-Z0-9]/.test(c)){gap=true;continue}
if(gap&&j)j++
gap=false
let k=(/[0-9]/.test(c)?+c:c.charCodeAt(0)-65)%5,t=16*Math.floor(j/n)+steps[j%n]
const source=(/[0-9]/.test(c)?+c:c.charCodeAt(0)-65)%17
if(harmony())k=catalog[source].k
out.push({v,c,k,t,source,accent:j%n===(dt?dt.sum%n:0),dur:4});j++
}
if(out.length>64)throw Error('Try a shorter melody of up to 64 letters or digits.')
return out
}
function compose(){tune()
 const parts=entryText().split(/[+&]/).map(x=>x.trim()).filter(Boolean).map(splitDate)
 if(!parts.length)throw Error('Enter a name, date or number sequence.')
 let voices=[],spare=[]
 for(const p of parts){
  if(!p.text&&p.dates.length&&voices.length===1&&voices[0].text&&!voices[0].date){voices[0].date=p.dates.shift()}
  if(p.text||p.dates.length)voices.push({text:p.text,date:p.dates.shift()})
  for(const d of p.dates)voices.push({text:'',date:d})
 }
 if(voices.length>2&&voices[2].text===''&&voices.length===3)spare.push(voices.pop().date)
 if(voices.length>2)throw Error('A duet has two voices. Enter one name in each field.')
 let a=part(voices[0].text,voices[0].date,0),b=voices[1]?part(voices[1].text,voices[1].date,1):[],dt=spare[0]
 $('solo').hidden=!b.length
 if(!b.length)$('solo').selectedIndex=0
if(dt){let t=16*(1+Math.floor(Math.max(a.at(-1).t,b.at(-1).t)/16))+dt.m-1
;[a,b].forEach((p,v)=>p.push({v,c:'✧',source:dt.d%17,k:harmony()?catalog[dt.d%17].k:dt.d%5,t,dur:dt.year?1+dt.sum%4:4,accent:true}))}
return [...a,...b].sort((a,b)=>a.t-b.t)
}

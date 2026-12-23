// Read-only drawing data for the four shared views. Never seed a shape with
// the menu selection. Pausing, seeking and exporting all use the same geometry.
function compositionShape(plan,letters){
 if(!plan?.events?.length||!letters.length)return null
 const {min,max,abs,round,log2,tanh}=Math
 const limit=x=>min(1,max(0,x))
 const notes=plan.adagio?adagioSpectrum(plan):plan.events
 const ordered=notes.filter(e=>e.f>0&&Number.isFinite(e.f)&&e.time>=0&&e.time<plan.end)
   .sort((a,b)=>a.time-b.time||b.f-a.f)
 if(!ordered.length)return null
 const rolled=.046*(plan.stretch||1)
 const attacks=[]
 for(const note of ordered){
  if(!attacks.length||note.time-attacks.at(-1).time>=rolled)attacks.push({time:note.time,notes:[]})
  attacks.at(-1).notes.push(note)
 }
 // Prefer the marked melody and right hand. Else follow the top voice of a
 // rolled chord. Count distinct sounding pitch classes, including held notes.
 const marked=ordered.some(e=>e.role==='call'||e.role==='answer')
 let sustain=[],pitch
 for(const a of attacks){
  const end=a.notes.at(-1).time
  sustain=sustain.filter(e=>e.time+e.d>end)
  sustain.push(...a.notes)
  const classes=new Set(sustain.map(e=>(round(12*log2(e.f/440))%12+12)%12))
  const melody=a.notes.filter(e=>marked?['call','answer','ripple'].includes(e.role):!e.left)
  const high=melody.reduce((f,e)=>max(e.f,f),0)
  const f=high||pitch||a.notes[0].f
  const interval=pitch?log2(f/pitch):0
  a.register=tanh(log2(f/440)*.95)
  a.direction=tanh(2.45*interval)
  a.leap=limit(abs(interval))
  a.density=limit((classes.size-1)/4)
  a.level=limit(Math.sqrt(a.notes.reduce((s,e)=>s+(e.level??.35)**2,0)))
  if(high)pitch=high
 }
 // A phrase keeps its melodic contour as well as its mean. Interpolate
 // continuously between attacks when a line spans more than one note.
 function phrase(points){
  const last=points.length-1
  function sample(key,u){
   const x=limit(u)*last,i=Math.floor(x)
   return points[i][key]+(x-i)*(points[min(last,i+1)][key]-points[i][key])
  }
  const mean=k=>points.reduce((s,p)=>s+p[k],0)/points.length
  const rise=points[last].register-points[0].register
  return {sample,points,register:mean('register'),density:mean('density'),level:mean('level'),
   leap:mean('leap'),direction:tanh(.95*rise+1.9*mean('direction'))}
 }
 const all=phrase(attacks)
 const cues=plan.performance||plan.cues
 const onset=letters.map((e,i)=>{
  const cue=cues.find(c=>!c.answer&&c.t===e.t&&c.v===e.v)
  return plan.lily?.starts?.[i]??cue?.downbeat??cue?.time??e.time
 })
 const first=min(...onset),last=max(...onset)
 const parts=onset.map(time=>{
  // Include the pickup before the first call and the release after the last.
  // Simultaneous voices share the harmony but retain separate ink and roots.
  const start=time===first?0:time,stop=time===last?plan.end:min(...onset.filter(t=>t>time))
  const group=attacks.filter(p=>p.time>=start-1e-6&&p.time<stop-1e-6)
  if(!group.length)group.push(attacks.reduce((a,b)=>abs(a.time-time)<abs(b.time-time)?a:b))
  return phrase(group)
 })
 // Include the entire piece across the circular bands even for long names.
 function band(index,count){
  const a=Math.floor(index*attacks.length/count),b=Math.floor((index+1)*attacks.length/count)
  return phrase(attacks.slice(a,max(a+1,b)))
 }
 return {all,parts,attacks,band,notes}
}

// An anonymous gift may display frequencies in place of the original text.
// Read the stored source only for geometry. Keep the labels and music intact.
function drawingSymbol(e,count){
 if(!incoming||e.source==null||e.c==='✧')return e.c
 if(e.lily243||(count===1&&phraseKey(sharedName)==='243'))return '243'
 return e.digit!=null?String(e.digit):String.fromCharCode(65+e.source)
}

// The fixed Adagio's generated cues describe spelling, not the recording.
// Each row measures relative energy and spectral peaks (strongest first)
// at one existing accent of albinoni-f3b8e17c.mp3. These are estimates.
function adagioSpectrum(plan){
 const rows=[
  [0.078,649.7,487.8],
  [0.229,648.2,485.6],
  [0.218,646.0,485.6,577.1],
  [0.22,489.3,648.9,580.1,811.5,386.0],
  [0.213,485.6],
  [0.231,732.4,484.9,432.1,577.1,547.9],
  [0.213,432.1,547.9,288.6,720.7,648.2],
  [0.287,432.9,768.3,721.4,547.9,576.4],
  [0.297,769.0,649.7,1082.5,432.1],
  [0.204,648.9,127.4,191.2,487.8],
  [0.44,648.9,385.3,257.1,487.8],
  [0.251,648.2,971.9,80.6,577.9,811.5],
  [0.367,323.7,486.3,812.3,385.3,577.1],
  [0.514,324.5,487.8],
  [0.325,383.8,608.6,433.6,288.6,120.8],
  [0.548,384.5,609.4],
  [0.31,1146.2,365.5,766.8,215.3,290.8],
  [0.455,1089.1,288.6,432.9,728.0,914.1],
  [0.659,364.0,432.9],
  [0.402,432.1,364.7],
  [0.539,430.7,541.3,324.5,384.5,256.3],
  [0.519,432.9,648.2],
  [0.281,648.9,512.0],
  [0.332,648.9,540.5],
  [0.261,651.9,576.4,541.3,514.2,433.6],
  [0.295,576.4,548.6,433.6,512.0,721.4],
  [0.516,575.7,514.2,95.2,547.1,364.7],
  [0.412,768.3,120.8,971.9,720.7,433.6],
  [0.685,768.3,487.1,609.4,364.0,288.6],
  [0.583,768.3,80.6,648.9,86.4],
  [0.755,648.9,769.0,1023.9,80.6,810.8],
  [1.0,648.9,768.3,1029.1,813.0],
  [0.779,772.0,514.2,654.8,487.8,812.3],
  [0.564,575.7,433.6,728.8,513.4,548.6],
  [0.74,288.6,722.2,431.4,913.3,547.9],
  [0.238,574.2]
 ]
 return plan.adagioAccents.flatMap(({time},i)=>{
  const [level,...peaks]=rows[i]
  const d=(plan.adagioAccents[i+1]?.time??plan.end)-time
  return peaks.map((f,j)=>({time,f,d,level:j?level*.31:level,left:j>0}))
 })
}

// Tie ink distance to the actual audible span. The dedicated piano, pulse,
// Adagio, Fingerprint and continuous loop clocks keep their own timing.
function bindArtClock(plan,pcm,first){
 const music=plan.artScore
 if(first<0||plan.pianoProgress)return
 const start=first/24000,stop=Math.min(plan.end,(pcm.findLastIndex(x=>Math.abs(x)>=.001)+1)/24000)
 if(stop<=start)return
 const n=Math.ceil((stop-start)*120),dt=(stop-start)/n
 const travel=new Float64Array(n+1)
 for(const beat of music.attacks){
  const t=(beat.time-start)/dt,span=.23/dt
  for(let j=Math.max(1,Math.floor(t-.16*span));j<=Math.min(n,t+span);j++){
   const u=(j-t)/span
   travel[j]+=(.76+.83*beat.level)*Math.exp(-((u/(u<0?.1:.42))**2))
  }
 }
 for(let j=1;j<=n;j++){
  const energy=plan.strength?.(start+j*dt)||0
  travel[j]=travel[j-1]+.32+.88*energy+Math.tanh(travel[j])
 }
 music.start=start
 music.progress=t=>{
  if(t<=start)return 0
  if(t>=stop)return 1
  const x=(t-start)/dt,i=Math.min(n-1,Math.floor(x))
  return (travel[i]+(x-i)*(travel[i+1]-travel[i]))/travel[n]
 }
}

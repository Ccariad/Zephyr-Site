'use strict'
// Shared by the player and its local preparation worker. No network or DOM access.
function mixTake243(bank,mode,mix,rate,at,f,len,g){
 const take=bank.reduce((a,b)=>Math.abs(Math.log2(a.hz/f))<Math.abs(Math.log2(b.hz/f))?a:b)
 if(!take.pcm){
  const bytes=atob(take.data),out=new Int16Array(bytes.length/2)
  for(let j=0;j<out.length;j++)out[j]=bytes.charCodeAt(j*2)|(bytes.charCodeAt(j*2+1)<<8)
  take.pcm=out
 }
 const pcm=take.pcm,step=16000*f/(take.hz*rate)
 const n=Math.min(mix.length-at,Math.floor(len*rate),Math.floor((pcm.length-1)/step))
 const pluck=mode===23||mode===0||mode===25
 const onset=Math.min(n*.22,rate*(mode===23?.022:pluck?.005:mode===3?.11:.066))
 const release=Math.min(n*.54,rate*(pluck?1.14:.38))
 const level=g*take.trim*(mode===23?1.42:1.22)/32768
 for(let i=0;i<n;i++){
  const j=i*step,k=Math.floor(j),v=pcm[k]+(pcm[k+1]-pcm[k])*(j-k)
  const u=Math.min(1,i/onset,(n-i)/release)
  mix[at+i]+=v*level*u*u*(3-2*u)
 }
}
// Movement 243. The letter pitches stay literal. The left hand chooses
// an open consonance shared by each pair. The second pass answers above it.
// Measured sustain envelopes, relative to the next attack at normal tempo.
const lowReturn=[[-0.7666666667,-43.9413780267,27.4982625461,4.1543513957,0.0],[-0.6266666667,-632.4048484001,121.9488702778,9.2701118807,1.0],[-0.4766666667,99.6648518108,-25.1944354823,3.167445697,3.0],[-0.3066666667,-559.2392973348,139.4790639172,3.242280285,3.3],[-0.1966666667,-505.2593216789,74.2530536321,13.6272878536,4.6],[-0.0966666667,-2781.4484454723,139.3293690122,13.3201189296,6.2],[-0.0366666667,38709.6774193493,-3774.1935483869,0.0,6.9],[-0.0166666667,1746355.2892271252,-49951.2993329297,-104.5161290323,5.7],[0.0033333333,-250.5039923785,75.8868854636,-6.9417552769,-2.4],[0.0733333333,-737.5785685234,169.5875302055,0.0,-2.6],[0.2133333333,43.8934456301,-16.9969608949,4.1148886284,-1.3],[0.4333333333,-73.8465123505,18.4715317695,3.0095541401,-0.75],[0.6333333333,-20.5962059621,-0.487804878,1.5365853659,0.0],[0.7833333333,4882.8125,-585.9375,0.0,0.15],[0.8633333333,-651.8518518519,146.6666666667,0.0,-1.1],[1.0133333333,0.0,0.0,0.0,0.0],[1.2733333333,0.0,0.0,0.0,0.0],[1.5133333333,0.0,0.0,0.0,0.0],[1.6633333333,0,0,0,0]]
const highRelease=[[-1.8333333333,0.4780856038,-0.793884067,6.2878787879,0.0],[-1.6133333333,-480.1813214967,51.9208824648,6.0079878281,1.35],[-1.5033333333,70422.5352112721,-3908.4507042255,0.0,2.0],[-1.4833333333,457922.5352112969,-11941.9014084512,-71.8309859155,1.0],[-1.4633333333,-516.2499721047,127.0354308158,0.0,-1.55],[-1.3533333333,-25.0439156819,18.969179176,9.2079207921,-0.7],[-1.1533333333,-89.0878116087,28.9290757033,13.7903225806,1.7],[-0.9733333333,-95.4161691967,16.3559611121,15.5454545455,4.6],[-0.7733333333,86.7202163812,-30.2424498987,10.6378986867,7.6],[-0.5533333333,-152.5661218958,43.3982436301,9.9229961498,9.4],[-0.3533333333,-125.641025641,15.2564102564,8.9743589744,11.9],[-0.1533333333,-40.4554123562,-3.8143674507,0.0,13.3],[-0.0433333333,26182.7089517848,-3408.2695636512,-2.3076923077,13.2],[-0.0233333333,1072507.2707747116,-39665.2690086497,-107.2192241116,12.0],[-0.0043333333,16435428.50855093,-79582.328104517,-452.9740721912,3.0],[0.0006666667,-948.8541423368,201.6742656247,-16.1402150954,0.8],[0.0866666667,7.9756403413,3.4529521451,-2.5054171181,0.3],[0.2966666667,0,0,0,0]]
function sustain243(out,rate,plan,voice){
 const scale=plan.beat*72/60,rows=plan.performance,keys=plan.keys
 const attacks=[...new Set(rows.map(q=>q.time)),plan.resolution]
 function shape(t,curve){
  for(let j=0;j<curve.length-1;j++){
   const [start,a,b,c,d]=curve[j],end=curve[j+1][0]
   const stop=Math.min(out.length,Math.ceil((t+end*scale)*rate))
   for(let i=Math.max(0,Math.ceil((t+start*scale)*rate));i<stop;i++){
    const x=(i/rate-t)/scale-start
    out[i]*=10**((((a*x+b)*x+c)*x+d)/20)
   }
  }
 }
 function rms(t){
  let sum=0,count=0
  for(let i=Math.floor((t-.08*scale)*rate);i<Math.floor(t*rate);i++){sum+=out[i]*out[i];count++}
  return Math.sqrt(sum/count)
 }
 const single=rows.length===attacks.length-1
 const reserved=[]
 if(single&&voice===0){
  for(let j=1;j<rows.length;j++){
   if(keys[rows[j-1].keyIndex].f===128&&keys[rows[j].keyIndex].f===234&&rows[j-1].answer&&!rows[j].answer&&rows[j].stage!=='second'){
    shape(rows[j].time,lowReturn);reserved.push(j,j+1)
   }
  }
  if(keys[rows.at(-1).keyIndex].f===512){
   shape(plan.resolution,highRelease);reserved.push(rows.length-1,rows.length)
  }
 }
 // For other intervals measure the actual decay, including the instrument and both voices.
 for(let j=1;j<attacks.length;j++){
  if(reserved.includes(j)||attacks[j]===plan.coda||attacks[j]===plan.resolution)continue
  const next=attacks[j],prev=attacks[j-1],span=next-prev
  const tail=rms(next-.035*scale),early=rms(prev+.22*scale)
  const floor=Math.min(.020,early*.14)
  if(tail>=floor||tail<.0001)continue
  if(floor/tail<1.1)continue
  const lift=Math.min(2.5,floor/tail)
  for(let i=Math.ceil(prev*rate);i<next*rate;i++){
   const x=(i/rate-prev)/span
   const f=Math.min(1,Math.max(0,(x-.21)/.73),(1-x)*span/(.037*scale))
   out[i]*=lift**(f*f*(3-2*f))
  }
 }
}
function perform243(out,rate,voice,plan,strikeNote=strike){
 const {beat:B,lead,opening,coda,resolution,performance:rows,keys}=plan
 const n=out.length,scratch=new Float32Array(Math.ceil(rate*6))
 function key(t,f,d,g,brightness=3300){
  const at=Math.round(t*rate),len=Math.min(n-at,Math.floor(rate*d),scratch.length)
  if(len<5||at<0)return
  const v=scratch.subarray(0,len);v.fill(0)
  strikeNote(voice,v,rate,0,f,len/rate,1)
  const k=1-Math.exp(-2*Math.PI*brightness/rate)
  let power=0,a=0,b=0,peak=0
  const head=Math.min(len,Math.floor(rate*.34))
  for(let i=0;i<len;i++){
   a+=k*(v[i]-a);b+=k*(a-b);v[i]=b
   if(i<head)power+=b*b
   peak=Math.max(peak,Math.abs(b))
  }
  const level=g*Math.min(.078/Math.max(.006,Math.sqrt(power/head)),.41/Math.max(.01,peak))
  for(let i=0;i<len;i++){
   const env=Math.min(1,(len-i)/(rate*.32))
   out[at+i]+=level*v[i]*env
  }
 }
 key(lead,243,2.35,.79,2100)
 key(lead+.035,96,2.5,.36,960)
 key(lead+B,256,1.85,.70,2200)
 // The bass follows the original interval in both directions.
 const voicings={
  '351,312':[[78,117],[78,156]],'256,128':[[64,192]],'192,144':[[72,108],[96,144]],
  '288,256':[[96,144]],'192,256':[[64,160]],'234,208':[[78,156],[104,156]],
  '256,192':[[64,96]],'192,288':[[96,144]],'288,384':[[96,144]],'224,168':[[84,112]],
  '320,240':[[80,120]],'243,256':[[81,121.5]],'192,182.25':[[96,144]]
 }
 // Keep the original four-note phrases and their dynamics around the name.
 for(const [i,{time,n,m,pulse}] of (plan.passage||[]).entries()){
  if(i%2===0)key(time,n/2,4*pulse+.2,.28,1160)
  key(time,n,2*pulse+.37,.81,2280)
  key(time+pulse,m,1.7*pulse+.31,.73,2460)
 }
 const count=plan.passage?4:Math.round((coda-opening)/B-.78)
 const dynamics=count<=6?[[.91,.76,.85,.73,.84,.71],[.78,.96,.88,1.01,.79,.89]]:
  [[.91,.76,.85,.73,.84,.71,.83,.76,.81,.69],[.78,.96,.88,.94,.88,1.01,.79,.89,.80,.91]]
 const supported=new Set()
 rows.forEach(q=>{
  const f=keys[q.keyIndex].f,t=q.time,back=t>=coda
  const ix=Math.round((t-(back?coda:opening))/B)
  const simultaneous=rows.filter(r=>r.time===t).length
  if(!q.answer&&!supported.has(t)){
   supported.add(t)
   const origin=opening+ix*B
   const pair=rows.filter(r=>r.v===q.v&&(Math.abs(r.time-origin)<B*.01||Math.abs(r.time-origin-B)<B*.01)).map(r=>keys[r.keyIndex].f*2**q.v)
   let bass=pair[0]||f
   while(bass>120)bass/=2
   const chords=voicings[pair.join(',')]||[[bass,bass*1.5]]
   const [root,high]=chords[+back]||chords[0]
   key(t,root,2.75,.41,1120)
   key(t+.033,high,2.27,.26,1470)
  }
  const levels=dynamics[+back],k=Math.min(levels.length/2-1,Math.round(Math.floor(ix/2)*(levels.length/2-1)/Math.max(1,count/2-1)))
  key(t,f,2.18,levels[2*k+Number(!!q.answer)]/Math.sqrt(simultaneous),back?2680:2170)
 })
 key(resolution,288,2,.63,2180)
 key(resolution+.03,144,2.25,.29,1250)
 key(resolution+B,256,1.65,.54,1910)
 const home=resolution+2.28*B
 key(home,243,3.2,.66,2070)
 key(home+.025,96,3.18,.41,1120)
 key(home+.055,144,3,.20,1280)
 // Parallel damped room reflections followed by diffusion.
 const wet=new Float32Array(n)
 for(const delay of [.0411,.0473,.0537,.0617,.0719,.0793]){
  const gap=Math.round(rate*delay),ring=new Float32Array(gap)
  let smooth=0
  for(let i=0;i<n;i++){
   const p=i%gap,v=ring[p]
   smooth+=.45*(v-smooth)
   ring[p]=out[i]+.76*smooth
   wet[i]+=v*.072
  }
 }
 for(const delay of [173,283,379]){
  const buf=new Float32Array(delay)
  for(let i=0;i<n;i++){
   const p=i%delay,z=buf[p]-.55*wet[i]
   buf[p]=wet[i]+.55*z;wet[i]=z
  }
 }
 let peak=.001
 for(let i=0;i<n;i++){
  out[i]=(out[i]+wet[i])*Math.min(1,(n-i)/(.74*rate))
  peak=Math.max(peak,Math.abs(out[i]))
 }
 sustain243(out,rate,plan,voice)
 const gain=Math.min(2.6,.92/peak)
 for(let i=0;i<n;i++)out[i]*=gain
}

function movementMix243(voice,study,strikeNote){
  const beat=60/72,lead=.04,opening=lead+2*beat
  const pulse=beat/(study.pairs.length>16?4:2)
  const insert=opening+4.78*beat,coda=insert+study.pairs.length*2*pulse,resolution=coda+4.78*beat
  const passage=study.pairs.map(({n,m},i)=>({time:insert+2*i*pulse,n,m,pulse}))
  const notes=[288,256,243,256,256,288,256,243]
  const keys=notes.map(f=>({f}))
  const performance=notes.map((f,i)=>({time:(i<4?opening:coda)+(i%4)*beat,v:0,keyIndex:i,answer:!!(i%2)}))
  const mix=new Float32Array(Math.ceil(24000*(resolution+2.28*beat+3.1)))
  study.times=[lead,lead+beat,...performance.slice(0,4).map(e=>e.time),
   ...passage.flatMap(e=>[e.time,e.time+pulse]),...performance.slice(4).map(e=>e.time),
   resolution,resolution+beat,resolution+2.28*beat]
  study.pitches=[243,256,...notes.slice(0,4),...passage.flatMap(e=>[e.n,e.m]),...notes.slice(4),288,256,243]
  perform243(mix,24000,voice,{lead,opening,beat,coda,resolution,keys,performance,stretch:1,passage},strikeNote)
  return mix
}
function wave243(mix,rate,scale,channels=null){
 const ch=channels?2:1,n=mix.length*ch
 const data=new ArrayBuffer(44+2*n),d=new DataView(data)
 function word(i,w){for(let j=0;j<w.length;j++)d.setUint8(i+j,w.charCodeAt(j))}
 word(0,'RIFF');d.setUint32(4,36+n*2,true);word(8,'WAVEfmt ');d.setUint32(16,16,true)
 d.setUint16(20,1,true);d.setUint16(22,ch,true);d.setUint32(24,rate,true);d.setUint32(28,rate*2*ch,true)
 d.setUint16(32,2*ch,true);d.setUint16(34,16,true);word(36,'data');d.setUint32(40,n*2,true)
 for(let i=0;i<n;i++)d.setInt16(44+i*2,Math.round((channels?channels[i%2][i>>1]:mix[i])*scale*23500),true)
 return new Blob([data],{type:'audio/wav'})
}
if(typeof document==='undefined'){
 self.onmessage=({data:{voice,bank,pairs}})=>{
  const study={pairs}
  const mix=movementMix243(voice,study,(...args)=>mixTake243(bank,...args))
  self.postMessage({blob:wave243(mix,24000,1),times:study.times,pitches:study.pitches})
 }
}

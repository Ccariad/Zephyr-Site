'use strict'
// Private audio study. Almasi, Shamsollahi & Senhadji, PMC3390312,
// Eq. 5, Table 2. Phase in radians. We synthesize both heart sounds,
// then colour the result for small speakers. Not a biometric measurement.
const cardiac243=(()=>{
 const pi=Math.PI,tau=2*pi
 const table=[
  [.4250,pi/12, .1090,10.484,3*pi/4],
  [.6875,3*pi/19,.0816,11.874,9*pi/11],
  [.5575,3*pi/4, .0723,11.316,7*pi/8],
  [.4775,7*pi/9, .1060,10.882,3*pi/4]
 ]
 const limit=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
 function kernel(theta,[a,mu,s,f,p]){
  const z=(theta-mu)/s
  return a*Math.exp(-.5*z*z)*Math.cos(tau*f*theta-p)
 }
 function sound(theta,k){
  return kernel(theta,table[2*k])+kernel(theta,table[2*k+1])
 }
 // Choose a chain of score accents with a comfortable, consistent spacing.
 // The transition cost discourages chasing fast notes. Long gaps can hold
 // subdivisions of a sustained note. No independent metronome.
 function timeline(plan,dry,fs){
  const seq=plan.events?.length?plan.events:plan.performance||[]
  const onsets=[]
  for(const e of seq.slice().sort((a,b)=>a.time-b.time)){
   const t=e.time,f=e.f||plan.keys?.[e.keyIndex]?.f||243
   const s=Math.max(.01,e.level||.3)*(f<165?1.42:1)
   if(!Number.isFinite(t)||t<0||t>dry.length/fs-.46)continue
   let group=onsets.at(-1)
   if(!group||t-group.time>.080){group={time:t,mass:0};onsets.push(group)}
   group.mass+=s
  }
  if(!onsets.length)return []
  const peak=Math.max(...onsets.map(g=>g.mass))
  for(const g of onsets)g.salience=Math.sqrt(g.mass/peak)
  const candidates=[onsets[0]]
  for(let i=1;i<onsets.length;i++){
   const left=onsets[i-1],right=onsets[i],gap=right.time-left.time
   const n=Math.ceil(gap/.39)
   for(let j=1;j<n;j++)candidates.push({time:left.time+j*gap/n,salience:.12,bridge:true})
   candidates.push(right)
  }
  // A phrase drives the rate. A held final chord dies away on its own.
  const dp=candidates.map(()=>[])
  dp[0]=[{gap:0,cost:0,index:0}]
  for(let i=1;i<candidates.length;i++){
   for(let j=i-1;j>=0;j--){
    const gap=candidates[i].time-candidates[j].time
    if(gap>1.48)break
    if(gap<.60||!dp[j].length)continue
    const stepCost=.54+4.4*(gap-1.02)**2-.45*candidates[i].salience+(candidates[i].bridge?.64:0)
    let cost=Infinity,prior
    for(const e of dp[j]){
     const trial=e.cost+stepCost+(e.gap?10*(gap-e.gap)**2:0)
     if(trial<cost){cost=trial;prior=e}
    }
    dp[i].push({index:i,prior,gap,cost})
   }
  }
  let winner,best=Infinity
  for(let i=dp.length-1;i>=0;i--){
   const tail=candidates.at(-1).time-candidates[i].time
   for(const e of dp[i]){
    const cost=e.cost+6*tail*tail
    if(cost<best){best=cost;winner=e}
   }
  }
  const pulses=[]
  for(let e=winner;e;e=e.prior)pulses.unshift(candidates[e.index])
  // Follow the actual attack within each chord. Place the first sound on
  // the leading edge. The energy of the performance controls subsequent phrasing.
  for(const [i,p] of pulses.entries()){
   const pos=Math.round(p.time*fs),span=Math.round(.070*fs)
   let energy=0,center=0
   for(let j=0;j<span;j++){
    const v=dry[pos+j]**2
    energy+=v;center+=j*v
   }
   p.at=(pos+(i?Math.round(.86*center/(energy+1e-12)):0))/fs
  }
  for(const [i,p] of pulses.entries()){
   const prev=pulses[i-1],next=pulses[i+1]
   p.period=next?next.at-p.at:prev?prev.period:1
   // Let phase advance through the two sounds at a rate informed by this
   // and the preceding cycle. A longer cycle has more time after S2.
   const ratePeriod=.62*p.period+.38*(prev?.period||p.period)
   p.span=limit(.60+.41*ratePeriod-.044*p.salience,.78,1.13)
   p.span=Math.min(p.span,p.period*1.34)
   p.second=p.at+p.span/3
  }
  return pulses
 }
 // Integrate a gradually falling beat rate. Fit the last quiet pair to
 // the recording instead of truncating a beat at the end of playback.
 function decrescendo(length,n){
  const beats=[]
  for(let i=0;i<=n;i++){
   const u=i/n,x=limit(2*u/(1.46+Math.sqrt(1.46**2-1.84*u)),0,1)
   const at=length*x,period=length/n/(1.46-.92*x)
   const span=limit(.79+.19*period,.86,1.09)
   beats.push({at,second:at+.354*span,span,period,strength:Math.pow(1-x*x,1.18)*.95+.05})
  }
  return beats
 }
 // Keep a small read-only loudness trace with the cached performance.
 // Sample before mixing in the pulse so a beat cannot start a silent phrase.
 const envelopes=new WeakMap()
 function measure(dry,fs){
  const block=Math.max(1,Math.round(fs/100))
  const levels=new Float32Array(Math.ceil(dry.length/block))
  for(let i=0;i<levels.length;i++){
   let sum=0
   const stop=Math.min(dry.length,(i+1)*block)
   for(let j=i*block;j<stop;j++)sum+=dry[j]*dry[j]
   levels[i]=Math.sqrt(sum/block)
  }
  return {levels,step:block/fs}
 }
 // Reshape only Chopin’s existing pairs. Keep the quiet tail after the piano
 // resolves, with the last strong lower contraction on the rolled chord.
 function chopinCrescendo(plan,beats){
  const finish=plan.nocturne?.finish,start=plan.coda
  if(!(finish>start&&finish<plan.end)||beats.length<5)return
  const target=finish-.059
  const last=beats.length-1
  const tail=Math.min(last-3,Math.max(0,Math.round((beats[last].at-target)/1.55)))
  const peak=last-tail
  let first=peak-2
  while(first>0&&beats[first].at>start-1.6)first--
  const anchor=beats[first].at,base=beats[first].strength
  if(target<=anchor)return
  for(let i=first+1;i<=last;i++){
   const p=beats[i],u=(i-first)/(peak-first)
   const at=i<=peak?anchor+(target-anchor)*u:target+(beats[last].at-target)*(i-peak)/tail
   p.second+=at-p.at
   p.at=at
   p.strength=i<=peak?base+(.99-base)*u**1.42:.05+.28*((last-i)/tail)**2
  }
  for(let i=first;i<last;i++)beats[i].period=beats[i+1].at-beats[i].at
 }
 // Each beat lands on a note that is really played: about one a second, the
 // name's notes first, fading toward the end.
 // Beats land on attacks heard in the music itself, for every composer.
 function onNotes(plan,dry,fs){
  const notes=audioOnsets(dry,fs)
  const beats=timeline({events:notes.map(e=>({time:e.time,f:e.f,level:(e.level||.3)*(e.name?3:1)}))},dry,fs)
   .filter(p=>!p.bridge)
  const lead=plan.nocturne?.059:.072,length=dry.length/fs
  for(const p of beats)p.at=Math.max(0,p.time-lead)
  for(const [i,p] of beats.entries()){
   const next=beats[i+1]
   p.period=next?next.at-p.at:beats[i-1]?.period||1
   p.span=limit(Math.min(.9,p.period*1.1),.6,1.05)
   p.second=p.at+p.span/3
   p.strength=.95-.65*(p.at/length)**3
  }
  return beats
 }
 function render(plan,dry,stereo,fs,pair){
  // Keep the first and last pair in place while slowing the shared audio and drawing clock.
  const length=Math.max(.01,dry.length/fs-.55)
  const originalIntervals=Math.max(1,Math.round(length*.94))
  const intervals=Math.max(1,Math.round(originalIntervals*.8))
  const heard=onNotes(plan,dry,fs),beats=heard.length>2?heard:decrescendo(length,intervals)
  if(plan.nocturne&&beats!==heard)chopinCrescendo(plan,beats)
  envelopes.set(beats,measure(dry,fs))
  let base=0,energy=0,peak=0
  const pulse=new Float32Array(dry.length)
  for(const x of dry)base+=x*x
  for(const p of beats){
   const start=Math.round(p.at*fs),len=Math.min(dry.length-start,Math.ceil(.49*p.span*fs))
   for(let j=0;j<len;j++){
    const t=j/fs,theta=tau*t/p.span,k=theta<1.5?0:1
    const edge=Math.min(1,t/.006,(len-1-j)/(.009*fs))
    const tone=1+1.16*Math.cos(tau*pair[k]*t)+.52*Math.cos(tau*pair[k]*1.5*t)
    const x=edge*edge*sound(theta,k)*tone
    energy+=x*x
    pulse[start+j]=x*p.strength
    peak=Math.max(peak,Math.abs(x))
   }
  }
  // Reuse the piano view's strongest 16 ms rule for the other pulse targets.
  // The isolated pulse is available before it is added to the music.
  if(!plan.nocturne){
   const width=Math.round(.016*fs)
   function center(a,b){
    const start=Math.round(a*fs),end=Math.min(pulse.length,Math.round(b*fs))
    let sum=0,best=0,at=a
    for(let i=start;i<end;i++){
     sum+=pulse[i]**2
     if(i-start>=width)sum-=pulse[i-width]**2
     if(sum>best){best=sum;at=(i-width/2)/fs}
    }
    return at
   }
   for(const beat of beats){
    const split=beat.at+.24*beat.span
    beat.lubPeak=center(beat.at,split)
    beat.dubPeak=center(split,beat.at+.49*beat.span)
   }
  }
  // Normalize against the unfaded beats so the ending stays faint.
  // Fewer pulses should not make each one louder during normalization.
  energy*=(originalIntervals+1)/beats.length
  const gain=.85*Math.min(.105*Math.sqrt(base/Math.max(1e-12,energy)),.14/Math.max(peak,1e-9))
  plan.heartGain=gain
  for(let j=0;j<dry.length;j++){
   const y=pulse[j]*gain
   dry[j]+=y
   if(stereo)for(const ch of stereo)ch[j]+=y
  }
  return beats
 }
 return {sound,timeline,render,musicEnvelope:beats=>envelopes.get(beats)}
})()


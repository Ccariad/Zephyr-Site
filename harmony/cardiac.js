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
 function render(plan,dry,stereo,fs,pair){
  const beats=timeline(plan,dry,fs)
  if(!beats.length)return []
  let baseEnergy=0,beatEnergy=0
  const channels=stereo||[dry],source=new Float32Array(dry.length)
  for(let j=0;j<dry.length;j++)baseEnergy+=dry[j]*dry[j]
  const bed=Math.sqrt(baseEnergy/dry.length)
  let headroom=.995
  if(!stereo){
   for(const x of dry)headroom=Math.max(headroom,1.12*Math.abs(x))
  }
  for(const [i,p] of beats.entries()){
   const start=Math.round(p.at*fs),length=Math.min(dry.length-start,Math.ceil(.49*p.span*fs))
   let energy=0
   for(let j=0;j<length;j++)energy+=dry[start+j]**2
   const accent=limit((Math.sqrt(energy/length)/(bed+1e-9))**.46,.5,1.3)
   const level=accent*(.72+.28*p.salience)
   for(let j=0;j<length;j++){
    const t=j/fs,theta=tau*t/p.span
    const k=theta<1.5?0:1
    const x=sound(theta,k)
    const edge=Math.min(1,t/.006,(length-1-j)/(.009*fs))
    // Modulate the two pitched O tones with the modeled vibration. This
    // translates part of the same sound above the bass rolloff of tablet speakers.
    const color=1.16*Math.cos(tau*pair[k]*t)+.52*Math.cos(tau*pair[k]*1.5*t)
    const y=level*edge*edge*x*(1+color)
    source[start+j]=y;beatEnergy+=y*y
   }
  }
  // Nine pairs per ten score intervals. Move both sounds together so
  // their internal spacing and tone survive the change of pace.
  const pulses=new Float32Array(dry.length),scheduled=[]
  for(let n=0;n===0||10*n<9*(beats.length-1);n++){
   const pos=n*10/9,i=Math.floor(pos),a=beats[i],b=beats[i+1]||a
   const chosen=beats[Math.round(pos)]
   const start=Math.round((a.at+(b.at-a.at)*(pos-i))*fs)
   const from=Math.round(chosen.at*fs)
   const length=Math.min(Math.ceil(.49*chosen.span*fs),dry.length-start,dry.length-from)
   pulses.set(source.subarray(from,from+length),start)
   const at=start/fs,prev=scheduled.at(-1)
   if(prev)prev.period=at-prev.at
   scheduled.push({...chosen,at,second:at+(chosen.second-chosen.at),period:prev?.period||chosen.period})
  }
  let gain=.0945*1.15*1.05*Math.sqrt(baseEnergy/Math.max(beatEnergy,1e-12))
  for(let j=0;j<dry.length;j++){
   if(!pulses[j])continue
   for(const ch of channels)gain=Math.min(gain,(headroom-Math.abs(ch[j]))/Math.abs(pulses[j]))
  }
  gain=Math.max(0,gain)
  plan.heartGain=gain
  for(let j=0;j<dry.length;j++){
   const y=pulses[j]*gain
   dry[j]+=y
   if(stereo)for(const ch of stereo)ch[j]+=y
  }
  return scheduled
 }
 return {sound,timeline,render}
})()

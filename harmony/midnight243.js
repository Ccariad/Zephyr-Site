// The reference performance is the approved AAC stream. Other inputs use the local piano and strings.
const midnight243=(()=>{
const tag=e=>e.lily243||e.c==='243'?37:e.digit!=null?27+e.digit:/^\d$/.test(e.c)?27+Number(e.c):e.source+1
const original=line=>line.length===7&&line.every((e,i)=>!e.v&&e.t===4*i&&e.dur===4&&tag(e)==='JOAQUIN'.charCodeAt(i)-64)
let master
async function prepare(line){
 if(!original(line))return loadSound(3)
 if(!master)master=(async()=>{
  const r=await fetch('/harmony/magnolia-joaquin.m4a?v=7e61afa9')
  if(!r.ok)throw Error('Could not load Midnight Waltz. Tap Play to retry.')
  const bytes=await r.arrayBuffer()
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')
  if(hash!=='7e61afa996d9e4fbdc97807f2aadc39c2961b868db051b0e108360289d88312c')throw Error('Incomplete recording. Tap Play to retry.')
  const file=new File([bytes],'Midnight-Waltz.m4a',{type:'audio/mp4'})
  const ctx=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,24000)
  const data=await ctx.decodeAudioData(bytes)
  audio=[data.getChannelData(0),data.getChannelData(1)]
  return {file:()=>file,pcm:()=>audio[0].map((v,i)=>(v+audio[1][i])*.5)}
 })().catch(e=>{master=null;throw e})
 return master
}
let audio
function render(out,rate,plan){
 const channels=audio.map(a=>out.map((_,i)=>{
  const s=i*24000/(rate*plan.midnight.factor),j=Math.floor(s)
  return (a[j]||0)*(1-s+j)+(a[j+1]||0)*(s-j)
 }))
 for(let i=0;i<out.length;i++)out[i]=(channels[0][i]+channels[1][i])*.5
 return channels
}
const base=[192,216,243,256,288,324,364.5]
const hz=k=>base[(k%7+7)%7]*2**Math.floor(k/7)
function score(keys,cues,idea,stretch){
 const line=seq,n=line.length,ref=original(line),tags=line.map(tag),factor=stretch*.9
 const events=[],marks=[],knots=[],at=i=>tags[(i+n)%n]
 const seed=tags.reduce((s,q,i)=>(s*31+q+i*7+line[i].t)%65521,13)
 const put=(time,f,level,d,k=0)=>events.push({time:time*factor,f,level,d:d*factor,k,bright:k?3900:4300,pan:k?-.14:Math.tanh(Math.log2(f/320))*.27})
 let end,coda
 if(ref){
  end=39.95;coda=34.97
  for(const [t,note,g] of bench.events)put(t,({C:192,c:204.8,D:216,d:230.4,E:243,F:256,G:288,g:307.2,A:324,a:341.3333,B:364.5})[note[0]]*2**(+note[1]-4),g,.55)
  for(const [i,b] of [0,2,4,6,8,12,22].entries()){
   const pair=heard(line[i]),t=bars[b],span=bars[b+1]-t
   marks.push([t+(i?0:.0582),t+span*[1.5,1.52,1.49,1.45,1.56,1.06,1.62][i]/3,...pair.map(f=>f*(i===2?4:2))])
  }
 }else{
  // Musical sections expand with the input. The turning points follow its interval sequence.
  const pairs=line.map(e=>heard(e)),m=Math.max(n,14+seed%6+Math.min(9,n))
  const first=Math.round(m*(.22+.018*(at(0)%6))),peak=Math.min(m-3,Math.round(m*(.69+.018*(at(n-1)%6))))
  const lengths=[],owners=[],strength=[],starts=[.2]
  for(let j=0;j<m;j++){
   const i=Math.floor(j*n/m),a=at(i),[x,y]=pairs[i]
   const g=j<=first?.43+.61*(j/first)**1.5:j<=peak?.3+1.18*((j-first-1)/(peak-first-1))**1.45:1.18-.86*(j-peak)/(m-peak-1)
   owners.push(i);strength.push(g)
   lengths.push((1.86-.52*g+.065*((a+at(i-1)+j)%5)+.22*Math.abs(Math.log2(x/y)))*(j===peak||j===first?1.31:1))
  }
  const fit=Math.min(1,(39.5+seed%8)/lengths.reduce((x,y)=>x+y))
  for(let d of lengths)starts.push(starts.at(-1)+d*fit)
  coda=starts[m];end=coda+4.7
  knots.push([0,0],[.2,.2],[11.1,starts[first]],[12.96,starts[first+1]],[27.95,starts[peak]],[34.97,coda],[39.95,end])
  let root=0
  for(let j=0;j<m;j++){
   const t=starts[j],b=starts[j+1]-t,g=strength[j],i=owners[j],a=at(i),z=at(i+1),[x,y]=pairs[i]
   const anchor=owners[j-1]!==i,degree=f=>base.indexOf(f*2**Math.ceil(Math.log2(192/f)-1e-8))
   const motif=degree(x),dest=degree(y),dir=Math.sign(y-x)||1
   const answer=.32+.035*((a+z+j)%7)
   root=(motif+14-[0,2,4][(a+z+j+seed)%3])%7
   let low=root-7;if(low>-3)low-=7
   const note=(pos,k,v,d,kind=0)=>put(t+pos*b,hz(k),g*v,Math.min(3.5,d*b+.18),kind)
   note(0,low,.79,1.28)
   if(j>=peak-2&&j<=peak+1)note(.025,low+7,.53,.98)
   const walk=[[4,9,11,7,4],[4,7,9,11,9],[7,4,9,7,11]][(a+j+seed)%3]
   walk.forEach((v,l)=>{if(b>.68||l%2)note([.16,.324,.50,.68,.838][l],low+v,[.32,.44,.24,.37,.22][l],.61)})
   if(j&&j!==first+1&&j<m-1){
    note(0,root,.18,1.18,3)
    note(.02,root+4,.22+.07*g,1.12,3)
   }
   const oct=(j===peak||j===first||j===peak-1?4:2)*(y<x*.7?2:1)
   if(anchor){
    marks.push([t+.035*b,t+answer*b,x*oct,y*oct])
    put(t+.035*b,x*oct,g*.91,b*answer+.33)
    put(t+answer*b,y*oct,g*.82,b*(1-answer)+.23)
   }else{
    const top=motif+7+(g>1?7:0),turn=(j+a+z)%3
    note(.02,top,.96,.58);note(answer,top+dir*(turn+1),.72,.39)
    note(.71,dest+7+(g>.91?7:0),.72,.34)
   }
   if(j>first+1&&j<=peak&&b>.68){
    const count=3+Math.floor(g*4)
    for(let l=0;l<count;l++)note((l+.25)/count,root+[0,2,4,7,9,11,9,7,4][l],.22+.028*l,.24)
    note(0,motif+7,.32,.83,3)
   }else if(b>1&&a%3!==1)note(.82,dest+7+dir,.37,.33)
  }
  const last=degreeOf(pairs.at(-1)[1])
  function degreeOf(f){while(f<192)f*=2;return base.indexOf(f)}
  const close=[[0,4,7,9,11,14],[0,7,11,9,7],[0,4,9,11,14,11,7]][(seed+at(n-1))%3]
  close.forEach((k,j)=>put(coda+j*(.14+.023*(at(0)%5)),hz(last-7+k),.32-j*.022,3.8-j*.23))
 }
 line.forEach((e,i)=>{
  const [t,b,x,y]=marks[i],next=marks[i+1]?.[0]??coda
  e.time=t*factor;e.len=(next-t)*factor
  for(const q of cues.filter(q=>q.v===e.v&&q.t===e.t)){
   const time=(q.answer?b:t)*factor
   Object.assign(q,{time,downbeat:time,len:((q.answer?next:b)*factor-time)})
   Object.assign(keys[q.keyIndex],{time,f:q.answer?y:x})
  }
 })
 events.sort((a,b)=>a.time-b.time);cues.sort((a,b)=>a.time-b.time)
 return {keys,cues,idea,stretch,performance:cues,events,twoPass:true,opening:0,lead:0,beat:coda*factor/(2*n),end:end*factor,coda:coda*factor,resolution:coda*factor,frame:'',anchors:[],chord:[],closingIndex:events.findIndex(e=>e.time>=coda*factor),midnight:{ref,factor,knots,tags,seed}}
}

const bench={"name": "JOAQUIN", "events": [[0.1995, "D2", 0.392], [0.2625, "F5", 0.48], [0.5366, "A2", 0.145], [0.8331, "F3", 0.189], [0.8385, "D4", 0.103], [1.1647, "A3", 0.128], [1.1738, "C5", 0.409], [1.5122, "D3", 0.154], [1.5368, "A3", 0.103], [1.7761, "D5", 0.321], [1.82, "F3", 0.101], [1.9667, "E5", 0.321], [2.06, "A4", 0.071], [2.1337, "F5", 0.556], [2.1434, "a1", 0.454], [2.4404, "F2", 0.168], [2.6981, "F3", 0.219], [2.7113, "A3", 0.12], [2.8712, "A5", 0.474], [2.9829, "D3", 0.148], [3.3102, "a2", 0.178], [3.3179, "F3", 0.12], [3.368, "G5", 0.372], [3.5784, "F2", 0.117], [3.641, "F5", 0.372], [3.78, "G3", 0.087], [3.78, "G4", 0.09], [3.7958, "a3", 0.069], [3.8563, "G2", 0.579], [3.868, "E5", 0.709], [4.1257, "D3", 0.215], [4.3694, "a3", 0.28], [4.3889, "G4", 0.153], [4.6362, "D4", 0.189], [4.6644, "F5", 0.474], [4.9393, "G3", 0.227], [4.942, "E5", 0.474], [4.9443, "D4", 0.153], [5.1753, "a3", 0.15], [5.215, "D5", 0.474], [5.36, "A4", 0.072], [5.4472, "A2", 0.463], [5.4545, "c5", 0.567], [5.7167, "E3", 0.172], [5.9668, "E4", 0.224], [5.9797, "G4", 0.122], [6.2511, "c4", 0.151], [6.2635, "A4", 0.484], [6.579, "E4", 0.122], [6.8048, "A5", 0.38], [7.01, "C5", 0.195], [7.01, "C6", 0.139], [7.01, "F3", 0.105], [7.0243, "A3", 0.082], [7.0908, "C6", 0.85], [7.0974, "F2", 0.694], [7.3391, "C3", 0.257], [7.5569, "A3", 0.335], [7.5595, "F4", 0.183], [7.6821, "D5", 0.116], [7.8001, "C5", 0.569], [7.8037, "C4", 0.226], [8.0601, "D5", 0.569], [8.0652, "F3", 0.273], [8.0762, "C4", 0.183], [8.2878, "A3", 0.179], [8.2993, "F5", 0.569], [8.44, "G3", 0.117], [8.44, "a4", 0.217], [8.44, "a5", 0.155], [8.4532, "a3", 0.092], [8.5138, "a5", 0.948], [8.5179, "G2", 0.774], [8.535, "a4", 0.654], [8.6348, "D3", 0.261], [8.7346, "G3", 0.261], [8.8456, "a3", 0.261], [8.9587, "D3", 0.513], [8.9642, "D4", 0.4], [9.0132, "A4", 0.438], [9.0149, "A5", 0.635], [9.0604, "G5", 0.129], [9.0628, "F4", 0.261], [9.1865, "D4", 0.261], [9.2036, "G4", 0.438], [9.2041, "G5", 0.635], [9.2971, "a3", 0.261], [9.3945, "G2", 0.513], [9.4069, "G3", 0.4], [9.4464, "F4", 0.438], [9.453, "F5", 0.635], [9.5018, "D3", 0.261], [9.6269, "G3", 0.261], [9.6437, "D5", 0.635], [9.6447, "D4", 0.438], [9.7333, "a3", 0.261], [9.76, "A3", 0.136], [9.76, "A4", 0.252], [9.76, "E4", 0.07], [9.76, "F5", 0.179], [9.7726, "c4", 0.107], [9.8329, "F5", 1.101], [9.8482, "A2", 0.899], [9.8498, "F4", 0.76], [9.8546, "A3", 0.677], [9.865, "G4", 0.07], [9.8971, "A4", 0.263], [9.95, "E3", 0.303], [9.97, "E4", 0.07], [10.0059, "c5", 0.308], [10.0569, "A3", 0.303], [10.075, "G4", 0.07], [10.1266, "E5", 0.353], [10.1483, "c4", 0.303], [10.18, "E4", 0.07], [10.2491, "G5", 0.399], [10.2558, "E3", 0.596], [10.2598, "E4", 0.465], [10.285, "G4", 0.07], [10.3522, "D5", 0.15], [10.3611, "G4", 0.303], [10.3612, "A5", 0.444], [10.39, "E4", 0.07], [10.4548, "E5", 0.737], [10.46, "E4", 0.509], [10.4745, "c6", 0.49], [10.4771, "E4", 0.303], [10.495, "G4", 0.07], [10.5663, "c4", 0.303], [10.5981, "E6", 0.535], [10.6, "E4", 0.07], [10.6715, "D5", 0.737], [10.6801, "A3", 0.465], [10.6864, "D4", 0.509], [10.6889, "A2", 0.596], [10.705, "G4", 0.07], [10.7246, "G6", 0.581], [10.7828, "E3", 0.303], [10.81, "E4", 0.07], [10.8797, "c5", 0.737], [10.8892, "A3", 0.303], [10.8917, "c4", 0.509], [10.915, "G4", 0.07], [10.9885, "c4", 0.303], [11.02, "D3", 0.151], [11.02, "D5", 0.199], [11.02, "D5", 0.28], [11.0386, "F3", 0.118], [11.0961, "D5", 1.221], [11.099, "D2", 0.997], [11.1157, "D4", 0.842], [11.1202, "D3", 0.75], [11.1233, "A2", 0.638], [11.167, "D3", 0.638], [11.1944, "F3", 0.638], [11.2193, "A3", 0.638], [11.2412, "D4", 0.638], [11.8942, "D5", 0.167], [12.3201, "A4", 0.818], [12.3364, "A3", 0.564], [12.6141, "D5", 0.818], [12.6232, "D4", 0.564], [12.7905, "F5", 0.818], [12.8039, "F4", 0.564], [12.9558, "g1", 0.285], [12.9617, "C5", 0.349], [13.3275, "d2", 0.106], [13.6446, "C3", 0.138], [13.6567, "G3", 0.075], [13.9979, "d3", 0.093], [14.0634, "G5", 0.298], [14.4111, "d3", 0.075], [14.707, "a5", 0.234], [15.0, "E4", 0.097], [15.0783, "C2", 0.347], [15.0817, "A5", 0.425], [15.3752, "G2", 0.129], [15.6553, "G3", 0.168], [15.657, "C4", 0.092], [15.961, "E3", 0.113], [15.9612, "G5", 0.285], [16.2554, "F5", 0.285], [16.2747, "C3", 0.136], [16.2902, "G3", 0.092], [16.5629, "G2", 0.09], [16.5899, "E5", 0.285], [16.77, "A4", 0.122], [16.77, "F3", 0.066], [16.7857, "A3", 0.052], [16.8458, "F2", 0.436], [16.8559, "F5", 0.534], [17.1119, "C3", 0.162], [17.3554, "A3", 0.211], [17.3596, "F4", 0.115], [17.3676, "A5", 0.358], [17.6264, "C6", 0.456], [17.6277, "C4", 0.142], [17.9082, "F3", 0.171], [17.9272, "C4", 0.115], [18.134, "A5", 0.358], [18.1552, "A3", 0.113], [18.34, "G3", 0.074], [18.34, "a4", 0.137], [18.3542, "a3", 0.058], [18.4199, "G2", 0.49], [18.4262, "a5", 0.6], [18.5312, "D3", 0.165], [18.6504, "G3", 0.165], [18.7807, "a3", 0.165], [18.8865, "A5", 0.402], [18.8958, "D3", 0.325], [18.8961, "D4", 0.253], [19.0136, "F4", 0.165], [19.1234, "D4", 0.165], [19.1277, "G5", 0.402], [19.2537, "a3", 0.165], [19.367, "G2", 0.325], [19.3711, "F5", 0.402], [19.3738, "G3", 0.253], [19.4919, "D3", 0.165], [19.5966, "G3", 0.165], [19.603, "E5", 0.402], [19.7128, "a3", 0.165], [19.76, "C5", 0.11], [19.76, "C5", 0.155], [19.76, "F3", 0.083], [19.7731, "A3", 0.065], [19.8347, "F2", 0.552], [19.8448, "C5", 0.676], [19.8459, "C4", 0.466], [19.953, "C3", 0.186], [20.0504, "F3", 0.186], [20.171, "A3", 0.186], [20.2728, "C3", 0.366], [20.2749, "C4", 0.285], [20.2797, "F4", 0.312], [20.2817, "F5", 0.453], [20.3757, "A5", 0.092], [20.3782, "F4", 0.186], [20.4991, "C4", 0.186], [20.5261, "A4", 0.312], [20.5298, "A5", 0.453], [20.6027, "A3", 0.186], [20.7076, "F2", 0.366], [20.7137, "F3", 0.285], [20.7142, "C6", 0.453], [20.7223, "C5", 0.312], [20.8233, "C3", 0.186], [20.9306, "F3", 0.186], [20.9375, "A4", 0.312], [20.9382, "A5", 0.453], [21.0422, "A3", 0.186], [21.07, "D5", 0.18], [21.07, "D6", 0.128], [21.07, "a2", 0.097], [21.0823, "D3", 0.076], [21.1444, "D6", 0.785], [21.1587, "a1", 0.641], [21.1598, "D5", 0.542], [21.1626, "a2", 0.482], [21.252, "F2", 0.216], [21.3509, "a2", 0.216], [21.4493, "D3", 0.216], [21.56, "F2", 0.425], [21.5619, "C6", 0.526], [21.5646, "F3", 0.331], [21.5759, "C5", 0.363], [21.6481, "a5", 0.107], [21.6672, "a3", 0.216], [21.7579, "F3", 0.216], [21.7722, "a5", 0.526], [21.773, "a4", 0.363], [21.8625, "D3", 0.216], [21.9672, "a2", 0.331], [21.9735, "A5", 0.526], [21.974, "a1", 0.425], [21.9859, "A4", 0.363], [22.08, "F2", 0.216], [22.1739, "a2", 0.216], [22.1762, "G4", 0.363], [22.1789, "G5", 0.526], [22.2704, "D3", 0.216], [22.3, "D4", 0.057], [22.3, "E5", 0.146], [22.3, "E5", 0.205], [22.3, "G3", 0.11], [22.3112, "a3", 0.087], [22.3774, "E5", 0.894], [22.3878, "G2", 0.73], [22.3902, "E4", 0.617], [22.3933, "E4", 0.057], [22.4003, "G3", 0.549], [22.4818, "D3", 0.246], [22.4867, "D4", 0.057], [22.5699, "G4", 0.413], [22.5714, "G3", 0.246], [22.5728, "G5", 0.599], [22.58, "E4", 0.057], [22.6531, "a3", 0.246], [22.6733, "D4", 0.057], [22.7513, "D4", 0.377], [22.7517, "a5", 0.599], [22.7618, "D3", 0.484], [22.7641, "a4", 0.413], [22.7667, "E4", 0.057], [22.8264, "a5", 0.122], [22.8402, "E4", 0.246], [22.86, "D4", 0.057], [22.9344, "D6", 0.599], [22.9363, "D4", 0.246], [22.9499, "D5", 0.413], [22.9533, "E4", 0.057], [23.0328, "a3", 0.246], [23.0467, "D4", 0.057], [23.119, "G2", 0.484], [23.1261, "E5", 0.413], [23.1296, "G3", 0.377], [23.1344, "E6", 0.599], [23.14, "E4", 0.057], [23.2176, "D3", 0.246], [23.2333, "D4", 0.057], [23.3056, "D6", 0.599], [23.3151, "G3", 0.246], [23.3265, "D5", 0.413], [23.3267, "E4", 0.057], [23.4134, "a3", 0.246], [23.42, "A2", 0.124], [23.42, "C6", 0.163], [23.42, "E3", 0.064], [23.42, "E5", 0.23], [23.4307, "c3", 0.097], [23.494, "C6", 1.003], [23.4974, "A1", 0.819], [23.5038, "C5", 0.692], [23.5092, "G3", 0.064], [23.5126, "A2", 0.616], [23.5861, "E2", 0.276], [23.5983, "E3", 0.064], [23.6745, "A2", 0.276], [23.6816, "a5", 0.672], [23.6875, "G3", 0.064], [23.6929, "a4", 0.463], [23.7694, "c3", 0.276], [23.7767, "E3", 0.064], [23.8582, "E2", 0.543], [23.8584, "A5", 0.672], [23.8655, "E3", 0.423], [23.8658, "G3", 0.064], [23.8691, "A4", 0.463], [23.9229, "A5", 0.137], [23.9376, "G3", 0.276], [23.955, "E3", 0.064], [24.0291, "E3", 0.276], [24.0427, "G5", 0.672], [24.0442, "G3", 0.064], [24.0461, "G4", 0.463], [24.1285, "c3", 0.276], [24.1333, "E3", 0.064], [24.207, "F5", 0.672], [24.2081, "A2", 0.423], [24.2135, "A1", 0.543], [24.2225, "G3", 0.064], [24.225, "F4", 0.463], [24.2938, "E2", 0.276], [24.3117, "E3", 0.064], [24.3832, "E5", 0.672], [24.3892, "A2", 0.276], [24.3988, "E4", 0.463], [24.4008, "G3", 0.064], [24.4897, "c3", 0.276], [24.49, "A3", 0.072], [24.49, "D3", 0.14], [24.49, "D5", 0.185], [24.49, "F5", 0.26], [24.5005, "F3", 0.11], [24.5679, "D5", 1.134], [24.5775, "D4", 0.072], [24.5787, "D2", 0.926], [24.5788, "D4", 0.782], [24.5899, "D3", 0.697], [24.6502, "A2", 0.312], [24.665, "A3", 0.072], [24.7437, "D3", 0.312], [24.745, "F5", 0.759], [24.7504, "F4", 0.524], [24.7525, "D4", 0.072], [24.826, "F3", 0.312], [24.84, "A3", 0.072], [24.9194, "A3", 0.478], [24.9207, "A4", 0.524], [24.9271, "A5", 0.759], [24.9275, "D4", 0.072], [24.9283, "A2", 0.614], [24.9835, "A5", 0.155], [25.0089, "D4", 0.312], [25.015, "A3", 0.072], [25.0936, "D5", 0.524], [25.0971, "D6", 0.759], [25.1014, "A3", 0.312], [25.1025, "D4", 0.072], [25.1793, "F3", 0.312], [25.19, "A3", 0.072], [25.2611, "F6", 0.759], [25.2686, "D2", 0.614], [25.2721, "D3", 0.478], [25.2774, "F5", 0.524], [25.2775, "D4", 0.072], [25.3573, "A2", 0.312], [25.365, "A3", 0.072], [25.4456, "D3", 0.312], [25.4525, "D4", 0.072], [25.4528, "E6", 0.759], [25.461, "E5", 0.524], [25.5275, "F3", 0.312], [25.54, "D4", 0.081], [25.54, "D6", 0.206], [25.54, "G3", 0.156], [25.54, "G5", 0.29], [25.5504, "a3", 0.122], [25.6136, "D6", 1.264], [25.6144, "G2", 1.032], [25.6267, "G4", 0.081], [25.6339, "D5", 0.872], [25.6379, "G3", 0.777], [25.6978, "D3", 0.348], [25.7133, "D4", 0.081], [25.7845, "a5", 0.847], [25.7874, "G3", 0.348], [25.8, "G4", 0.081], [25.8035, "a4", 0.584], [25.8777, "a3", 0.348], [25.8867, "D4", 0.081], [25.9603, "D3", 0.684], [25.965, "D4", 0.534], [25.9726, "G5", 0.847], [25.9733, "G4", 0.081], [25.9817, "G4", 0.584], [26.0288, "G5", 0.173], [26.0463, "G4", 0.348], [26.06, "D4", 0.081], [26.1354, "a5", 0.847], [26.143, "D4", 0.348], [26.1467, "G4", 0.081], [26.1558, "a4", 0.584], [26.2191, "a3", 0.348], [26.2333, "D4", 0.081], [26.3158, "G2", 0.684], [26.3187, "G3", 0.534], [26.32, "D5", 0.584], [26.32, "G4", 0.081], [26.3202, "D6", 0.847], [26.3973, "D3", 0.348], [26.4067, "D4", 0.081], [26.4804, "G3", 0.348], [26.4849, "E6", 0.847], [26.4933, "G4", 0.081], [26.4989, "E5", 0.584], [26.58, "A2", 0.172], [26.58, "A5", 0.319], [26.58, "E3", 0.089], [26.58, "c6", 0.227], [26.5819, "a3", 0.348], [26.5929, "c3", 0.135], [26.6623, "c6", 1.395], [26.6645, "A1", 1.139], [26.6679, "A2", 0.858], [26.6765, "c5", 0.963], [26.6875, "G3", 0.089], [26.7199, "A4", 0.333], [26.7659, "E2", 0.384], [26.795, "E3", 0.089], [26.8019, "A5", 0.934], [26.8086, "A4", 0.645], [26.8352, "c5", 0.39], [26.8775, "A2", 0.384], [26.9025, "G3", 0.089], [26.9207, "c6", 0.934], [26.9306, "c5", 0.645], [26.9587, "E5", 0.448], [26.9781, "c3", 0.384], [27.01, "E3", 0.089], [27.05, "E6", 0.934], [27.0531, "E5", 0.645], [27.0721, "G5", 0.506], [27.0956, "E2", 0.755], [27.0961, "E3", 0.589], [27.1175, "G3", 0.089], [27.1723, "G5", 0.645], [27.1758, "G6", 0.934], [27.1863, "c6", 0.19], [27.2017, "G3", 0.384], [27.2034, "A5", 0.563], [27.225, "E3", 0.089], [27.2901, "E6", 0.934], [27.2986, "E3", 0.384], [27.3018, "E5", 0.645], [27.3112, "c6", 0.621], [27.3325, "G3", 0.089], [27.4151, "c3", 0.384], [27.4305, "c6", 0.934], [27.4413, "E6", 0.678], [27.4485, "c5", 0.645], [27.5191, "A1", 0.755], [27.5206, "A5", 0.934], [27.5245, "A2", 0.589], [27.5273, "A4", 0.645], [27.5508, "G6", 0.736], [27.87, "D3", 0.212], [27.87, "D5", 0.394], [27.87, "F6", 0.364], [27.8872, "F3", 0.167], [27.9461, "D2", 1.406], [27.9547, "F5", 1.188], [27.9555, "F6", 1.722], [27.966, "D3", 1.059], [27.9699, "A2", 0.901], [28.0008, "D3", 0.901], [28.0376, "F3", 0.901], [28.0609, "A3", 0.901], [28.0961, "D4", 0.901], [28.3483, "D3", 0.521], [28.5035, "F3", 0.521], [28.6725, "A3", 0.521], [28.6784, "A5", 0.235], [28.8, "C6", 1.153], [28.8078, "C5", 0.796], [28.824, "D4", 0.521], [28.9975, "F3", 0.521], [29.1035, "A5", 1.153], [29.1116, "A4", 0.796], [29.1586, "A3", 0.521], [29.3068, "D4", 0.521], [29.3806, "F5", 1.153], [29.3829, "F4", 0.796], [29.4712, "F3", 0.521], [29.59, "F5", 0.262], [29.59, "a2", 0.141], [29.59, "a5", 0.186], [29.6045, "D3", 0.111], [29.665, "a5", 1.145], [29.6735, "a1", 0.935], [29.6754, "a4", 0.79], [29.6939, "a2", 0.704], [29.7983, "F2", 0.315], [29.9085, "a2", 0.315], [29.9236, "A5", 0.766], [29.9334, "A4", 0.529], [30.0354, "D3", 0.315], [30.1458, "F3", 0.483], [30.1464, "F2", 0.619], [30.1524, "G5", 0.766], [30.165, "G4", 0.529], [30.2704, "a3", 0.315], [30.2715, "G5", 0.156], [30.3926, "F3", 0.315], [30.3982, "F5", 0.766], [30.408, "F4", 0.529], [30.517, "D3", 0.315], [30.6289, "a1", 0.619], [30.6352, "E5", 0.766], [30.6413, "a2", 0.483], [30.6536, "E4", 0.529], [30.7513, "F2", 0.315], [30.8767, "a2", 0.315], [30.8865, "D5", 0.766], [30.9053, "D4", 0.529], [31.0077, "D3", 0.315], [31.04, "A2", 0.103], [31.04, "E5", 0.192], [31.04, "c5", 0.137], [31.0579, "c3", 0.081], [31.1189, "A1", 0.685], [31.1257, "c5", 0.839], [31.1331, "A2", 0.516], [31.1336, "c4", 0.579], [31.422, "E2", 0.254], [31.6944, "E3", 0.331], [31.708, "G3", 0.181], [31.7683, "E4", 0.388], [31.7726, "E5", 0.562], [31.8813, "A5", 0.115], [32.0091, "c3", 0.223], [32.057, "A5", 0.562], [32.0626, "A4", 0.388], [32.3352, "A2", 0.269], [32.3421, "E3", 0.181], [32.4764, "G5", 0.562], [32.4895, "G4", 0.388], [32.6107, "E2", 0.177], [32.6878, "F5", 0.562], [32.6986, "F4", 0.388], [32.9044, "D2", 0.383], [32.9169, "E5", 0.469], [33.2645, "A2", 0.142], [33.5816, "D4", 0.101], [33.5823, "F3", 0.185], [33.9332, "A3", 0.125], [34.0214, "D5", 0.4], [34.3181, "A3", 0.101], [34.6239, "A4", 0.314], [34.9615, "D2", 0.249], [35.003, "D3", 0.188], [35.0791, "A2", 0.148], [35.1047, "D5", 0.305], [35.1863, "D3", 0.148], [35.3026, "F3", 0.148], [35.4081, "A3", 0.148], [35.5012, "D4", 0.148], [35.9151, "A4", 0.14], [36.5115, "D4", 0.129]], "end": 39.95, "starts": [0.2, 3.8600000000000003, 7.09, 9.84, 12.959999999999999, 19.839999999999996, 27.949999999999996]}
const bars=[.2,2.14,3.86,5.44,7.09,8.52,9.84,11.1,12.96,15.08,16.85,18.42,19.84,21.15,22.38,23.5,24.57,25.62,26.66,27.95,29.67,31.12,32.91,34.97,37.13]

function flower(svg,plan,letters,paths){
 const ns=svg.namespaceURI, N=letters.length
 svg.setAttribute('viewBox','0 0 800 800');svg.setAttribute('aria-label','Magnolia · Tchaikovsky');svg.replaceChildren()
 const node=(tag,attrs,parent=svg)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el}
 const paper=node('g',{id:'melody','data-flower':'Magnolia','data-design':'harmonic-magnolia-1',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})
 const guides=node('g',{id:'roseGuide','pointer-events':'none'}),layers=Array.from({length:4},()=>node('g',{},paper)),jobs=[]
 if(!N)return
 const TAU=Math.PI*2,cl=x=>Math.min(1,Math.max(0,x)),mix=(a,b,u)=>a+(b-a)*u
 const music=plan.events.filter(e=>Number.isFinite(e.time)&&e.time>=0&&e.time<=plan.end).slice().sort((a,b)=>a.time-b.time)
 const attacks=[...new Set(music.map(e=>e.time))],first=attacks[0]??0,last=attacks.at(-1)??plan.end
 const final=Math.min(plan.end,Math.max(first+.01,last)),span=Math.max(.01,final-first)
 const ink=letters.map(drawingInk),pairs=letters.map(e=>heard(e)),d=pairs.map(([a,b])=>Math.log2(b/a)),p=pairs.map(([a])=>Math.log2(a/192))
 const near=(t,a=first,b=final)=>{let best=Math.max(a,Math.min(b,t)),err=Infinity;for(const x of attacks)if(x>=a&&x<=b&&Math.abs(x-t)<err){best=x;err=Math.abs(x-t)}return best}
 const point=(ang,r,x=0)=>{let X=r*Math.cos(ang)-x*Math.sin(ang),Y=r*Math.sin(ang)+x*Math.cos(ang),s=Math.min(1,337/Math.max(1,Math.hypot(X,Y)));return [+(400+X*s).toFixed(2),+(400+Y*s).toFixed(2)]}
 const xy=v=>v.join(' '),path=v=>'M'+xy(v[0])+' C'+v.slice(1).map(xy).join(' '),reverse=v=>v.slice().reverse()
 function draw(layer,pts,col,w,o,start,end,lead=false){
  start=Math.max(first,Math.min(final-.005,start));end=Math.max(start+.005,Math.min(final,end))
  const el=node('path',{d:path(pts),stroke:col,'stroke-width':w,opacity:o,visibility:'hidden','data-start':start,'data-end':end},layers[layer])
  const L=el.getTotalLength();if(!(L>0))return
  el.setAttribute('stroke-dasharray',L+' '+(L+1));el.setAttribute('stroke-dashoffset',L)
  const pen=lead?node('circle',{r:4.4,fill:'#fafcff',stroke:col,'stroke-width':1.8,visibility:'hidden'},guides):null
  const clock=music.filter(e=>e.time>=start-.15&&e.time<=end),steps=128,v=[0];let prev=-1
  for(let j=0;j<steps;j++){
   const u=(j+.5)/steps,t=mix(start,end,u);let g=.50
   for(const e of clock)g+=Math.min(2.5,Math.max(.12,e.level??.45))*1.65*Math.exp(-(((t-e.time-.035)/.072)**2))
   v.push(v[j]+g*(.42+.58*Math.sin(Math.PI*u)**.55))
  }
  jobs.push(t=>{
   const f=cl((t-start)/(end-start)),k=f*steps,i=Math.min(steps-1,Math.floor(k)),u=mix(v[i],v[i+1],k-i)/v[steps]
   if(u===prev)return;prev=u
   el.setAttribute('visibility',u>0?'visible':'hidden');el.setAttribute('stroke-dashoffset',L*(1-u))
   if(pen){const moving=t>=start&&t<end;pen.setAttribute('visibility',moving?'visible':'hidden');if(moving){const q=el.getPointAtLength(L*u);pen.setAttribute('cx',q.x);pen.setAttribute('cy',q.y)}}
  })
 }
 // Intervals set the angular sectors and sizes. The order of the letters sets the sequence of entrances.
 const slots=[]
 letters.forEach((e,i)=>{
  const count=N===1?([2,8,13,7,5][e.k]||5):N<=12?1+(Math.abs(d[i])>.18?1:0)+(N<=3?1:0):1
  for(let j=0;j<count;j++)slots.push({i,j,count,weight:1+.72*Math.abs(d[i])+.28*Math.abs(d[(i+1)%N]-d[i])+.09*j})
 })
 const M=slots.length,turn=p.reduce((a,b,i)=>a+(i+1)*(b+.5*d[i]),0)*Math.PI/Math.max(1,N)
 const order=[];for(let j=0;j<Math.ceil(M/2);j++){order.push(j);if(j+Math.ceil(M/2)<M)order.push(j+Math.ceil(M/2))}
 const sorted=Array(M);slots.forEach((s,k)=>sorted[order[k]]=s)
 const total=sorted.reduce((a,s)=>a+s.weight,0);let acc=0
 for(const s of sorted){s.angle=-Math.PI/2+turn+TAU*(acc+.5*s.weight)/total;acc+=s.weight}
 const cues=plan.performance.filter(q=>!q.answer),answers=plan.performance.filter(q=>q.answer)
 const coda=Math.max(first,Math.min(final,plan.resolution??first+.86*span))
 function windowFor(s){
  const q=cues.find(q=>q.id===s.i)??cues[s.i],a=answers.find(q=>q.id===s.i)??answers[s.i]
  const start=Math.max(first,Math.min(coda,q?.time??first+span*s.i/N)),next=cues.filter(x=>x.time>start+.001).sort((a,b)=>a.time-b.time)[0]?.time??coda
  const end=Math.max(start+.01,Math.min(final,next)),dur=end-start
  const t=s.j===0?start:near(start+dur*s.j/s.count,start,end)
  const localEnd=Math.min(end,t+dur*1.4/s.count)
  const reply=s.j===0?Math.max(t,Math.min(end,a?.time??t+dur*.45)):near(t+dur/(s.count*2),t,localEnd)
  return [t,reply,Math.min(final,Math.max(reply+Math.min(.35,dur*.2),localEnd+dur*.19/s.count))]
 }
 // Two long, differently directed strokes are already moving on the first sound.
 const opening=Math.min(final,first+Math.max(.45,span*.13)),root=slots[0].angle,other=slots[Math.floor(M/2)].angle,spread=.25+Math.abs(d[0])*.32
 for(const [j,A] of [root,other].entries()){
  const C=shadeNote(ink[0],.64),r=255+47*Math.min(1,Math.abs(d[0])),S=j?1:-1
  draw(0,[point(A-S*spread,102),point(A-S*.8,162),point(A+S*.24,r,36),point(A+S*.65,r-15),point(A+S*.9,r-22),point(A+S*1.02,220),point(A+S*1.22,156)],C,2.05,.92,first,opening,true)
 }
 for(const [k,s] of slots.entries()){
  const {i,j,count}=s,delta=d[i],neighbor=d[(i+1)%N],A=s.angle,sgn=delta<0?-1:1
  const outer=j===0||N<=2||((i+j)%3===0),R=Math.min(330,(outer?273:211)+49*Math.abs(delta)+23*Math.sin(TAU*(p[i]+neighbor/2+j/count)))
  const W=Math.min(115,(outer?98:75)*(1+.22*Math.abs(neighbor)-.32*Math.abs(delta))*Math.min(1,13/Math.max(8,M)))
  const H=sgn*(17+38*Math.abs(delta))+20*Math.sin(TAU*neighbor),r=91+8*Math.sin(TAU*p[i])
  const P=(u,x)=>point(A,r+(R-r)*u,x*W+H*u*(1-u))
  const L=[P(0,0),P(.16,-.68),P(.63,-1.13),P(.87,-.47),P(1.025,-.24),P(1.035,.03),P(.99,.22)]
  const U=[P(0,0),P(.18,.76),P(.68,1.18),P(.88,.70),P(1.015,.55),P(1.025,.38),P(.99,.22)]
  const col=ink[i],dark=shadeNote(col,.60),[t,b,e]=windowFor(s),layer=outer?1:2
  draw(layer,L,dark,2.05,.96,t,e,true)
  draw(layer,reverse(U),col,1.8,.96,b,e,true)
  // Fine interpolated curves create depth without a painted petal fill.
  const strands=M>24?4:9+Math.round(5*Math.abs(delta))
  for(let z=1;z<=strands;z++){
   const u=z/(strands+1),v=L.map((pt,h)=>[mix(pt[0],U[h][0],u),mix(pt[1],U[h][1],u)])
   const start=near(mix(t,e,.16+.47*u),t,e),finish=Math.max(start+.005,e)
   draw(layer,z%3===0?reverse(v):v,z%4===0?dark:col,z%4===0?1.08:.63,z%4===0?.65:.32+.21*Math.sin(Math.PI*u),start,finish)
  }
  // A curved inner fold grows from the same mathematical sector, never a floating decoration.
  const fold=[P(.04,0),P(.22,-.22*sgn),P(.45,.32*sgn),P(.62,.37*sgn),P(.74,.40*sgn),P(.90,.11),P(.99,.22)]
  draw(layer,fold,dark,1.35,.76,near(mix(t,b,.45),t,b),e)
 }
 // Reserve opposing structural returns for the last musical phrase, ending at the final attack.
 const close=Math.max(first,Math.min(final-.005,coda)),lastAngle=slots.at(-1).angle
 for(const [j,A] of [lastAngle,lastAngle+Math.PI+Math.PI*d.at(-1)/4].entries()){
  const s=j?-1:1,r=125+70*Math.abs(d.at(-1)),col=shadeNote(ink.at(-1),.62)
  const pts=[point(A,97),point(A+s*.32,176),point(A+s*.90,r+57),point(A+s*1.22,r),point(A+s*1.55,r-13),point(A+s*1.70,114),point(A+s*1.9,92)]
  draw(3,j?reverse(pts):pts,col,1.7,.9,close,final,true)
 }
 illuminate=followNotes(letters,[...new Set(letters.map(jewel))],plan.performance)
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){for(const j of jobs)j(Math.min(t,final))}}
}
return {score,prepare,render,draw:flower}
})()

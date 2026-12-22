// Harmony 243 — Beethoven XVI. Approved recording and independent name scores.
// Acoustic upright piano: existing VSCO-2-CE CC0 sample bank.
const beethoven243=(()=>{
const approvedName='JOAQUIN', approvedDigest='92b92fa4ea55b557b71d30956359c26365d3a493d444f35d86be18148e05d116';
const approvedURL='/harmony/beethoven-joaquin-92b92fa4.m4a';
const approvedRows=[[0.04,324.0,0.3887,91,0],[0.048,162.0,0.774583,81,1],[0.466609,384,0.121117,80,0],[0.475089,192,0.38025,69,1],[0.488656,243.0,0.38025,66,1],[0.604957,364.5,0.2535,84,0],[0.885,243.0,0.5408,97,0],[0.89457,121.5,0.774583,81,1],[1.320776,151.703703704,0.38025,69,1],[1.330283,182.25,0.38025,66,1],[1.448456,324.0,0.259133,79,0],[1.73,243.0,0.3795,78,0],[1.738,192,0.75625,68,1],[2.005923,288.0,0.33,54,1],[2.134345,288.0,0.11825,74,0],[2.271869,324.0,0.2475,80,0],[2.279201,486.0,0.33,56,1],[2.555,256.0,0.374,87,0],[2.568536,128.0,0.75625,68,1],[2.84079,192,0.33,54,1],[2.97214,324.0,0.12925,80,0],[3.098988,384,0.2585,85,0],[3.120146,324.0,0.33,56,1],[3.38,384,0.509833,94,0],[3.388,96.0,0.737917,89,1],[3.795997,243.0,0.36225,77,1],[3.809003,288.0,0.36225,74,1],[3.912321,486.0,0.115383,86,0],[4.053749,432.0,0.115383,82,0],[4.185,192,0.372983,102,0],[4.19248,96.0,0.737917,89,1],[4.586824,288.0,0.115383,85,0],[4.597696,144.0,0.36225,77,1],[4.617834,243.0,0.36225,74,1],[4.713664,384,0.252233,92,0],[4.99,486.0,0.370667,98,0],[4.998,162.0,0.733333,93,1],[5.265523,243.0,0.32,79,1],[5.397361,576.0,0.114667,90,0],[5.526309,648.0,0.24,103,0],[5.526819,384,0.32,81,1],[5.787951,486.0,0.386667,81,0],[5.795369,648.0,0.386667,77,0],[5.79566,768,0.370667,108,0],[5.804157,162.0,0.733333,93,1],[6.05789,243.0,0.32,79,1],[6.198774,729.0,0.114667,99,0],[6.318777,648.0,0.250667,101,0],[6.324619,324.0,0.32,81,1],[6.59,512.0,0.485667,96,0],[6.598,128.0,0.710417,90,1],[6.994239,162.0,0.34875,78,1],[7.002679,192,0.34875,75,1],[7.099327,648.0,0.111083,104,0],[7.230492,576.0,0.111083,98,0],[7.365,486.0,0.369417,107,0],[7.377966,121.5,0.710417,90,1],[7.756865,576.0,0.111083,100,0],[7.756989,151.703703704,0.34875,78,1],[7.786579,182.25,0.34875,75,1],[7.87888,729.0,0.24025,107,0],[8.14,768,0.350267,114,0],[8.14,486.0,0.345333,92,0],[8.147457,648.0,0.345333,88,0],[8.148,162.0,0.678333,106,1],[8.502463,729.0,0.111,101,0],[8.520434,192,0.333,94,1],[8.542005,243.0,0.333,91,1],[8.638693,648.0,0.226933,106,0],[8.882082,606.814814815,0.345333,99,0],[8.882985,729.0,0.345333,95,0],[8.883781,972.0,0.345333,119,0],[8.89439,121.5,0.678333,106,1],[9.250559,151.703703704,0.333,94,1],[9.257008,864.0,0.113467,108,0],[9.269014,216.0,0.333,91,1],[9.365092,768,0.115933,104,0],[9.495841,729.0,0.111,97,0],[9.62,648.0,0.78375,96,0],[9.628,162.0,0.78375,72,1],[9.764163,243.0,0.5985,53,1],[9.776579,192,0.5985,53,1],[10.48217,486.0,0.399,79,0],[10.48443,162.0,0.78375,72,1],[10.61658,243.0,0.5985,53,1],[10.621596,384,0.5985,53,1],[10.7,216.0,0.284,88,0],[10.708,108.0,0.544333,89,1],[10.710618,162.0,0.544333,85,1],[10.992762,256.0,0.153833,92,0],[11.173333,324.0,0.307667,105,0],[11.296816,256.0,0.295833,76,1],[11.310136,324.0,0.295833,72,1],[11.527416,432.0,0.165667,106,0],[11.711296,512.0,0.165667,113,0],[11.7689,108.0,0.355,96,1],[11.779106,216.0,0.355,92,1],[11.877852,648.0,0.213,117,0],[12.12,288.0,0.208333,103,0],[12.128,144.0,0.333333,94,1],[12.137292,216.0,0.333333,90,1],[12.324928,364.5,0.102083,99,0],[12.426896,432.0,0.097917,104,0],[12.493214,182.25,0.229167,78,1],[12.495321,256.0,0.229167,74,1],[12.530982,576.0,0.1,110,0],[12.63831,486.0,0.1,101,0],[12.745,384,0.322917,112,0],[12.752357,96.0,0.5,93,1],[12.759476,144.0,0.5,89,1],[12.766986,243.0,0.5,85,1],[13.113194,486.0,0.083333,94,0],[13.172337,144.0,0.166667,75,1],[13.217461,576.0,0.147917,104,0],[13.37,972.0,0.448,94,0],[13.378,192,0.224,64,1],[13.561281,288.0,0.224,69,1],[13.75341,243.0,0.224,64,1],[13.842342,864.0,0.084,83,0],[13.932759,162.0,0.224,67,1],[13.93316,768,0.252,88,0],[14.119198,243.0,0.224,68,1],[14.213261,576.0,0.084,78,0],[14.306374,512.0,0.169867,83,0],[14.307593,192,0.224,71,1],[14.49,486.0,0.1274,99,0],[14.498,108.0,0.326667,92,1],[14.506444,162.0,0.326667,88,1],[14.508994,256.0,0.326667,84,1],[14.653333,432.0,0.179667,110,0],[14.85168,512.0,0.076767,99,0],[14.866957,121.5,0.187833,94,1],[14.870063,182.25,0.187833,90,1],[14.9375,648.0,0.076767,108,0],[15.022518,768,0.109433,115,0],[15.074203,303.407407407,0.245,99,1],[15.077883,432.0,0.245,95,1],[15.146631,729.0,0.114333,109,0],[15.260563,606.814814815,0.076767,103,0],[15.3123,121.5,0.147,103,1],[15.342797,486.0,0.115967,111,0],[15.47,324.0,0.375833,91,0],[15.478,162.0,0.403167,76,1],[15.823852,243.0,0.403167,72,1],[15.892417,384,0.239167,85,0],[16.157533,486.0,0.3075,88,0],[16.162053,192,0.403167,73,1],[16.499485,128.0,0.403167,74,1],[16.500928,648.0,0.56375,96,0],[16.848837,192,0.403167,72,1],[17.090655,486.0,0.187917,85,0],[17.186323,324.0,0.403167,77,1],[17.318754,384,0.187917,80,0],[17.52,972.0,0.59125,83,0],[17.528,192,0.43,70,1],[17.888393,288.0,0.43,70,1],[18.151187,864.0,0.250833,80,0],[18.250149,243.0,0.43,73,1],[18.419312,768,0.43,86,0],[18.608769,216.0,0.43,76,1],[18.90465,729.0,0.179167,83,0],[18.958762,324.0,0.43,79,1],[19.133682,648.0,0.215,89,0],[19.320152,121.5,0.43,88,1],[19.405413,606.814814815,0.258,97,0],[19.67,648.0,0.222333,99,0],[19.678,162.0,0.270667,84,1],[19.916033,768,0.111167,101,0],[19.918243,243.0,0.270667,88,1],[20.035752,972.0,0.111167,104,0],[20.148829,1296.0,0.222333,108,0],[20.159632,324.0,0.270667,91,1],[20.396945,1152.0,0.10875,103,0],[20.404888,128.0,0.270667,95,1],[20.510293,1024.0,0.10875,105,0],[20.632554,972.0,0.10875,108,0],[20.645475,192,0.270667,99,1],[20.756343,864.0,0.10875,110,0],[20.879629,768,0.10875,112,0],[20.891717,121.5,0.270667,103,1],[20.999154,729.0,0.113583,114,0],[21.12,648.0,0.0915,109,0],[21.128,81.0,0.315167,102,1],[21.137135,162.0,0.315167,98,1],[21.143098,243.0,0.315167,94,1],[21.227241,768,0.0915,111,0],[21.324364,972.0,0.0915,113,0],[21.430338,1296.0,0.142333,118,0],[21.539606,192,0.294833,105,1],[21.539705,128.0,0.294833,109,1],[21.541052,324.0,0.294833,101,1],[21.582099,1152.0,0.0915,111,0],[21.685058,972.0,0.0915,113,0],[21.77619,768,0.0915,115,0],[21.877689,648.0,0.0915,117,0],[21.943827,60.75,0.382267,115,1],[21.951634,121.5,0.382267,111,1],[21.952582,216.0,0.382267,103,1],[21.955454,182.25,0.382267,107,1],[21.987246,972.0,0.0915,120,0],[22.086134,1213.62962963,0.0915,121,0],[22.182271,1458.0,0.142333,123,0],[22.34,1296.0,0.205,124,0],[22.348,81.0,0.478333,116,1],[22.360413,162.0,0.478333,112,1],[22.366086,192,0.478333,108,1],[22.371464,243.0,0.478333,104,1],[22.607884,972.0,0.123,115,0],[22.755831,768,0.123,117,0],[22.891668,648.0,0.123,119,0],[22.900088,121.5,0.464667,122,1],[22.900428,182.25,0.464667,118,1],[22.91423,216.0,0.464667,114,1],[22.922159,303.407407407,0.464667,110,1],[23.018547,972.0,0.123,121,0],[23.154939,1296.0,0.232333,125,0],[23.436747,648.0,0.519333,120,0],[23.438251,648.0,0.492,127,0],[23.439034,486.0,0.519333,124,0],[23.446507,81.0,0.519333,127,1],[23.448137,768,0.519333,116,0],[23.450899,162.0,0.519333,123,1],[23.457411,972.0,0.519333,112,0],[23.458462,243.0,0.519333,119,1],[23.467441,1296.0,0.519333,108,0],[23.467618,324.0,0.519333,115,1],[23.476496,384,0.519333,111,1]];
const approvedAnchors=[[0.04,0.885,324.0,243.0,91,97],[1.73,2.555,243.0,256.0,78,87],[3.38,4.185,384,192,94,102],[6.59,7.365,512.0,486.0,96,107],[10.7,11.173333,216.0,324.0,88,105],[12.12,12.745,288.0,384,103,112],[14.49,14.653333,486.0,432.0,99,110]];
const approvedCoda=19.67;
let master=null,masterFile=null,loading=null;
const mod=(n,m)=>(n%m+m)%m;
const piano=()=>['0','17'].includes(choiceId());
const matches=line=>line.length===approvedName.length&&line.every((e,i)=>!e.v&&e.source===approvedName.charCodeAt(i)-65&&e.t===4*i&&e.dur===4&&e.accent===(i%4===0)&&e.digit==null&&(e.c===approvedName[i]||e.c==='♪'));
const usesRecording=line=>choiceId()==='17'||(piano()&&matches(line));
async function prepare(line){
 if(!usesRecording(line)||masterFile)return;
 if(!loading)loading=(async()=>{
  const r=await fetch(approvedURL,{signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error('audio fetch failed');
  const bytes=await r.arrayBuffer();
  if(bytes.byteLength!==762494)throw Error('audio size mismatch');
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
  if(digest!==approvedDigest)throw Error('audio checksum mismatch');
  const file=new File([bytes],approvedURL.split('/').pop(),{type:'audio/mp4'});
  try{
   const Context=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   const decoded=await new Context(2,1,24000).decodeAudioData(bytes);
   if(decoded.numberOfChannels===2&&Math.abs(decoded.duration-24.88)<.12)master=decoded;
  }catch{/* A native player can still play the verified file. */}
  masterFile=file;
 })().finally(()=>{loading=null});
 try{await loading}catch{throw Error('The approved Beethoven recording could not load. Tap Play to retry.')}
}
// Choose pitches from the name's exact directed intervals, not a transposed Joaquin score.
const pitchClasses=[1,256/243,9/8,32/27,81/64,4/3,729/512,3/2,128/81,27/16,16/9,243/128];
const pitches=Array.from({length:72},(_,i)=>48*pitchClasses[i%12]*2**Math.floor(i/12));
const chroma=f=>mod(Math.round(12*Math.log2(f/192)),12);
const cost=(x,y)=>Math.abs(Math.log2(x/y))*12;
const closest=(f,lo,hi)=>pitches.filter(p=>p>=lo&&p<=hi).reduce((a,b)=>cost(a,f)<=cost(b,f)?a:b);
function choosePair(e,prior,progress,salt,home,first){
 const p=catalog[e.source],ratio=p.m/p.n;
 if((first&&e.source===14)||e.source===14&&home===243)return [243/2**e.v,256/2**e.v];
 let best=null,loss=Infinity;
 const target=home*2**((4*Math.sin(progress*Math.PI*1.65)+((e.source+salt)%5-2)*1.6)/12)/(e.v?2:1);
 for(const x of pitches){
  const y=x*ratio;
  if(Math.min(x,y)<108/(e.v?2:1)||Math.max(x,y)>900/(e.v?1.3:1))continue;
  const a=chroma(x/home*192),b=chroma(y/home*192),m=[0,2,3,5,7,8,10];
  const l=.76*cost(x,prior)+.64*cost(x,target)+.22*cost(y,home)+(m.includes(a)?0:1.8)+(m.includes(b)?0:1.3)+.012*mod(Math.round(x)+e.source*17+salt,23);
  if(l<loss){loss=l;best=[x,y]}
 }
 return best||[p.n/2**e.v,p.m/2**e.v];
}
const event=(time,f,d,velocity,left)=>({time,f,d,velocity,left,k:0,level:(velocity/110)**2*(left?.70:1),pan:Math.max(-.27,Math.min(.27,Math.log2(f/290)*.12)),bright:Math.min(10000,1600+(velocity/110)**2.1*6800)});
function create(groups){
 const lines=groups.flat(),N=groups.length;
 // Ordered name, date accents, voice and intervals govern phrase lengths and choices.
 let seed=243;for(const e of lines)seed=(Math.imul(seed,16777619)^(e.source+31*e.t+e.v*17+Number(e.accent)*101))>>>0;
 const home=lines.length===1&&lines[0].source===14?243:closest(260*2**((seed%7-3)/12),216,340);
 const duration=N<=16?Math.min(28.5,Math.max(11.8,11+1.92*N)):Math.min(87,28+1.30*(N-16));
 const main=duration*(.60+.025*(seed%3));
 const weights=groups.map((g,i)=>{const p=catalog[g[0].source],distance=Math.abs(Math.log2(p.m/p.n)),progress=N===1?0:i/(N-1),gap=i?g[0].t-groups[i-1][0].t:4;return (1.19-.48*progress)*(1+.25*distance+.055*mod(g[0].source+i+seed,5)+.09*Number(g[0].accent))*Math.max(.8,Math.min(1.3,1+.05*(gap-4)))});
 const sum=weights.reduce((a,b)=>a+b,0),rows=[],marks=[];let t=.04,prior=[home,home/2];
 const note=(at,f,d,v,left=false)=>rows.push(event(at,f,Math.max(.045,d),Math.round(Math.max(25,Math.min(127,v))),left));
 const bass=(at,x,len,v,variant,deep=false)=>{
  const f=closest(x/(deep?4:2.5),48,160),fifth=f*1.5,third=f*32/27;
  note(at,f,len*.62,v,true);note(at+len*.31,fifth,len*.64,v*.78,true);
  if(len>.56)note(at+len*.59,variant%2?third*2:f*2,len*.40,v*.72,true);
 };
 const show=(e,x,y,a,b,stop,v)=>marks.push({e,x,y,a,b,stop,v,w:v+5});
 for(const [i,g] of groups.entries()){
  const span=main*weights[i]/sum,progress=i/Math.max(1,N-1),turn=mod(seed+g[0].source*3+i,5),split=span*(.42+.035*turn),a=t,b=t+split,end=t+span;
  const intensity=77+24*progress+8*Math.sin(2*Math.PI*(progress+.12))+4*Number(g[0].accent);
  for(const e of g){
   let [x,y]=choosePair(e,prior[e.v],progress,seed%31,home,i===0);if(e.source===14&&(lines.length===1||lines.map(q=>q.source).join(',')==='11,14,21,4'))[x,y]=[243/2**e.v,256/2**e.v];
   prior[e.v]=y;const v=intensity*(g.length>1?(e.v?.71:.87):1),direction=y>=x?1:-1;
   show(e,x,y,a,b,end,v);note(a,x,split*.68,v);note(b,y,(span-split)*.75,v+5);
   // Motifs turn, answer or rise depending on the direction, letter and phrase position.
   if(span>.50){
    const f=closest(x*2**(direction*[3,5,2,7,4][turn]/12),130,1100);
    note(a+split*.61,f,split*.34,v*.81);
    if(span>1.05){const z=closest(y*2**(([1,-1,1,1,-1][turn])*[5,3,7,2,4][turn]/12),130,1200);note(b+(span-split)*.59,z,(span-split)*.38,v*.86)}
    if(span>1.45&&progress>.29){const f=closest(y*2**(direction*9/12),160,1350);note(b+(span-split)*.30,f,(span-split)*.23,v*.91)}
   }
  }
  const x=marks.at(-g.length).x,y=marks.at(-g.length).y;
  bass(a,x,split,intensity*.79,turn);bass(b,y,span-split,intensity*.77,turn+1);
  if(progress>.36&&progress<.82&&span>.75){const f=closest(y/2,108,310);note(b+.014,f,(span-split)*.65,intensity*.72,true)}
  t=end;
 }
 // Fourth section: longer melodic line over continuous bass. Its contour comes from the final pair and previous answer.
 const final=marks.at(-1),first=marks[0],last=final.y,origin=closest(last,200,530),remaining=duration-t-.72;
 const quiet=remaining*(.39+.026*(seed%4)),quietCount=3+seed%3;
 for(let i=0;i<quietCount;i++){
  const u=quiet/quietCount,at=t+i*u;
  const delta=[0,3,7,5,2][mod(i+(seed%2),5)]*(final.y>=final.x?1:-1),tone=i===0?last:closest(origin*2**(delta/12),150,880);
  note(at,tone,u*1.02,67+8*Math.sin(Math.PI*(i+1)/quietCount));bass(at,tone,u,53+(i%3)*4,i);
 }
 t+=quiet;const coda=t,climb=duration-t-.72;
 // Fifth section: increasingly rapid sweep, register and chord weight, a name-derived cadence.
 const blocks=3+seed%2,weights2=Array.from({length:blocks},(_,i)=>1.24-.14*i),sum2=weights2.reduce((a,b)=>a+b,0);
 const finishPitch=closest(last,216,480);
 for(let i=0;i<blocks;i++){
  const u=climb*weights2[i]/sum2,gain=91+Math.round(i*33/(blocks-1)),root=closest((i===blocks-1?finishPitch:origin*2**((i+1)*2/12)),160,600);
  bass(t,root,u,gain*.87,i,true);
  if(i===blocks-1){
   const f=finishPitch;
   note(t,closest(f*3/2,210,1200),u*.24,gain-9);note(t+u*.26,closest(f*2,240,1350),u*.25,gain-5);
   for(const [k,p] of [f/4,f/2,f,f*32/27,f*1.5,f*2].entries())note(t+u*.53+k*.010,p,u*.47+.35,gain-k*2,k<2);
  }else{
   const count=4+i+seed%2,shape=(seed+i)%2?[0,3,7,12,7,5,2]:[0,5,7,3,12,7,2];
   for(let j=0;j<count;j++)note(t+j*u/count,closest(root*2**(shape[j%shape.length]/12),160,1500),u/count*.91,gain+j);
   note(t+.012,root/2,u*.67,gain*.81,true);note(t+u*.53,root*.75,u*.49,gain*.84,true);
  }
  t+=u;
 }
 return {marks,rows,coda,end:duration};
}
// Match any number of letters to the same piano phrases. These marks only drive the drawing.
function recordedMarks(groups){
 const times=approvedAnchors.flatMap(([a,b])=>[a,b]).concat(approvedCoda);
 const at=j=>{
  const p=j*approvedAnchors.length/groups.length,k=Math.floor(p);
  return times[k]+(p-k)*((times[k+1]??times[k])-times[k]);
 };
 return groups.flatMap((group,i)=>{
  const a=at(2*i),b=at(2*i+1),stop=at(2*i+2);
  const index=Math.floor(i*approvedAnchors.length/groups.length);
  const [,,x,y,v,w]=approvedAnchors[index];
  return group.map(e=>({e,a,b,x,y,v,w,stop}));
 });
}
function performance(keys,cues,idea,stretch,groups){
 const line=groups.flat(),useMaster=usesRecording(line);
 if(useMaster&&!masterFile)throw Error('The approved Beethoven recording is not ready. Tap Play again.');
 let data;
 if(useMaster||matches(line)){
  data={marks:recordedMarks(groups),rows:approvedRows.map(r=>event(...r)),coda:approvedCoda,end:24.88};
 }else data=create(groups);
 const factor=Math.min(stretch*.9,90/data.end),end=data.end*factor,coda=data.coda*factor;
 const events=data.rows.map(e=>({...e,time:e.time*factor,d:e.d*factor})).sort((a,b)=>a.time-b.time);
 for(const {e,x,y,a,b,stop,v,w} of data.marks){
  e.played=[x,y];e.time=a*factor;e.len=(stop-a)*factor;
  for(const q of cues.filter(q=>q.v===e.v&&q.t===e.t)){
   const time=(q.answer?b:a)*factor,len=Math.max(.04,(q.answer?stop-b:b-a)*factor),level=(q.answer?w:v)/127;
   Object.assign(keys[q.keyIndex],{time,f:e.played[+!!q.answer],g:level});Object.assign(q,{time,downbeat:time,len,level});
  }
 }
 cues.sort((a,b)=>a.time-b.time);
 const closingIndex=events.findIndex(e=>e.time>=coda);
 return {idea,keys,cues,anchors:[],chord:[],stretch,opening:0,lead:0,beat:coda/(2*groups.length),frame:'',end,coda,resolution:coda,performance:cues,twoPass:true,events,closingIndex:closingIndex<0?events.length:closingIndex,useMaster,exactMaster:useMaster&&Math.abs(factor-1)<.0001,beethoven16:true};
}
// For tempo changes, overlap 55 ms grains at matching waveform phases. At the default speed copy the recording directly.
function masterChannels(n){
 if(!master)throw Error('Use the original Beethoven playback at normal speed.');
 const src=[master.getChannelData(0),master.getChannelData(1)];
 if(Math.abs(src[0].length-n)<=1)return src.map(x=>{const a=new Float32Array(n);a.set(x.subarray(0,n));return a});
 const size=1320,hop=660,overlap=size-hop,ratio=src[0].length/n;
 const out=[new Float32Array(n),new Float32Array(n)],weights=new Float32Array(n);
 for(let at=0;at<n;at+=hop){
  let pos=Math.round(at*ratio),best=-Infinity,chosen=pos;
  if(at){for(let off=-120;off<=120;off+=4){let p=pos+off;if(p<0||p>=src[0].length)continue;let xy=0,xx=1e-9,yy=1e-9;
    for(let i=0;i<overlap&&at+i<n&&p+i<src[0].length;i+=4){const x=out[0][at+i]/Math.max(.001,weights[at+i]),y=src[0][p+i];xy+=x*y;xx+=x*x;yy+=y*y}const c=xy/Math.sqrt(xx*yy);if(c>best){best=c;chosen=p}}
  }
  for(let i=0;i<size&&at+i<n&&chosen+i<src[0].length;i++){const w=at===0&&i<hop?1:i<hop?i/hop:(size-i)/hop;weights[at+i]+=w;out[0][at+i]+=src[0][chosen+i]*w;out[1][at+i]+=src[1][chosen+i]*w;}
 }
 for(let i=0;i<n;i++)if(weights[i]>.001){out[0][i]/=weights[i];out[1][i]/=weights[i]}
 const fade=Math.min(n,Math.round(24000*.055));for(let i=0;i<fade;i++){out[0][n-1-i]*=i/fade;out[1][n-1-i]*=i/fade}
 return out;
}
function render(out,rate,plan){
 let channels;
 if(plan.useMaster){channels=masterChannels(out.length)}else{
  channels=[new Float32Array(out.length),new Float32Array(out.length)];const bank=recorded.get(0);
  for(const e of plan.events){const {f,velocity:v,time,d,left,pan}=e,take=bank.reduce((a,b)=>cost(a.hz,f)<cost(b.hz,f)?a:b);
   if(!take.pcm){const bytes=atob(take.data),pcm=new Int16Array(bytes.length/2);for(let i=0;i<pcm.length;i++)pcm[i]=bytes.charCodeAt(2*i)+256*bytes.charCodeAt(2*i+1);take.pcm=pcm}
   const pcm=take.pcm,step=16000*f/(take.hz*rate),release=(d<.19?.20:d<.5?.46:.72)+(f<140?.16:0),at=Math.round(time*rate),count=Math.min(out.length-at,Math.floor((d+release)*rate),Math.floor((pcm.length-2)/step));
   const g=take.trim*(v/105)**2.25*(left?.76:1),cutoff=Math.min(rate*.45,1600+(v/110)**2.1*6800),k=1-Math.exp(-2*Math.PI*cutoff/rate);let y=0;
   for(let i=0;i<count;i++){const x=i*step,j=Math.floor(x),s=(pcm[j]+(x-j)*(pcm[j+1]-pcm[j]))/32768;y+=k*(s-y);const t=i/rate,env=Math.min(1,t/.0025)*Math.max(0,Math.min(1,(d+release-t)/release))**1.3*Math.min(1,(count-i)/(rate*.03)),z=y*g*env;channels[0][at+i]+=z*Math.sqrt((1-pan)/2);channels[1][at+i]+=z*Math.sqrt((1+pan)/2)}
  }
  let peak=.001;for(const [c,ch] of channels.entries()){const dry=ch.slice();for(const [delay,g] of [[.021,.065],[.043,.041],[.078,.035],[.125,.027],[.185,.018],[.263,.010]]){const k=Math.round((delay+c*.004)*rate);for(let i=k;i<ch.length;i++)ch[i]+=dry[i-k]*g}let last=0,lp=0;const a=1-Math.exp(-2*Math.PI*27/rate);for(let i=0;i<ch.length;i++){lp+=a*(ch[i]-lp);ch[i]=(ch[i]-lp)*Math.min(1,(ch.length-i)/(rate*.12));peak=Math.max(peak,Math.abs(ch[i]))}}
  const gain=.92/peak;for(const ch of channels)for(let i=0;i<ch.length;i++)ch[i]*=gain;
 }
 for(let i=0;i<out.length;i++)out[i]=(channels[0][i]+channels[1][i])*.5;
 return channels;
}
function pcm(){
 if(!master)return null;
 const L=master.getChannelData(0),R=master.getChannelData(1);
 return L.map((x,i)=>(x+R[i])*.5);
}
return {prepare,performance,render,matches,piano,file:()=>masterFile,pcm};
})();

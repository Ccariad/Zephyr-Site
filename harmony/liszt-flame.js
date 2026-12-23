// Liszt's flame lily: every letter owns a folded, recurved blade and its paired-note gestures.
// No score edits, external assets or independent animation timer.
function drawLisztFlame(paper,guides,notes,plan,letters,paths,node){
 const pi=Math.PI,tau=2*pi,clamp01=x=>Math.max(0,Math.min(1,x));
 const count=letters.length,last=plan.end,stretch=plan.stretch||1;
 const colors=letters.map(jewel),pairs=letters.map(heard);
 const code=letters.map((e,i)=>(Number.isInteger(e.source)?e.source+1:String(e.c).codePointAt(0)||1)*17+e.k*13+i*3);
 const seed=code.reduce((h,x)=>Math.imul(h^x,16777619)>>>0,243);
 const phase=(seed%1009)/1009*.58-.29;
 const perf=plan.performance.slice().sort((a,b)=>a.time-b.time),calls=new Map(),replies=new Map();
 for(const q of perf){if(!Number.isInteger(q.id)||q.id<0||q.id>=count)continue;const map=q.answer?replies:calls;if(!map.has(q.id))map.set(q.id,q.time)}
 const attacks=notes.filter(q=>Number.isFinite(q.time)).slice().sort((a,b)=>a.time-b.time);
 const total=Math.max(6,count);
 const piano=plan.nocturne?chopinFlameTiming(plan,attacks,calls,replies,count,total):null;
 const jobs=[],defs=node('defs',{},paper),back=node('g',{},paper),body=node('g',{},paper),detail=node('g',{},paper);
 const xy=p=>p.map(x=>+x.toFixed(3)).join(' '),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const pathOf=p=>'M'+p.map(xy).join('L');
 const inside=p=>{const x=p[0]-400,y=p[1]-400,r=Math.hypot(x,y),s=r>331?331/r:1;return [400+x*s,400+y*s]};
 const ink=c=>shadeNote(c,.58),fine=c=>shadeNote(c,.72);
 function schedule(a,b){a=Math.min(last-.035,Math.max(0,a));b=Math.min(last,Math.max(a+.035,b));const clock=penTempo(a,b,attacks,stretch);return {a,b,f:t=>{const u=clamp01((t-a)/(b-a));return clamp01(clock(u))}}}
 function stroke(parent,pts,c,a,b,width,opacity,id,role,tip=false,blade=id,part=0){
  const time=piano?piano.timing(blade,role,part):schedule(a,b);
  const p=node('path',{d:pathOf(pts),'stroke':c,'stroke-width':width,opacity,fill:'none','data-letter':id,'data-role':role,'data-start':time.a,'data-end':time.b},parent);
  const len=p.getTotalLength(),pen=tip?ringTip(guides,ink(c),.48):null;
  p.setAttribute('stroke-dasharray',len+' '+(len+2));
  let previous=-1;const paint=t=>{const f=time.f(t);if(f===previous)return f;previous=f;p.setAttribute('stroke-dashoffset',len*(1-f));p.setAttribute('visibility',f>0?'visible':'hidden');if(pen)pen(f>0&&f<1?p.getPointAtLength(len*f):null,f>0&&f<1?1:0);return f};
  jobs.push(paint);return time;
 }
 const ranks=Math.ceil(total/12),slots=Math.ceil(total/ranks);
 const samples=82;
 for(let i=0;i<total;i++){
  // For short names, unfold extra blades from their own existing paired notes.
  // For long names, use concentric depths rather than squeezing all blades into one ring.
  const id=i%count,e=letters[id],color=colors[id],nextCode=code[(id+1)%count],v=code[id];
  const rank=Math.floor(i/slots),slot=i%slots,groupSize=Math.min(slots,total-rank*slots);
  const [f1,f2]=pairs[id],interval=Math.log2(Math.max(f1,f2)/Math.min(f1,f2)),dir=f2>=f1?1:-1;
  const bend=((v*11+nextCode*7+seed%97)%29-14)/14;
  const theta=-pi/2+tau*(slot+(rank%2)*.38)/groupSize+phase+.14*bend;
  const hand=(slot%3===2?-1:1)*(dir===-1&&slot%2===1?-1:1);
  const depth=1-rank*.68/Math.max(1,ranks),reach=(242+26*interval+30*bend+20*Math.sin(1.9*i+phase))*depth;
  const width=Math.min(64,Math.max(14,reach*1.22/groupSize))*(.78+.22*interval+.15*bend);
  const root=3+rank*9+(i%2)*3,turn=(.54+.42*interval+.28*bend)*hand;
  const centre=u=>{const r=root+reach*Math.sin(pi*(.55+.13*interval+.045*bend)*u);const a=theta+turn*(-.12*u+.72*u*u+.60*u**5)+.13*bend*Math.sin(pi*u);return [400+r*Math.cos(a),400+r*Math.sin(a)]};
  const surface=(u,w)=>{const p=centre(u),a=centre(Math.max(0,u-.001)),b=centre(Math.min(1,u+.001)),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;
   const shape=Math.sin(pi*u)**1.12*(.63+.37*Math.sin(pi*u)+.17*Math.sin(4*pi*u+.8*bend));
   const asym=w<0?.75+.24*bend:1.18-.24*bend,offset=w*width*shape*asym;
   return inside([p[0]-dy/l*offset,p[1]+dx/l*offset]);};
  const pts=(w,n=samples,from=0,to=1)=>Array.from({length:n+1},(_,j)=>surface(from+(to-from)*j/n,w));
  const call=calls.get(id)??e.time??0,reply=replies.get(id)??Math.min(last-.03,call+Math.max(.04,e.len||.25));
  const next=perf.find(q=>!q.answer&&q.v===e.v&&q.time>reply+.0001&&q.id!==id)?.time??Math.max(reply+.18,Math.min(last,plan.resolution||last));
  const span=Math.max(.16,next-call),overlap=.33*span;
  // The single 243 has a pickup just before its melodic call.
  const begin=count===1&&letters[0].c==='243'&&attacks.length?Math.min(call,attacks[0].time):call;
  const answer=Math.max(call+.018,reply),end=Math.min(last,next+overlap);
  const left=pts(-1),right=pts(1),gid='flame-ink-'+i;
  const g=node('linearGradient',{id:gid,gradientUnits:'objectBoundingBox',x1:'0%',y1:'0%',x2:'100%',y2:'80%'},defs);
  for(const [offset,shade,alpha] of [[0,ink(color),.80],[.19,color,.70],[.42,color,.20],[.60,color,.07],[.78,color,.35],[1,fine(color),.72]])node('stop',{offset,'stop-color':shade,'stop-opacity':alpha},g);
  const fill=node('path',{fill:'url(#'+gid+')',stroke:'none','data-letter':id,'data-role':'fold'},body);
  // The opening edge and the replying edge each lead their own visible stroke.
  const outward=stroke(body,left,ink(color),begin,end,2.4,.98,id,'call',i<count,i);
  const inward=stroke(body,right.slice().reverse(),ink(color),answer,end,2.05,.95,id,'answer',i<count,i);
  let fillProgress=-1;jobs.push(t=>{const f=Math.min(outward.f(t),inward.f(t));if(f===fillProgress)return;fillProgress=f;if(f<=0){fill.setAttribute('visibility','hidden');return}fill.setAttribute('visibility','visible');const limit=f*samples,j=Math.min(samples-1,Math.floor(limit)),q=limit-j;
   const l=left.slice(0,j+1).concat([mix(left[j],left[j+1],q)]),r=right.slice(0,j+1).concat([mix(right[j],right[j+1],q)]);fill.setAttribute('d',pathOf(l.concat(r.reverse()))+'Z');});
  // Dark central spine, alternating fine pencil contours and veins rooted on that spine.
  stroke(detail,pts(0),fine(color),begin+.10*span,end,1.45,.92,id,'rib',!!piano&&i===0,i);
  for(const w of count>16?[-.70,-.30,.30,.70]:[-.84,-.67,-.46,-.25,.24,.46,.67,.84])stroke(detail,pts(w,54),w<0?fine(color):color,begin+.11*span,end,.60+Math.abs(w)*.52,.51+Math.abs(w)*.22,id,'contour',false,i,w);
  const veinCount=count>16?4:9;
  for(let j=0;j<veinCount;j++){
   const u=.13+j*.64/veinCount,finish=Math.min(.98,u+.22+.03*Math.sin(j));
   for(const side of [-1,1]){
    const vein=Array.from({length:17},(_,k)=>{const t=k/16;return surface(u+(finish-u)*t,side*.89*t**.76)});
    const at=begin+span*(.17+.57*u);stroke(detail,vein,fine(color),at,end,.62,.64,id,'vein',false,i,side*u);
   }
  }
  // A short curved filament grows on actual accents, with no detached tip or excessive beads.
  const fil=Array.from({length:65},(_,j)=>{const u=j/64,r=root+(Math.min(316,reach*1.12))*Math.sin(pi*.57*u),a=theta-hand*(.04+1.05*u+.20*Math.sin(pi*u));return inside([400+r*Math.cos(a),400+r*Math.sin(a)])});
  const accent=attacks.find(q=>q.time>=answer&&q.time<end)?.time??answer;
  stroke(back,fil,fine(color),accent,Math.min(last,end+.18*span),1.13,.78,id,'flourish',false,i);
 }
 // Complete a fine, colored return through the last phrase rather than append a static ornament.
 const closeStart=Math.max(0,Math.min(last-.04,plan.resolution||last*.86));
 for(let i=0;i<Math.min(6,count);i++){
  const id=(count-1-i+count)%count,c=colors[id],a=phase+i*tau/Math.min(6,count);
  const pts=Array.from({length:51},(_,j)=>{const u=j/50,r=16+39*Math.sin(pi*u),th=a+1.1*u;return [400+r*Math.cos(th),400+r*Math.sin(th)]});
  stroke(detail,pts,ink(c),closeStart+(last-closeStart)*i*.055,last,1.35,.88,id,'resolution',false,i);
 }
 let orbit;
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){if(!orbit){orbit=paper.ownerSVGElement.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}const now=Math.max(0,Math.min(t,last));
  const turn=piano?last*piano.seek(now):now;
  if(orbit)orbit.setAttribute('transform','rotate('+(45+turn*5)+')');
  for(const job of jobs)job(now)}};
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance);
 paths.rosePen.paint(-1);
}

// Chopin uses this same drawing, but the two letter cues alone omit the
// introduction, ornaments and closing run. Use the full performed piano score.
function chopinFlameTiming(plan,notes,calls,replies,count,total){
 const times=[...new Set(notes.map(e=>e.time))];
 const last=times.length-1;
 const index=t=>{
  let lo=0,hi=last;
  while(lo<hi){const mid=(lo+hi)>>1;if(times[mid]<t)lo=mid+1;else hi=mid}
  return lo
 };
 const coda=index(plan.coda);
 const between=(a,b,f)=>a+Math.round((b-a)*f);
 // Keep both edges on the letter's own call and reply. Extra blades for
 // short inputs take later notes in the same phrase, instead of piling up.
 const starts=Array.from({length:count},(_,i)=>index(calls.get(i)??0));
 const blades=Array.from({length:total},(_,i)=>{
  const id=i%count,repeat=Math.floor(i/count),copies=Math.ceil((total-id)/count);
  const first=starts[id],next=starts[id+1]??coda;
  const reply=index(replies.get(id)??times[first]);
  const echo=Math.min(next,reply+1);
  const a=repeat?between(echo,next,repeat/copies):first;
  const b=between(echo,next,(repeat+1)/copies);
  const answer=repeat?between(a,b,.4):reply;
  // Overlap on the next notes, even when successive letters are very close.
  const end=Math.min(last,Math.max(b+2,index(times[answer]+.52*plan.nocturne.factor)));
  return {a,b,answer,end}
 });
 // Integrate each hand's velocity from the exact attack onward. Evaluate at
 // media time, never by counting frames. A seek gives the same pen positions.
 const decay=.082*plan.nocturne.factor;
 const fade=dt=>Math.exp(-dt/decay);
 const travel=(speed,dt)=>.13*dt+speed*decay*(1-fade(dt));
 function hand(left){
  const distance=new Float64Array(times.length),speed=new Float64Array(times.length);
  for(const e of notes){
   const k=index(e.time);
   const level=plan.strength?.(e.time+Math.min(.04,decay))??.5;
   speed[k]+=(left===e.left?1:.42)*(.45+.55*level)*(e.velocity/70)**1.65;
  }
  for(let k=1;k<times.length;k++){
   const dt=times[k]-times[k-1];
   distance[k]=distance[k-1]+travel(speed[k-1],dt);
   speed[k]=Math.min(3.6,speed[k]+speed[k-1]*fade(dt));
  }
  return {distance,speed,now:0}
 }
 let hands;
 function seek(t){
  if(t<=times[0])return 0;
  if(t>=times[last])return 1;
  if(!hands)hands=[hand(false),hand(true)];
  const k=index(t)-1;
  for(const h of hands)h.now=h.distance[k]+travel(h.speed[k],t-times[k]);
  return hands[0].now/hands[0].distance[last]
 }
 function timing(i,role,part){
  const {a,b,answer,end}=blades[i];
  let from=a,to=end,bass=false;
  switch(role){
   case 'call': break;
   case 'answer': from=answer;break;
   case 'rib': from=i===0?0:a+1;bass=true;break;
   case 'contour':
    if(Math.abs(part)>.69){
     // Bring a long sweep back to every petal during the piano's final run.
     from=between(coda,last,(i+(part>0?.5:0))/total*.62);
     to=last;
    }else{
     from=between(i===0?0:a,b,.05+.53*(part+.7)/1.4);
    }
    bass=part<0;break;
   case 'vein': from=between(a,b,.18+.78*Math.abs(part));bass=part<0;break;
   case 'flourish': from=answer;bass=true;break;
   case 'resolution':
    from=between(coda,last,i/Math.min(6,count)*.72);to=last;break;
  }
  from=Math.min(from,last-1);
  to=Math.min(last,Math.max(to,from+1));
  return {a:times[from],b:times[to],f(t){
   if(t<=times[from])return 0;
   if(t>=times[to])return 1;
   const h=hands[+bass];
   return Math.max(0,Math.min(1,(h.now-h.distance[from])/(h.distance[to]-h.distance[from])))
  }}
 }
 return {seek,timing}
}

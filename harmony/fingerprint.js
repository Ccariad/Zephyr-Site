// Original letter pairs supply the core, proportions and fallback family.
function ridgeProfile(letters){
 const n=letters.length, steps=letters.map(e=>{const p=catalog[e.source];return Math.log2(p.m/p.n)})
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
 const spread=mean(steps.map(Math.abs)),net=mean(steps),bias=net/spread
 const drift=mean(steps.map((v,i)=>v*(2*i+1-n)/n))/spread
 const reversals=steps.slice(1).filter((v,i)=>v*steps[i]<0).length/Math.max(1,n-1)
 const peak=Math.max(...steps.map(Math.abs))
 // Order-sensitive projections distinguish letters sharing the same notes.
 const wave=(j)=>Math.tanh(letters.reduce((s,e,i)=>{
  const letter=typeof drawingSymbol==='function'?drawingSymbol(e,n):e.c
  const is243=e.source===14&&(letter==='243'||e.lily243||(n===1&&typeof sharedName==='string'&&phraseKey(sharedName)==='243'))
  const symbol=(is243?243:e.source+1)+((e.digit!=null||/^\d$/.test(letter))?26:0)+37*e.v
  return s+Math.sin(j*symbol*2*Math.PI/53+(i+1)*j*2.399963+steps[i]*3+e.t*.17+(e.accent?.4:0))
 },0)/Math.sqrt(n))
 let family
 if(spread<.215||peak<=.42&&reversals<.22)family='arch'
 else if(peak>=.95&&reversals<.3&&spread<.49&&Math.abs(bias)>.48)family='tented arch'
 else if(Math.abs(drift)>.36&&Math.abs(bias)<.7)family='double loop'
 else if(Math.abs(bias)<.22)family='whorl'
 else if((Math.abs(bias)<.46&&reversals>=.5)||(reversals>=.5&&peak>=.95))family='central pocket'
 else family=bias>0?'right loop':'left loop'
 return {family,side:bias>0?1:-1,bias,drift,spread,peak,reversals,
  x:68*wave(1)+35*drift,y:-49+81*wave(2),lean:.22*wave(3)+.09*bias,
  gap:11.7+1.75*wave(4)+1.9*(spread-.36),width:316+28*wave(5),height:438+15*wave(6),
  slant:wave(7),turn:wave(8),phase:wave(9)*Math.PI,lift:wave(10)}
}
// Trace both ways through a line field. A core adds a half turn, a delta removes one.
function ridgeLines(p){
 const {family,side,gap,x:cx,y:cy}=p,arch=family.includes('arch')
 const poles=[],pair=(x,y,dx,dy)=>poles.push([x,y,1],[dx,dy,-1])
 if(family.endsWith(' loop')&&family!=='double loop'){
  pair(cx-side*37,cy+82*p.turn,-side*(194+50*p.turn),cy+158+32*p.lift)
 }else if(!arch){
  const dual=family==='double loop',pocket=family==='central pocket'
  const dx=dual?85+22*p.turn:pocket?21:8+9*p.slant,dy=dual?54+26*p.slant:pocket?33:23+17*p.lift
  for(const sign of [-1,1])pair(cx+dx*sign,cy+side*dy*sign,
   sign*(211+28*p.turn)+(pocket?side*105:0),cy+158+sign*(dual?130*side:pocket?side*97:50*p.slant))
 }
 const {abs,sin,cos,atan2,exp,floor,hypot}=Math
 function angle(x,y){
  const u=x-cx,v=y-cy
  let a=0
  for(const [a1,b1,s] of poles)a+=s*atan2(y-b1,x-a1)*.5
  if(arch){
   const tent=family==='tented arch'
   a+=(tent?1.29:.78+.18*p.turn)*Math.tanh(u/(tent?13:116))*exp(-((u/278)**2+(v/(tent?165:320))**2))
  }else{
   a+=.38*Math.tanh(u/145)*exp(-(((v+248)/153)**2))
   if(family==='double loop')a+=side*.36*exp(-((u/180)**2+(v/172)**2))
  }
  // A true whorl has complete circuits. Blend axial directions, not slopes.
  if(family==='whorl'||family==='central pocket'){
   const radius=(family==='whorl'?119:66)+16*p.lift
   const d=hypot(u,v*.84),w=Math.max(0,Math.min(1,(radius+55-d)/55))
   const tangent=atan2(u,-v*.84*.84)
   a+=.5*w*atan2(sin(2*(tangent-a)),cos(2*(tangent-a)))
   if(w===1)return tangent
  }
  if(p.music){
   // Interpolate across the print so adjacent ridges flow together.
   const t=Math.max(0,Math.min(1,.5+y/(2*p.height)))*(p.music.parts.length-1)
   const i=Math.floor(t),one=p.music.parts[i],two=p.music.parts[i+1]||one
   const bend=one.leap+(two.leap-one.leap)*(t-i)
   const tilt=one.direction+(two.direction-one.direction)*(t-i)
   a+=.18*tilt+(.05+.24*bend)*sin(u/84+v/103+3*p.music.all.register)
  }
  return a+.053*sin(y/38+x/57+p.phase)+.048*cos(y/69-x/59+p.turn)+.022*sin(y/16+x/19)
 }
 const grid=new Uint8Array(900*1100),idx=(x,y)=>(Math.round(y)+550)*900+Math.round(x)+450
 function inside(x,y){
  const v=y/p.height,u=x/(p.width*(1+.055*v))
  return abs(v)**2.32+abs(u)**2.12<1
 }
 const lines=[],seeds=[],step=2.9
 const enqueue=(x,y)=>{if(inside(x,y)&&!grid[idx(x,y)])seeds.push([x,y])}
 if(family==='whorl'||family==='central pocket'){
  for(let r=gap*.82;r<(family==='whorl'?119:66)+16*p.lift;r+=gap)enqueue(cx+r,cy)
 }else enqueue(cx+gap*.63,cy-gap*.6)
 for(const [x,y,s] of poles)if(s>0)enqueue(x+gap*.5,y-gap*.55)
 function trace(x,y){
  if(grid[idx(x,y)])return
  const a=angle(x,y),pts=[[x,y]]
  let closed=false
  for(const sign of [1,-1]){
   let u=x,v=y,dx=sign*cos(a),dy=sign*sin(a)
   const arm=[]
   for(let k=0;k<1000;k++){
    const b=angle(u+dx*step/2,v+dy*step/2)
    let tx=cos(b),ty=sin(b),dot=tx*dx+ty*dy
    if(abs(dot)<.68)break
    if(dot<0){tx=-tx;ty=-ty}
    dx=tx;dy=ty;u+=step*dx;v+=step*dy
    if(!inside(u,v)||grid[idx(u,v)])break
    if(k>7&&hypot(u-x,v-y)<step*1.1){arm.push([x,y]);closed=true;break}
    if(k%3===0&&k>9&&hypot(u-x,v-y)>gap){
     let hit=false
     for(let j=0;j<arm.length-8;j+=2)if((arm[j][0]-u)**2+(arm[j][1]-v)**2<gap*gap*.48){hit=true;break}
     if(hit)break
    }
    arm.push([u,v])
   }
   if(sign===1)pts.push(...arm)
   else pts.unshift(...arm.reverse())
   if(closed)break
  }
  if(pts.length<24)return
  for(const [u,v] of pts){
   const r=gap*(.79+.052*sin(u/67+v/85+p.phase))
   for(let j=-floor(r);j<=r;j++){
    const k=floor(Math.sqrt(r*r-j*j)),at=idx(u,v)+900*j
    grid.fill(1,at-k,at+k+1)
   }
  }
  for(let j=3;j<pts.length-1;j+=6){
   const [u,v]=pts[j],a=angle(u,v)
   for(const s of [1,-1])enqueue(u-s*gap*sin(a),v+s*gap*cos(a))
  }
  const warped=pts.map(([u,v])=>[u+p.lean*v+10*sin(v/84+p.phase)+6*cos(u/93+v/70),v+12*p.slant*sin(u/75+v/140)+.07*u*p.turn])
  lines.push({pts:warped,closed,span:step*pts.length,region:0})
 }
 for(let j=0;j<seeds.length;j++)trace(...seeds[j])
 for(let y=-450;y<450;y+=gap*.65)for(let x=-340;x<340;x+=gap*.65)if(inside(x,y))trace(x,y)
 return lines
}
// Measure changes in the rendered sound, including recorded performances.
// 24 kHz mono, 512-sample Hann window, one analysis frame every 5 ms.
function fingerprintAttacks(pcm,start,stop){
 const N=512,hop=120,rev=new Uint16Array(N)
 const buffer=()=>new Float32Array(N)
 const re=buffer(),im=buffer(),prev=buffer(),cs=buffer(),sn=buffer()
 for(let i=0;i<N;i++){
  rev[i]=(rev[i>>1]>>1)|((i&1)<<8)
  cs[i]=Math.cos(i*2*Math.PI/N);sn[i]=-Math.sin(i*2*Math.PI/N)
 }
 const flux=new Float32Array(Math.ceil(stop*200))
 for(let frame=0;frame<flux.length;frame++){
  const offset=frame*hop-N/2
  im.fill(0)
  for(let i=0;i<N;i++)re[rev[i]]=(pcm[offset+i]||0)*(.5-.5*cs[i])
  for(let half=1;half<N;half*=2){
   const step=N/(2*half)
   for(let base=0;base<N;base+=2*half)for(let j=0;j<half;j++){
    const a=base+j,b=a+half,k=j*step
    const x=re[b]*cs[k]-im[b]*sn[k],y=re[b]*sn[k]+im[b]*cs[k]
    re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y
   }
  }
  for(let i=1;i<=150;i++){
   const mag=Math.log1p(4*Math.sqrt(re[i]*re[i]+im[i]*im[i]))
   flux[frame]+=Math.max(0,mag-prev[i])
   prev[i]=mag
  }
 }
 const peaks=[],floor=flux.slice().sort()[Math.floor(flux.length*.8)]
 for(let i=1;i<flux.length-1;i++){
  if(flux[i]<floor||flux[i]<flux[i-1]||flux[i]<=flux[i+1])continue
  const time=Math.max(start,i/200)
  if(time<stop-.035)peaks.push({time,level:flux[i]})
 }
 peaks.sort((a,b)=>b.level-a.level)
 const hits=[],max=peaks[0]?.level||1
 for(const q of peaks){
  if(q.level<.035*max||hits.some(p=>Math.abs(p.time-q.time)<.065))continue
  hits.push({time:q.time,level:Math.sqrt(q.level/max)})
 }
 return hits.sort((a,b)=>a.time-b.time)
}

function fingerprintArt(svg,plan,letters){
 const N=letters.length,tau=Math.PI*2,rate=(plan.stretch||1)*.9
 const finish=plan.resolution??plan.coda??plan.end*.78
 const cues=plan.performance||plan.cues||[]
 const score=plan.events||cues
 const onset=letters.map((e,i)=>{
  const cue=cues.find(c=>c.t===e.t&&c.v===e.v&&!c.answer)
  return plan.lily?.starts?.[i]??cue?.downbeat??cue?.time??e.time
 })
 const keys=letters.map((e,index)=>{
  const {n:a,m:b}=catalog[e.source],leap=Math.abs(Math.log2(b/a))
  return {index,start:onset[index],source:e.source??e.k,leap,sweep:.28+.72*leap}
 })
 const widest=keys.reduce((a,b)=>a.leap>=b.leap?a:b).index
 const smooth=x=>clamp(x)**2*(3-2*clamp(x))
 let seed=keys.reduce((a,e)=>(Math.imul(a,31)+e.source)>>>0,0)
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)

 const profile=ridgeProfile(letters),music=plan.artScore
 if(music){
  // Close, sustained harmony curls inward. Large melodic jumps split
  // the core or lift the arch. No composer IDs or arbitrary palettes.
  const a=music.all,mid=a.sample('register',.5)
  const contour=a.direction+.2*profile.bias
  profile.side=contour>0?1:-1
  profile.family=a.leap>.52
   ? (a.density>.56?'double loop':Math.abs(contour)>.52?'tented arch':'arch')
   : a.density>.7?'whorl':a.leap>.36?'central pocket':profile.side>0?'right loop':'left loop'
  profile.x=profile.x*.74+58*a.direction+19*mid
  profile.y=profile.y*.74-74*a.register
  profile.gap=Math.max(11.5,profile.gap*(1.32-.40*a.density)+Math.max(0,14-plan.end)*.62)
  profile.lean=.62*profile.lean+.145*a.direction+.055*a.sample('direction',.25)
  profile.turn=.64*profile.turn+.54*mid
  profile.lift=.66*profile.lift+.86*(a.leap-.35)
  profile.music=music
 }
 const lines=ridgeLines(profile)
 svg.dataset.ridgeFamily=profile.family
 // Keep a short portion of selected ridges for the last musical phrase.
 const groups=Array.from({length:N},()=>[]),joins=[]
 while(lines.length<N){
  const i=lines.indexOf(lines.reduce((a,b)=>a.span>b.span?a:b)),r=lines[i],m=Math.floor(r.pts.length/2)
  lines.splice(i,1,...[r.pts.slice(0,m+1),r.pts.slice(m)].map(pts=>({pts,span:pts.length*2.9,region:0})))
 }
 // Group adjacent ridges into bands, giving larger intervals more space.
 const center=r=>r.pts.reduce((s,[x,y])=>s+Math.hypot(x-profile.x,y-profile.y),0)/r.pts.length
 for(const r of lines)r.distance=center(r)
 const ordered=lines.slice().sort((a,b)=>a.distance-b.distance)
 const weights=keys.map(k=>.73+k.sweep)
 let length=lines.reduce((s,r)=>s+r.span,0),weight=weights.reduce((s,w)=>s+w,0),i=0
 for(let owner=0;owner<N;owner++){
  const target=length*weights[owner]/weight
  let drawn=0
  do {
   const r=ordered[i++]
   r.owner=owner; drawn+=r.span
  }while(i<lines.length-(N-1-owner)&&(drawn<target||owner===N-1))
  length-=drawn;weight-=weights[owner]
 }
 const longest=lines.reduce((a,b)=>a.span>b.span?a:b)
 if(longest.owner!==widest){
  const other=lines.filter(r=>r.owner===widest).reduce((a,b)=>a.span>b.span?a:b)
  other.owner=longest.owner;longest.owner=widest
 }
 lines.forEach((r,i)=>{
  if(r.span>320&&i%2===0){
   const m=Math.floor(r.pts.length*.84)
   joins.push({owner:r.owner,pts:r.pts.slice(m),span:r.span*.16,region:7})
   r.pts=r.pts.slice(0,m+1);r.span*=.84
  }
  groups[r.owner].push(r)
 })
 const colors=letters.map(jewel)
 groups.push(joins)
 const make=(name,attrs={},parent=svg)=>{
  const el=document.createElementNS(svg.namespaceURI,name)
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)
  parent.append(el);return el
 }
 svg.replaceChildren()
 svg.setAttribute('viewBox','330 0 420 420')
 svg.setAttribute('aria-label','Fingerprint. Each pair of notes draws ridges in the color of its letter or number.')
 const layer=make('g',{transform:'translate(540 214) scale(.0375)'})
 const shine=make('linearGradient',{id:'ridgeShine',x1:'0%',y1:'0%',x2:'100%',y2:'100%'},make('defs'))
 for(const [offset,col] of [[0,'#79ffff'],[.28,'#fff'],[.55,'#fff'],[.75,'#ffc1e5'],[1,'#fff']])make('stop',{offset,'stop-color':col},shine)
 const all=groups.flat()
 if(music)for(const group of groups)group.forEach((r,i)=>{
  const phrase=music.parts[r.owner]
  const power=phrase.sample('level',(i+.5)/group.length)
  r.weight=.78+.50*power
 })
 for(const r of all){
  const pts=r.pts,n=pts.length,pressure=rand()*.67,phase=rand()*tau
  let noise=0
  r.edge=pts.map(([x,y],i)=>{
   const a=pts[Math.max(i-2,0)],b=pts[Math.min(i+2,n-1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(.01,Math.hypot(dx,dy))
   noise=noise*.72+rand()*.22-.11
   const fine=.68+.32*smooth(1.1-Math.hypot(x/373,y/513))
   const taper=r.closed?1:.56+.44*smooth(Math.min(n-1-i,i)/12)
   let w=5.02+pressure+.42*Math.sin(i*.066+phase)+.36*Math.sin(x/32+y/44)+noise
   w*=(r.weight??1)*fine*taper*(1-.17*smooth((Math.abs(x)-235)/108))
   return [x*10,y*10,-5*dy*w/(d||1),5*dx*w/(d||1)]
  })
  r.ink=colors[r.owner]
  r.line=make('path',{fill:r.ink,'data-owner':r.owner},layer)
  if(snowEdges[r.ink]){
   r.line.setAttribute('stroke',snowEdges[r.ink])
   r.line.setAttribute('stroke-width','12')
   r.line.setAttribute('stroke-linejoin','round')
   r.line.setAttribute('paint-order','stroke fill')
  }
  if(digitOf(letters[r.owner])===0){
   r.glint=make('path',{fill:'none',stroke:'url(#ridgeShine)','stroke-width':13,'stroke-linecap':'round','pointer-events':'none'},layer)
   r.center=r.edge.map(([x,y])=>Math.round(x)+' '+Math.round(y))
  }
  r.front=r.edge.map(p=>Math.round(p[0]+p[2])+' '+Math.round(p[1]+p[3]))
  r.back=r.edge.map(p=>Math.round(p[0]-p[2])+' '+Math.round(p[1]-p[3])).reverse()
 }
 function draw(r,u){
  const a=r.edge,n=a.length-1,f=u*n,i=Math.floor(f)
  const p=a[i],q=a[Math.min(i+1,n)],tip=p.map((v,j)=>v+(q[j]-v)*(f-i))
  const [x,y,dx,dy]=tip
  const end=Math.round(x+dx)+' '+Math.round(y+dy)+' '+Math.round(x-dx)+' '+Math.round(y-dy)
  r.line.setAttribute('d','M'+r.front.slice(0,i+1).join(' ')+' '+end+' '+r.back.slice(n-i).join(' ')+'Z')
  if(r.glint)r.glint.setAttribute('d','M'+r.center.slice(0,i+1).join(' ')+' '+Math.round(x)+' '+Math.round(y))
  return tip
 }
 // The player supplies rendered audio after the artwork has been built.
 // Keep point geometry independent of timing, including seeks and replays.
 let hits=[]
 function schedule(start,stop){
  const notes=(plan.adagioAccents||score).filter(q=>q.time>=start&&q.time<stop).slice().sort((a,b)=>a.time-b.time)
  const beats=[start,...new Set(notes.map(q=>q.time).filter(t=>t>start))]
  function nearest(time){
   const beat=beats.reduce((best,t)=>Math.abs(t-time)<Math.abs(best-time)?t:best,start)
   const hit=hits.reduce((best,q)=>Math.abs(q.time-time)<Math.abs(best-time)?q.time:best,Infinity)
   return Math.abs(hit-time)<.045?hit:beat
  }
  const first=Math.min(...onset)
  const coda=Math.min(stop,Math.max(start,nearest(finish)))
  const bounds=onset.map(t=>t===first?start:Math.min(stop-.001,nearest(t)))
  const changes=[...new Set([...bounds,...(joins.length&&coda>Math.max(...bounds)&&coda<stop?[coda]:[]),stop])].sort((a,b)=>a-b)
  // Integrate smooth speed changes over the note attacks. The same media
  // time always gives the same distance, even when a frame is skipped.
  const n=Math.ceil((stop-start)*120),dt=(stop-start)/n
  const speed=new Float64Array(n+1),distance=new Float64Array(n+1)
  // Each fresh attack pulls the stroke forward and then releases it.
  // No movement is borrowed from the next note before it sounds.
  for(const q of hits.length?hits:notes){
   const center=(q.time-start)/dt,radius=.245/dt
   for(let i=Math.ceil(center);i<=Math.min(n,center+radius);i++){
    const x=(i-center)/radius
    speed[i]+=(.12+.76*(q.level??.35))*Math.sin(Math.PI*Math.sqrt(x))**2
   }
  }
  for(let i=1;i<=n;i++)distance[i]=distance[i-1]+.62+Math.tanh(speed[i])
  function at(t){
   const x=clamp((t-start)/(stop-start))*n,i=Math.min(n-1,Math.floor(x))
   return distance[i]+(x-i)*(distance[i+1]-distance[i])
  }
  // Work in musical distance. Each tip owns a serial chain of strokes.
  // A short cue introduces its letter immediately but leaves excess work
  // in the queue. The final phrase closes the reserved ends.
  const cost=r=>r.span+90
  const queue=[]
  let remaining=all.reduce((s,r)=>s+cost(r),0)
  keys.forEach((k,i)=>k.start=bounds[i])
  const accents=hits.length?hits:notes
  function timeAt(d){
   let lo=0,hi=n
   while(hi-lo>1){const m=(lo+hi)>>1;if(distance[m]<d)lo=m;else hi=m}
   return start+dt*(lo+(d-distance[lo])/(distance[hi]-distance[lo]))
  }
  for(const [index,begin] of changes.entries()){
   if(begin>=stop)break
   const end=changes[index+1],last=end===stop
   const from=at(begin),to=at(end)
   let budget=remaining*(to-from)/(at(stop)-from)
   const batch=[]
   for(const [id,group] of groups.entries()){
    if((bounds[id]??(coda===stop?Math.max(...bounds):Math.max(coda,...bounds)))!==begin||!group.length)continue
    const sorted=group.slice().sort((r,s)=>s.span-r.span)
    // Lead with a complete sweep sized for the available phrase.
    const lead=sorted.findIndex(r=>cost(r)<=budget/2)
    batch.push(sorted.splice(lead<0?sorted.length-1:lead,1)[0])
    queue.push(...sorted)
   }
   let used=batch.reduce((s,r)=>s+cost(r),0)
   while(queue.length){
    const r=queue[0]
    if(!last&&batch.length&&used+cost(r)*.5>budget)break
    batch.push(queue.shift());used+=cost(r)
   }
   remaining-=used
   const lanes=Array.from({length:3},()=>({sum:0,list:[]}))
   for(const r of batch){
    const lane=lanes.reduce((a,b)=>a.sum<=b.sum?a:b)
    lane.list.push(r);lane.sum+=cost(r)
   }
   for(const [pen,lane] of lanes.entries()){
    let cursor=begin,drawn=0
    for(const [i,r] of lane.list.entries()){
     drawn+=cost(r)
     r.pen=pen;r.begin=cursor
     if(i===lane.list.length-1)cursor=end
     else{
      const target=timeAt(from+(to-from)*drawn/lane.sum)
      const margin=Math.min(.075,(target-cursor)*.26,(end-target)*cost(lane.list[i+1])/(lane.sum-drawn)*.24)
      let best=margin
      cursor=target
      for(const q of accents){
       const delta=Math.abs(q.time-target)
       if(delta<best){best=delta;cursor=q.time}
      }
     }
     r.end=cursor
     const a=at(r.begin),span=at(r.end)-a
     r.pace=t=>{const u=clamp((at(t)-a)/span);return u*.62+smooth(u)*.38}
     r.state=-1
    }
   }
  }
 }
 schedule(0,plan.end)
 plan.syncPrint=pcm=>{
  const first=pcm.findIndex(x=>Math.abs(x)>=.001)
  const last=pcm.findLastIndex(x=>Math.abs(x)>=.001)
  if(first>=0&&last>first){
   const start=first/24000,stop=Math.min(plan.end,(last+1)/24000)
   if(stop<=start)return
   hits=fingerprintAttacks(pcm,start,stop)
   plan.printAccents=hits.map(q=>q.time)
   schedule(start,stop)
  }
 }
 const pens=Array.from({length:3},(_,i)=>{
  const pen=make('g',{id:i?'penFingerprint'+i:'penFingerprint','pointer-events':'none',visibility:'hidden'},layer)
  make('circle',{r:100,fill:'#fff'},pen)
  const ink=make('circle',{r:89},pen)
  make('circle',{r:38,fill:'#ffead5'},pen)
  const ring=make('circle',{fill:'none','stroke-width':18,opacity:0},pen)
  return {pen,ink,ring}
 })
 plan.paintArt=t=>{
  for(const key of keys){
   const sounded=t>=key.start
   if(sounded!==key.sounded){
    key.sounded=sounded
    const node=$('pair'+key.index)
    if(node){
     node.style.setProperty('--ridge-color',colors[key.index])
     node.classList.toggle('ridgeLetter',sounded)
    }
   }
  }
  const moving=[]
  for(const r of all){
   const done=t>=r.end
   if(t<r.begin){if(r.state!==0){r.line.removeAttribute('d');r.glint?.removeAttribute('d');r.state=0}continue}
   if(done&&r.state===2)continue
   const tip=draw(r,done?1:r.pace(t))
   r.state=done?2:1
   if(!done&&t>=r.begin){
    moving.push({r,tip})
   }
  }
  const strike=hits.findLast(q=>q.time<=t)
  const pulse=strike?clamp(1-(t-strike.time)/.135):0
  for(const [id,{pen,ink,ring}] of pens.entries()){
    const pick=moving.find(q=>q.r.pen===id)
    pen.setAttribute('visibility',pick?'visible':'hidden')
    if(!pick)continue
    const {r,tip}=pick
    const energy=plan.strength?.(t)||0
    const size=(.7+.3*clamp((r.end-t)/(.12*rate)))*(.75+.25*clamp((t-r.begin)/(.045*rate)))*(.76+.24*energy)
    pen.setAttribute('transform','translate('+tip[0]+' '+tip[1]+') scale('+size+')')
    ink.setAttribute('fill',r.ink)
    ring.setAttribute('stroke',r.ink)
    ring.setAttribute('r',105+95*(1-pulse))
    ring.setAttribute('opacity',pulse*pulse*(strike?.level||0))
  }
  svg.classList.toggle('finished',t>=plan.end)
 }
}

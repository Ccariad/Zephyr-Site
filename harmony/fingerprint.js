// Artistic mapping. Use the original score before any composer's register choices.
function ridgeProfile(letters){
 const n=letters.length, steps=letters.map(e=>{const p=catalog[e.source];return Math.log2(p.m/p.n)})
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
 const spread=mean(steps.map(Math.abs)),net=mean(steps),bias=net/spread
 const drift=mean(steps.map((v,i)=>v*(2*i+1-n)/n))/spread
 const reversals=steps.slice(1).filter((v,i)=>v*steps[i]<0).length/Math.max(1,n-1)
 const peak=Math.max(...steps.map(Math.abs))
 // Order-sensitive projections distinguish letters sharing the same notes.
 const wave=(j)=>Math.tanh(letters.reduce((s,e,i)=>{
  const is243=e.source===14&&(e.c==='243'||e.lily243||(n===1&&typeof sharedName==='string'&&phraseKey(sharedName)==='243'))
  const symbol=(is243?243:e.source+1)+((e.digit!=null||/^\d$/.test(e.c))?26:0)+37*e.v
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
  if(pts.length<16)return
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
function fingerprintArt(svg,plan,letters){
 const N=letters.length,tau=Math.PI*2,rate=(plan.stretch||1)*.9
 const finish=plan.resolution??plan.coda??plan.end*.78
 const cues=plan.performance||plan.cues||[]
 const score=plan.events||cues
 const onset=letters.map(e=>{
  const cue=cues.find(c=>c.t===e.t&&c.v===e.v&&!c.answer)
  return cue?.downbeat??cue?.time??e.time
 })
 const melody=score.slice(0,plan.closingIndex??score.length).sort((a,b)=>a.time-b.time)
 const keys=letters.map((e,index)=>{
  const start=onset[index],end=onset.find(t=>t>start+.00001)??finish
  const response=cues.find(c=>c.t===e.t&&c.v===e.v&&c.answer)?.time
  const {n:a,m:b}=catalog[e.source],step=Math.log2(b/a),leap=Math.abs(step)
  const attacks=[]
  for(const q of melody){
   if(q.time<start-1e-6||q.time>=end-1e-6)continue
   const prev=attacks.at(-1)
   if(prev&&q.time-prev.at<Math.min(.1*(plan.stretch||1),.12*(end-start)))prev.weight+=q.level||.32
   else attacks.push({at:q.time,weight:q.level||.32})
  }
  if(!attacks.length||attacks[0].at>start+.001)attacks.unshift({at:start,weight:.36})
  return {index,start,end,source:e.source??e.k,step,leap,attacks,sweep:.28+.72*leap,answer:response,register:Math.log2(a/486)}
 })
 const close=[...new Set(score.slice(plan.closingIndex??score.length).map(n=>n.time).filter(t=>t>=finish&&t<plan.end-.04*rate))].sort((a,b)=>a-b)
 if(!close.length)close.push(finish,finish+(plan.end-finish)*.2,finish+(plan.end-finish)*.4)
 const widest=keys.reduce((a,b)=>a.leap>=b.leap?a:b).index
 const smooth=x=>clamp(x)**2*(3-2*clamp(x))
 let seed=keys.reduce((a,e)=>(Math.imul(a,31)+e.source)>>>0,0)
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)

 const profile=ridgeProfile(letters),lines=ridgeLines(profile)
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
 for(const r of all){
  const pts=r.pts,n=pts.length,pressure=rand()*.67,phase=rand()*tau
  let noise=0
  r.edge=pts.map(([x,y],i)=>{
   const a=pts[Math.max(i-2,0)],b=pts[Math.min(i+2,n-1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(.01,Math.hypot(dx,dy))
   noise=noise*.72+rand()*.22-.11
   const fine=.68+.32*smooth(1.1-Math.hypot(x/373,y/513))
   const taper=r.closed?1:.56+.44*smooth(Math.min(n-1-i,i)/12)
   let w=5.02+pressure+.42*Math.sin(i*.066+phase)+.36*Math.sin(x/32+y/44)+noise
   w*=fine*taper*(1-.17*smooth((Math.abs(x)-235)/108))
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
 for(const [id,group] of groups.entries()){
  const e=keys[id],final=!e
  let times=final?close.slice():e.attacks.map(q=>q.at)
  if(!final&&e.answer>e.start&&e.answer<e.end){
   let nearest=times.reduce((i,t,j)=>Math.abs(t-e.answer)<Math.abs(times[i]-e.answer)?j:i,0)
   if(nearest&&Math.abs(times[nearest]-e.answer)<.09*rate)times[nearest]=e.answer
   else if(!times.includes(e.answer))times.push(e.answer)
   times.sort((a,b)=>a-b)
  }
  const target=final?Math.min(plan.end-.02*rate,Math.max(finish+4.9*rate,close.at(-1)+.65*rate)):e.end
  const count=Math.min(times.length,7)
  const starts=Array.from({length:count},(_,j)=>times[Math.round(j*(times.length-1)/Math.max(1,count-1))])
  if(!final&&times.length===8)starts.splice(0,7,...times.slice(0,7))
  group.forEach((r,i)=>{
   const j=final?i%count:Math.min(count-1,Math.floor((id===widest?4.7:6.75)*count/7*i/group.length))
   const offset=rate*(final?.043*Math.floor(i/count):.024*(i%3))
   r.begin=starts[j]+Math.min(offset,(target-starts[j])*.35)
   const available=target-r.begin
   r.end=r.begin+Math.min(available,rate*(final?.85+1.45*r.span/1200:Math.max(.63,r.span/(410-75*e.sweep)+.36)))
   if(!final&&r.span>=510&&!i)r.end=Math.min(target,r.begin+2.99*rate)
   if(!final&&(r.span>185||group.length===1)&&i===group.length-1)r.end=target
   if(!final&&id===widest)r.end=target-Math.min(available*.28,(group.length-i-1)*.04*rate)
   const marks=[r.begin,...times.filter(t=>t>r.begin+.08*rate&&t<r.end-.025*rate),r.end]
   const weights=marks.slice(0,-1).map((a,i)=>(marks[i+1]-a)*(.63+.37*(final?1:e.attacks.find(v=>Math.abs(v.at-a)<.09*rate)?.weight*2||1)))
   const total=weights.reduce((a,b)=>a+b,0)
   r.pace=t=>{
    let v=0
    for(let i=0;i<weights.length&&t>=marks[i];i++){
     const u=clamp((t-marks[i])/(marks[i+1]-marks[i]))
     v+=weights[i]*(.22*u+.78*(1-(1-u)**1.94))
    }
    return clamp(v/total)
   }
  })
 }
 const pens=Array.from({length:3},(_,i)=>{
  const pen=make('g',{id:i?'penFingerprint'+i:'penFingerprint','pointer-events':'none',visibility:'hidden'},layer)
  make('circle',{r:100,fill:'#fff'},pen)
  const ink=make('circle',{r:89},pen)
  make('circle',{r:38,fill:'#ffead5'},pen)
  return {pen,ink}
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
   if(!done&&r.end-t>.008&&t>r.begin){
    moving.push({r,tip})
   }
  }
  moving.sort((a,b)=>b.r.span-a.r.span)
  const chosen=[]
  for(const {pen,ink} of pens){
    const available=({tip})=>chosen.every(q=>Math.hypot(tip[0]-q[0],tip[1]-q[1])>235)
    const pick=moving.find(q=>q.r===pen.ridge&&available(q))||moving.find(available)
    pen.setAttribute('visibility',pick?'visible':'hidden')
    pen.ridge=pick?.r
    if(!pick)continue
    const {r,tip}=pick
    chosen.push(tip)
    const energy=plan.strength?.(t)||0
    const size=clamp((r.end-t)/(.12*rate))*clamp((t-r.begin)/(.045*rate))*(.76+.24*energy)
    pen.setAttribute('transform','translate('+tip[0]+' '+tip[1]+') scale('+size+')')
    ink.setAttribute('fill',r.ink)
  }
  svg.classList.toggle('finished',t>=plan.end)
 }
}

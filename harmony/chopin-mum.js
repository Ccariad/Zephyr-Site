// Chopin • an ink and watercolor chrysanthemum. Each hand still follows its
// original piano attacks. Tints, folds and pooled edges use the letter pigment.
function drawChopinMum(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos,PI,log2}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
 const times=[...new Set(notes.map(e=>e.time))], last=times.length-1;
 const decay=.085*plan.nocturne.factor;
 const move=(v,dt)=>.14*dt+v*decay*(1-Math.exp(-dt/decay));
 // Integrate each hand once. Replaying and seeking use exactly the same curves.
 const hands=[false,true].map(left=>{
  const v=new Float64Array(last+1),d=new Float64Array(last+1);
  let i=0;
  for(const e of notes){
   if(times[i]<e.time)i++;
   v[i]+=(left===e.left?1:.27)*(e.velocity/70)**1.55;
  }
  for(i=1;i<=last;i++){
   const dt=times[i]-times[i-1];
   d[i]=d[i-1]+move(v[i-1],dt);
   v[i]=Math.min(4,v[i]+v[i-1]*Math.exp(-dt/decay));
  }
  return {d,v,now:0};
 });

 const index=new Map(times.map((t,i)=>[t,i])),finish=times[last]
 const cues=plan.performance.filter(c=>!c.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const defs=node('defs',{},paper)
 let serial=0,radius=0
 const layers=Array.from({length:4},()=>node('g',{},paper))
 const jobs=[],svg=paper.ownerSVGElement
 const clamp=x=>Math.max(0,Math.min(1,x))
 const xy=p=>p.map(x=>x.toFixed(2)).join(' '),line=ps=>'M'+ps.map(xy).join('L')
 const intervals=pairs.map(([a,b])=>log2(b/a))
 const axis=pairs.reduce((x,[a,b],k)=>x+log2(a/b)*(k+1)+log2(a/243),0)
 const tilt=Math.tanh(intervals.reduce((x,v)=>x+v,0))
 const origin=[400+19*sin(axis),413+16*tilt]
 const body=notes.filter(q=>q.time<plan.coda),cadence=notes.slice(body.length)
 function petal(id,attack,reply,layer,angle,reach,bend,hook,width,end,show){
  const color=colors[id],ink=inkFor(letters[id]),g=node('g',{'data-letter':id,'data-layer':layer,'data-hand':attack.left?'left':'right'},layers[layer])
  const edges=[[],[]],rib=[],steps=86,phase=angle*3+attack.f/173+id
  const lean=.28*sin(axis+angle)+.18*cos(phase)
  const base=layer===3?-7:2
  let x=origin[0]+base*cos(angle),y=origin[1]+base*sin(angle)
  for(let k=0;k<=steps;k++){
   const u=k/steps,z=clamp((u-.59)/.41)
   const a=angle+bend*(u+.12*sin(2*PI*u))+hook*z*z*(3-2*z)
   if(k){x+=reach*cos(a)/steps;y+=reach*sin(a)/steps}
   // A loaded brush opens towards the shoulder and rounds off at the tip.
   const shoulder=(.48+.76*u)*Math.sqrt(Math.max(0,4*u*(1-u)))
   const w=width*shoulder*(1+.082*sin(8*u+phase)+.043*cos(17*u+angle))
   const point=v=>[x-w*v*sin(a),y+w*v*cos(a)]
   const skew=lean*sin(PI*u)+.08*sin(9*u+phase)
   edges[0].push(point(-1+skew));edges[1].push(point(1+skew))
   rib.push(point(.16*sin(5*u+hook)+.35*skew))
  }
  // A single, slightly tilted view of the entire bloom. No radial clipping
  // of individual petals, so neighboring tips can finish at different depths.
  for(const row of [...edges,rib])for(const p of row){
   const x=p[0]-origin[0],y=p[1]-origin[1]
   p[0]=origin[0]+.99*x+.064*y
   p[1]=origin[1]+.90*y+.046*x
   radius=Math.max(radius,Math.hypot(p[0]-400,p[1]-400))
  }
  const startPoint=rib[0],endPoint=rib[steps],uid='chopin-paint-'+serial++
  const gradient=node('linearGradient',{id:uid,gradientUnits:'userSpaceOnUse',
   x1:startPoint[0],y1:startPoint[1],x2:endPoint[0],y2:endPoint[1]},defs)
  const tint=.84+.14*cos(phase)
  for(const [offset,tone,alpha] of [[0,ink,.64],[.22,color,.79],[.52+.11*sin(phase),color,.34],
     [.82,color,.66],[.95,color,.28],[1,ink,.52]]){
   node('stop',{offset,'stop-color':tone,'stop-opacity':alpha*tint},gradient)
  }
  const blend=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  const outline=(left,right)=>line(left.concat(right.slice().reverse()))+'Z'
  // Two offset washes leave small, irregular filaments of light along the edge.
  const bleed=edges.map((row,j)=>row.map((p,k)=>blend(rib[k],p,
   1.08+.047*sin(.33*k+phase+j*4)+.024*cos(.83*k+j)+.019*sin(k*2.6+phase))))
  const wet=node('path',{d:outline(...bleed),fill:color,opacity:0},g)
  const paint=node('g',{opacity:0},g)
  const ground=node('path',{fill:'#fafcff',opacity:[.5,.66,.76,.86][layer]},paint)
  const fill=node('path',{fill:'url(#'+uid+')'},paint)
  // A tapered reserve of bare paper, off the center vein, catches light.
  const light=hook>0?0:1
  const washLine=(u,k)=>blend(rib[k],edges[light][k],u)
  const glint=[[],[]]
  for(let k=15;k<=81;k++){
   const u=(k-15)/66,mid=.56+.14*sin(6*u+phase),w=.18*sin(PI*u)**1.6
   glint[0].push(washLine(mid-w,k));glint[1].push(washLine(mid+w,k))
  }
  const dry=node('path',{d:outline(...glint),fill:'#fff',opacity:0},paint)
  // Let the pigment pool unevenly on the opposite side of the fold.
  // Small broken deposits follow the contour rather than the screen.
  const pools=[[],[]],grain=[]
  for(let k=8;k<steps;k++){
   const u=(k-8)/(steps-8),v=.42+.13*cos(9*u+phase)+.06*sin(21*u-angle)
   const w=(.27+.033*sin(k*2.18)+.062*cos(18*u+phase))*sin(PI*u)**.73
   const across=t=>blend(rib[k],edges[1-light][k],t)
   pools[0].push(across(v-w));pools[1].push(across(v+w))
   if(layer<2&&k%2===0){
    const dot=across(v+w+.11*sin(17.1*k+phase))
    grain.push('M'+xy(dot)+'l'+xy([.42*cos(k+angle),.62*sin(k+phase)]))
   }
  }
  const glaze=node('g',{opacity:0},paint)
  node('path',{d:outline(...pools),fill:color,opacity:.36},glaze)
  if(grain.length)node('path',{d:grain.join(''),fill:'none',stroke:ink,'stroke-width':1.2,opacity:.32},glaze)
  const start=attack.time,second=reply.time
  const h=hands[+attack.left],guide=show?node('g',{},guides):null
  // Mix continuous movement with the impulse of the pianist's hand.
  const progress=a=>{
   const lo=h.d[index.get(a)],span=h.d[index.get(end)]-lo
   return t=>t<=a?0:t>=end?1:.54*(t-a)/(end-a)+.46*(h.now-lo)/span
  }
  const fillProgress=progress(second)
  const sweepProgress=progress(start)
  let prior=-1
  jobs.push(t=>{
   const v=sweepProgress(t)
   if(v===prior)return
   prior=v
   const f=v+v*v*(1-v)*.88
   const q=f*steps,k=Math.floor(q)
   const piece=row=>{
    const part=row.slice(0,k+1)
    if(k<steps)part.push(blend(row[k],row[k+1],q-k))
    return part
   }
   const d=outline(piece(edges[0]),piece(edges[1]))
   ground.setAttribute('d',d);fill.setAttribute('d',d)
   paint.setAttribute('opacity',clamp(f*4))
   wet.setAttribute('opacity',(.075+.04*sin(phase))*f**4)
   dry.setAttribute('opacity',(.39+.11*cos(phase))*f**4)
   glaze.setAttribute('opacity',f**3)
  })
  // The petals lean into different currents. Return to the exact drawn
  // outline on the last attack. Pen and ink share the same transform.
  if(layer<3){
   const speed=1.48+.23*cos(hook)+.21*layer,phase=angle+hook*.53
   const hand=attack.left?-1:1,amplitude=2.35+.82*sin(bend+angle)
   let rested=true
   jobs.push(t=>{
    if(t<=start||t>=finish){
     if(!rested){g.removeAttribute('transform');guide?.removeAttribute('transform');rested=true}
     return
    }
    const tail=clamp((finish-t)/1.31),age=t-start
    const gust=.7*sin(age*speed+phase)+.3*sin(2.74*age+angle*2)
    const turn=hand*amplitude*(gust+.7*(1-fillProgress(t)))*tail*tail*(3-2*tail)
    const tr='rotate('+turn.toFixed(4)+' '+xy(origin)+')'
    g.setAttribute('transform',tr);guide?.setAttribute('transform',tr);rested=false
   })
  }
  function trace(points,a,stroke,w,role,tip){
   const fraction=progress(a)
   const path=node('path',{d:line(points),stroke,'stroke-width':w,'data-start':a,'data-end':end,'data-role':role,'data-letter':id},g)
   const strength={sweep:.54,fold:.30,rib:.58,'rolled-edge':.31,vein:.44}[role]
   path.setAttribute('opacity',strength*(.87+.13*cos(phase)))
   const len=path.getTotalLength(),pen=tip?ringTip(guide,ink,.48):null
   path.setAttribute('stroke-dasharray',len+' '+(len+3))
   let prev=-1
   jobs.push(t=>{
    const u=fraction(t)
    if(prev===u)return
    prev=u
    const f=u+u*u*(1-u)*.88
    path.setAttribute('stroke-dashoffset',(1-f)*len)
    path.setAttribute('visibility',u?'visible':'hidden')
    if(pen)pen(u>0&&u<1?path.getPointAtLength(f*len):null,1)
   })
  }
  trace(edges[0],start,ink,1.38,'sweep',show)
  trace(edges[1],second,shadeNote(color,.76),1.04,'fold',false)
  trace(rib,second,shadeNote(color,.77),1.12,'rib',false)
  if(layer<3){
   // Follow the actual folded surface. Each side branch grows from the midrib.
   const between=(k,side,u)=>rib[k].map((v,j)=>v+(edges[side][k][j]-v)*u)
   const roll=hook>0?1:0
   const ridge=rib.map((_,k)=>between(k,roll,.72+.15*cos(k*.11+bend)))
   trace(ridge,second,shadeNote(color,.59),.98,'rolled-edge',false)
   const shade=node('path',{d:line(ridge.concat(edges[roll].slice().reverse()))+'Z',fill:ink,opacity:0},g)
   let shadow=-1
   jobs.push(t=>{
    const u=fillProgress(t)
    if(u!==shadow){shadow=u;shade.setAttribute('opacity',.17*u*u*u)}
   })
   if(layer<2){
    const accents=notes.filter(q=>q.time>=second&&q.time<second+.56*(end-second))
    const count=layer===0?10:6
    for(let j=0;j<count;j++){
     const k=12+Math.floor(46*j/count),side=j%2
     const onset=accents[Math.floor(j*accents.length/count)]?.time??second
     const vein=Array.from({length:15},(_,i)=>between(k+i,side,(side===roll?.69:.94)*(i/14)**1.6))
     trace(vein,onset,ink,.83,'vein',false)
    }
   }
  }
 }

 // Give each hand its own spiral. Sample the accompaniment and melody
 // independently so even the opening bass notes draw a visible stroke.
 const phaseOf=q=>q.time*2.1+log2(q.f/243)*PI
 const spiral=PI*(3-Math.sqrt(5))
 for(const left of [true,false]){
  const hand=body.filter(e=>e.left===left)
  const count=Math.min(hand.length,Math.round((left?27:32)+Math.min(13,letters.length*1.4)))
  let cue=0
  for(let j=0;j<count;j++){
   const k=Math.floor(j*hand.length/count),q=hand[k],i=index.get(q.time)
   if(i>=last-1)continue
   while(cue+1<cues.length&&cues[cue+1].downbeat<=q.time)cue++
   const id=cues[cue]?.id??0,d=intervals[id],pitch=log2(pairs[id][0]/243)
   const rise=Math.tanh(log2(q.f/(hand[k-1]?.f||q.f))),height=Math.tanh(log2(q.f/324))
   const sign=left?1:-1,layer=left?[0,1,0,2,0,1,2][j%7]:[1,2,0,1,2,0,1][j%7]
   const angle=axis+(left?0:PI)+sign*j*spiral+.26*rise+.35*d+.16*pitch
   const shape=angle-axis*.37
   const lengthBias=.92+.104*sin(3*shape+axis)+.074*cos(5*shape-pitch)
      +.048*sin(phaseOf(q))+ .043*height+.045*tilt*cos(angle)
   const reach=[292,212,148][layer]*lengthBias
   const bend=.42*Math.tanh(d)+.45*sin(angle*2+pitch)+.2*rise
   const hook=(Math.abs(rise)<.04?sign:Math.sign(rise))*(.28+.16*Math.abs(Math.tanh(d))+.12*(1+height))
   const width=[32,27,22][layer]*(.94+.15*sin(phaseOf(q)+angle)+.14*q.level)
   const next=times[i+1],reply=next-q.time<.46?{time:next}:q
   const target=q.time+[1.95,1.43,1.06][layer]*(1-.2*height+.14*sin(2*angle))
   let stop=i+2
   while(stop<last&&times[stop]<target&&times[stop]<plan.coda+.36)stop++
   petal(id,q,reply,layer,angle,reach,bend,hook,width,times[stop],layer===0||j%4===0)
  }
 }
 // Overlap the short center petals during the coda. Complete
 // the innermost one on the final piano attack and hold through the decay.
 const close=[...new Map(cadence.filter(e=>e.time<finish).map(e=>[e.time,e])).values()]
 const curls=Math.min(30,close.length)
 for(let j=0;j<curls;j++){
  const k=curls===1?0:Math.round(j*(close.length-1)/(curls-1)),q=close[k]
  const id=letters.length-1-j%letters.length,d=intervals[id]
  const end=times[Math.min(last,index.get(q.time)+4)]
  const u=j/curls,angle=axis+j*spiral+.18*sin(q.time*2.2)
  const core=(124-89*u)*(1+.11*sin(3*angle+axis)+.055*cos(j*7))
  petal(id,q,q,3,angle,core,.55+.26*Math.tanh(d),.42+.27*cos(angle),
    (22-12*u)*(1+.14*sin(j*2)),end,j%5===0)
 }
 const fit=Math.min(1.16,333/radius)
 for(const group of [paper,guides])group.setAttribute('transform','translate(400 400) scale('+fit+') translate(-400 -400)')
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  t=Math.min(t,finish)
  let lo=0,hi=last
  while(lo<hi){const m=(lo+hi+1)>>1;if(times[m]<=t)lo=m;else hi=m-1}
  for(const h of hands)h.now=h.d[lo]+move(h.v[lo],Math.max(0,t-times[lo]))
  if(!orbit){orbit=svg.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+Math.max(0,t)*5)+')')
  for(const job of jobs)job(t)
 }}
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance)
 paths.rosePen.paint(-1)
}

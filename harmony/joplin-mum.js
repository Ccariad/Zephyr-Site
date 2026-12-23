// Joplin: the bass fans out, the ascending runs unfurl and the cadence
// gathers into short quills. All motion is evaluated on the playback clock.
function drawJoplinMum(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos,PI,log2}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
 const groups=[]
 for(const cue of plan.performance.filter(c=>!c.answer).sort((a,b)=>a.downbeat-b.downbeat)){
  if(!groups.length||groups.at(-1).start!==cue.downbeat)groups.push({start:cue.downbeat,ids:[]})
  groups.at(-1).ids.push(cue.id)
 }
 const layers=Array.from({length:4},()=>node('g',{},paper))
 const jobs=[],svg=paper.ownerSVGElement
 const clamp=x=>Math.max(0,Math.min(1,x))
 const xy=p=>p.map(x=>x.toFixed(2)).join(' '),line=ps=>'M'+ps.map(xy).join('L')
 const intervals=pairs.map(([a,b])=>log2(b/a))
 const axis=pairs.reduce((x,[a,b],k)=>x+log2(a/b)*(k+1)+log2(a/243),0)
 const tilt=Math.tanh(intervals.reduce((x,v)=>x+v,0))
 const origin=[400+15*sin(axis),400+18*tilt]
 const body=notes.filter(q=>q.time<plan.coda),cadence=notes.slice(body.length)
 let serial=0
 function petal(id,attack,reply,layer,angle,reach,bend,hook,width,end,show){
  const color=colors[id],ink=shadeNote(color,.53),g=node('g',{'data-letter':id},layers[layer])
  const edges=[[],[]],rib=[],steps=86
  let x=origin[0]+6*cos(angle),y=origin[1]+6*sin(angle),extent=1
  for(let k=0;k<=steps;k++){
   const u=k/steps,z=clamp((u-.68)/.32)
   const a=angle+bend*(u+.21*sin(2*PI*u))+hook*z*z*(2-z)
   if(k){x+=reach*cos(a)/steps;y+=reach*sin(a)/steps}
   const w=width*(layer===0?1.52:1.21)*(.11+.89*sin(PI*u)**.67)*(.78+.22*cos(8*u+bend))*(1-.65*z)
   const point=v=>[x-w*v*sin(a),y+w*v*cos(a)]
   edges[0].push(point(-1));edges[1].push(point(1));rib.push(point(.21*sin(5*u+hook)))
   extent=Math.max(extent,(Math.hypot(x-400,y-400)+w)/323)
  }
  if(extent>1)for(const row of [...edges,rib])for(const p of row)for(let j=0;j<2;j++)p[j]=400+(p[j]-400)/extent
  const fill=node('path',{d:line(edges[0].concat(edges[1].slice().reverse()))+'Z',fill:color,opacity:0},g)
  const start=attack.time,second=reply.time
  let last=-1
  jobs.push(t=>{
   const f=clamp((t-second)/(end-second))
   if(f!==last){last=f;fill.setAttribute('opacity',(.16+.065*layer)*f*f)}
  })
  function trace(points,a,stroke,w,role,tip){
   const path=node('path',{d:line(points),stroke,'stroke-width':w,'data-start':a,'data-end':end,'data-role':role,'data-letter':id},g)
   const len=path.getTotalLength(),pen=tip?ringTip(guides,ink,.48):null
   path.setAttribute('stroke-dasharray',len+' '+(len+3))
   let prev=-1
   jobs.push(t=>{
    const u=clamp((t-a)/(end-a))
    if(prev===u)return
    prev=u
    const f=u+u*u*(1-u)*.88
    path.setAttribute('stroke-dashoffset',(1-f)*len)
    path.setAttribute('visibility',u?'visible':'hidden')
    if(pen)pen(u>0&&u<1?path.getPointAtLength(f*len):null,1)
   })
  }
  trace(edges[0],start,ink,1.85,'sweep',show)
  trace(edges[1],second,shadeNote(color,.76),1.24,'fold',false)
  trace(rib,second,color,1.32,'rib',false)
  if(layer<3){
   // Follow the actual folded surface. Each side branch grows from the midrib.
   const between=(k,side,u)=>rib[k].map((v,j)=>v+(edges[side][k][j]-v)*u)
   const roll=hook>0?1:0
   const ridge=rib.map((_,k)=>between(k,roll,.72+.15*cos(k*.11+bend)))
   trace(ridge,second,shadeNote(color,.59),.98,'rolled-edge',false)
   const shade=node('path',{d:line(ridge.concat(edges[roll].slice().reverse()))+'Z',fill:ink,opacity:0},g)
   let shadow=-1
   jobs.push(t=>{
    const u=clamp((t-second)/(end-second))
    if(u!==shadow){shadow=u;shade.setAttribute('opacity',.45*u*u*u)}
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
 for(let h=0;h<groups.length;h++){
  const {start,ids}=groups[h],stop=groups[h+1]?.start??plan.coda
  const row=body.filter(q=>q.time>=start-.00001&&q.time<stop-.00001)
  if(!row.length)continue
  const span=stop-start
  for(let v=0;v<ids.length;v++){
   const id=ids[v],d=intervals[id],pitch=log2(pairs[id][0]/243)
   const density=Math.ceil(36/letters.length**.74+3.6*Math.abs(d)+1.8*Math.abs(pitch))
   const run=row.filter((q,i)=>i%ids.length===v)
   if(!run.length)run.push(row[0])
   for(let j=0;j<density;j++){
    const k=Math.floor(j*run.length/density),q=run[k],next=run[k+1]||q
    const reply=next.time-q.time<span*.12?next:q
    const rise=log2(q.f/run[Math.max(0,k-1)].f),height=Math.tanh(log2(q.f/324))
    const layer=j<2?0:(j+id)%3
    const angle=axis+serial++*2.39996323+.37*rise+.43*d+.19*pitch
    const reach=[350,254,147][layer]*(.89+.17*sin(angle*3+axis)+.13*height+.11*tilt*cos(angle)+.21*q.level)
    const bend=1.08*d+.63*sin(angle*2+pitch)+.26*rise
    const hook=(rise===0?(j%2?1:-1):Math.sign(rise))*(1.9+1.38*Math.abs(d)+1.2*(1+height))
    const end=Math.min(plan.end,reply.time+span*(.19+.17*(1-height)+.07*Math.abs(d)))
    petal(id,q,reply,layer,angle,reach,bend,hook,7+3*Math.abs(d)+3*q.level,end,j%Math.max(1,Math.ceil(density/8))===0)
   }
  }
 }
 cadence.forEach((q,k)=>{
  const id=(letters.length-1-k%letters.length),d=intervals[id]
  const last=k===cadence.length-1
  petal(id,q,q,3,axis+k*2.39996323,96-48*k/cadence.length,.9+d,2.8+d,5.5,
   last?plan.end:Math.min(plan.end,q.time+Math.max(.32,q.d*.72)),last||k%4===0)
 })
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  if(!orbit){orbit=svg.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+Math.max(0,t)*5)+')')
  for(const job of jobs)job(t)
 }}
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance)
 paths.rosePen.paint(-1)
}

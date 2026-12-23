// Cosmos for Scott Joplin. Use the performance clock for every stroke and recoil.
function drawJoplinCosmos(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos,PI,log2}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
 const clamp=x=>Math.max(0,Math.min(1,x)),jobs=[],svg=paper.ownerSVGElement
 const calls=plan.performance.filter(q=>!q.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const body=notes.filter(q=>q.time<plan.coda),tail=notes.slice(body.length)
 const n=letters.length,turn=pairs.reduce((v,[a,b],i)=>v+log2(a/b)*(i+1)+log2(a/243),0)
 const count=Math.min(12,Math.max(n,8+(Math.round(Math.abs(turn)*4)%2)))
 const step=2*PI/count,skip=({8:3,9:4,10:3,11:5,12:5})[count]
 const points=(fn,m=64)=>Array.from({length:m+1},(_,i)=>fn(i/m))
 const line=ps=>'M'+ps.map(p=>p.map(x=>x.toFixed(2)).join(' ')).join('L')
 const petals=[],rate=plan.stretch||1
 function stroke(g,ps,id,a,b,width,tone,role,guide){
  const color=colors[id],ink=tone===1?color:shadeNote(color,tone)
  const p=node('path',{d:line(ps),stroke:ink,'stroke-width':width,'data-start':a,'data-end':b,'data-letter':id,'data-role':role},g)
  const len=p.getTotalLength(),pen=guide?ringTip(guide,shadeNote(color,.55),.48):null
  p.setAttribute('stroke-dasharray',len+' '+(len+3))
  let prev=-1
  jobs.push(t=>{
   const u=clamp((t-a)/(b-a))
   if(prev===u)return
   prev=u
   const f=u+.85*u*u*(1-u)
   p.setAttribute('stroke-dashoffset',len*(1-f))
   p.setAttribute('visibility',u?'visible':'hidden')
   if(pen)pen(u>0&&u<1?p.getPointAtLength(len*f):null,1)
  })
 }
 for(let i=0;i<count;i++){
  const first=Math.floor(i*n/count),stop=Math.max(first+1,Math.floor((i+1)*n/count))
  const id=calls[first].id,[a,b]=pairs[id],delta=log2(b/a)
  const phase=turn+.037*a+i*2.4,theta=turn+step*(i*skip+.057*sin(phase))
  const reach=263+23*sin(phase)+15*Math.tanh(delta)
  const width=reach*Math.tan(step/2)*(.91+.07*cos(phase))
  const bend=26*Math.tanh(delta)+17*sin(phase*2)
  const g=node('g',{'data-petal':i},paper),guide=node('g',{},guides)
  // A narrow throat opens to a broad fluted fan, with a three-lobed lip.
  function surface(u,v){
   const rim=7*cos(3*PI*v)+2.6*sin(7*PI*v+phase)-38*v*v
   const r=30+(reach-30)*u+rim*u**5
   const w=width*(.095+.86*u+.24*sin(PI*u))*(1+.035*sin(8*u+phase))
   const y=bend*sin(PI*u)+w*v+4*sin(5*u+phase+v*3)*u
   return [400+r*cos(theta)-y*sin(theta),400+r*sin(theta)+y*cos(theta)]
  }
  const start=calls[first].downbeat,finish=calls.slice(stop).find(q=>q.downbeat>start)?.downbeat??plan.coda
  const row=body.filter(q=>q.time>=start-.00001&&q.time<finish-.00001)
  const parts=Math.ceil((first+1)*count/n)-Math.ceil(first*count/n)
  const part=i-Math.ceil(first*count/n)
  const run=parts>1?row.slice(Math.floor(row.length*part/parts),Math.floor(row.length*(part+1)/parts)):row
  const events=run.length?run:row.length?row:body
  const at=f=>events[Math.floor(f*(events.length-1))].time
  const span=Math.max(.25*rate,(finish-start)/Math.max(1,parts))
  const end=f=>Math.min(plan.end,at(f)+Math.min(1.34*rate,span*.63))
  const ink=node('g',{opacity:0},g)
  const along=v=>points(u=>surface(u,v))
  const lip=(l,r)=>points(u=>surface(1,l+(r-l)*u),32)
  const shape=(l,r)=>line(along(l).concat(lip(l,r),along(r).reverse()))+'Z'
  node('path',{d:shape(-1,1),fill:'#fafcff'},ink)
  node('path',{d:shape(-1,1),fill:colors[id],opacity:.2},ink)
  for(let j=0;j<24;j++){
   const v=j/12-1
   node('path',{d:shape(v,v+1/12),fill:colors[id],opacity:.07+.49*(.5+.5*cos(11*v+phase))**2},ink)
  }
  const left=at(0),right=at(.09)
  let last=-1
  jobs.push(t=>{
   const u=clamp((t-right)/(end(.09)-right))
   if(u!==last){last=u;ink.setAttribute('opacity',u*u*(3-2*u))}
  })
  for(const s of [-1,1])stroke(g,along(s).concat(lip(s,0)),id,s<0?left:right,end(s<0?0:.09),2.6,.5,'edge',guide)
  stroke(g,along(0),id,at(.14),end(.14),2,1,'rib',guide)
  for(let j=0;j<16;j++){
   const f=.18+.8*j/16,v=(j%2?1:-1)*(.11+.116*Math.floor(j/2))
   const owner=calls[first+Math.floor(j*(stop-first)/16)].id
   const vein=u=>surface(u,v*(.52+.48*u)+.033*sin(6*u+phase)*sin(PI*u))
   stroke(g,points(vein),owner,at(f),end(f),j%4<2?1.32:.83,.63,'vein',j===6?guide:null)
   for(let k=0;k<3;k++){
    const t0=.23+.19*k+.045*sin(j)
    stroke(g,points(s=>{
     const u=t0+.19*s
     return surface(u,v*(.52+.48*u)+.033*sin(6*u+phase)*sin(PI*u)+Math.sign(v)*.091*s*s)
    },15),owner,at(f),end(f),.78,.74,'branch')
   }
  }
  petals.push({g,guide,theta,left,phase,hits:[]})
 }
 // Alternate the downbeat and answering hand, allowing individual petals to rebound.
 notes.forEach((q,i)=>{
  const open=petals.filter(p=>p.left<=q.time)
  if(!open.length)return
  const p=open[(i*3+Math.round(q.f/54))%open.length]
  p.hits.push([q.time,(q.pan<0?-1:1)*(.38+Math.min(.62,q.level)),(.39+.16*Math.abs(sin(p.phase)))*rate])
 })
 for(const p of petals){
  const x=400+31*cos(p.theta),y=400+31*sin(p.theta)
  let previous=''
  jobs.push(t=>{
   let tilt=0,lift=0
   for(const [a,v,d] of p.hits){
    if(a>t)break
    const u=(t-a)/d
    if(u>=1)continue
    const wave=sin(2*PI*u)*(1-u)**2
    tilt+=v*wave;lift+=Math.abs(v)*wave
   }
   const s=1+.076*Math.tanh(lift)
   const transform='translate('+x+' '+y+') rotate('+(6*Math.tanh(tilt))+') scale('+s+') translate('+(-x)+' '+(-y)+')'
   if(transform!==previous){previous=transform;p.g.setAttribute('transform',transform);p.guide.setAttribute('transform',transform)}
  })
 }
 // Spiral disk florets accumulate with the score and close at the last decay.
 const center=node('g',{},paper)
 const row=notes.length>144?Array.from({length:144},(_,i)=>notes[Math.round(i*(notes.length-1)/143)]):notes
 row.forEach((q,i)=>{
  const f=i/Math.max(1,row.length-1),a=i*2.39996323+turn,r=52*Math.sqrt(1-f)
  const x=400+r*cos(a),y=400+r*sin(a),id=calls.findLast(c=>c.downbeat<=q.time+.00001)?.id??0
  const size=4+20/Math.sqrt(row.length)
  const ps=points(u=>{const z=2*PI*u+a,w=size*(1+.19*cos(5*z));return [x+w*cos(z),y+w*sin(z)]},32)
  const last=i===row.length-1,end=last?plan.end:Math.min(plan.end,q.time+.38*rate)
  const seed=node('path',{d:line(ps)+'Z',fill:colors[id],opacity:0},center)
  let old=-1
  jobs.push(t=>{const v=clamp((t-q.time)/(end-q.time));if(old!==v){old=v;seed.setAttribute('opacity',v*.86)}})
  stroke(center,ps,id,q.time,end,1.48,.42,'floret',last?guides:null)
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

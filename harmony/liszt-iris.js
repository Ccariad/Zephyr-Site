// The shared flower dispatcher uses the original Liszt entry point.
function drawLisztFlame(paper,guides,notes,plan,letters,paths,node){
 const svg=paper.ownerSVGElement
 svg.setAttribute('aria-label','Bearded Iris · Liszt')
 paper.dataset.flower='Bearded Iris'
 const {sin,cos,PI}=Math,colors=letters.map(jewel),N=letters.length
 const calls=plan.performance.filter(q=>!q.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const main=notes.filter(q=>q.time<plan.coda),tail=notes.slice(main.length)
 const jobs=[],clamp=x=>Math.max(0,Math.min(1,x))
 const xy=p=>p.map(x=>x.toFixed(2)).join(' '),line=p=>'M'+p.map(xy).join('L')
 function stroke(g,points,id,start,end,width,alpha,role,tip=false,tone=.62){
  const ink=shadeNote(colors[id],tone)
  const path=node('path',{d:line(points),stroke:ink,'stroke-width':width,opacity:alpha,
   'data-start':start,'data-end':end,'data-letter':id,'data-role':role},g)
  const length=path.getTotalLength(),pen=tip?ringTip(guides,ink,.48):null
  path.setAttribute('stroke-dasharray',length+' '+(length+3))
  let prev=-1
  jobs.push(t=>{
   const u=clamp((t-start)/(end-start))
   if(prev===u)return
   prev=u
   const f=u*(1+.55*u*(1-u))
   path.setAttribute('stroke-dashoffset',(1-f)*length)
   path.setAttribute('visibility',u?'visible':'hidden')
   if(pen)pen(u>0&&u<1?path.getPointAtLength(length*f):null,1)
  })
 }
 // Three standards and three falls. Each row sets the tip, bow, width and fold.
 const form=[[-191,-213,-70,86,1],[211,-192,77,91,-1],[27,-310,-33,93,1],
  [-272,121,-99,92,-1],[264,146,103,90,1],[-32,297,28,116,-1]]
 const petals=[]
 for(let i=0;i<6;i++){
  const first=Math.floor(i*N/6),stop=Math.max(first+1,Math.floor((i+1)*N/6))
  const owners=calls.slice(first,stop).map(q=>q.id)
  const id=owners[0],color=colors[id],pair=heard(letters[id])
  const delta=Math.log2(pair[1]/pair[0]),phase=pair[0]*.037+delta
  const [dx,dy,bow,w,sign]=form[i],r=Math.hypot(dx,dy)
  const ux=dx/r,uy=dy/r,g=node('g',{},paper)
  const group=main.filter(q=>q.time>=calls[first].downbeat-.00001&&q.time<(calls[stop]?.downbeat??plan.coda)-.00001)
  const events=group.length?group:main
  const onset=u=>events[Math.floor(u*(events.length-1))].time
  const duration=Math.max(.32,(calls[stop]?.downbeat??plan.coda)-onset(0))
  function surface(t,v){
   const s=sin(PI*t),edge=t**3
   const wave=sin(12*v+phase+3*t)+.48*sin(26*v-5*t+phase)+.24*sin(47*v+phase)
   const reach=t*(r+8*delta-7)+edge*(9*wave-67*v*v)+7*s*sin(5*t+phase)*v
   const width=w*(1+.12*delta)*(.87*t+.26*t*t+.42*s+.14*s*s)
   const cross=(.60*bow+delta*14)*s*(1-.26*t)+v*width*(1+.09*sin(17*t+v+phase)+.035*sin(36*t+phase))+
    8*s*sin(6*t+phase+2*v)+sign*edge*2*wave
   const x=392+ux*reach-uy*cross,y=395+uy*reach+ux*cross
   const scale=Math.min(1,329/Math.hypot(x-400,y-400))
   return [400+(x-400)*scale,400+(y-400)*scale]
  }
  const sample=(fn,n=70)=>Array.from({length:n+1},(_,k)=>fn(k/n))
  const along=v=>sample(t=>surface(t,v))
  petals.push({surface,g,id,along})
  const fill=node('g',{opacity:0},g)
  const outline=line(along(-1).concat(sample(u=>surface(1,2*u-1),110),along(1).reverse()))+'Z'
  node('path',{d:outline,fill:'#fafcff',opacity:.96},fill)
  node('path',{d:outline,fill:color,opacity:.12},fill)
  for(let k=0;k<36;k++){
   const v=k/18-1,f=.5+.5*cos(12*v+phase+3)
   node('path',{d:line(along(v).concat(along(v+1/18).reverse()))+'Z',fill:color,opacity:.04+.49*f*f},fill)
  }
  let old=-1
  jobs.push(t=>{const u=clamp((t-onset(.22))/(duration*.57));if(old!==u)fill.setAttribute('opacity',old=u*u*(3-2*u))})
  for(const side of [-1,1]){
   const start=onset(side<0?0:.065)
   stroke(g,along(side).concat(sample(u=>surface(1,side*(1-u)))),id,start,start+duration*.61,2.6,.98,'edge',N>=6||side<0,.49)
  }
  stroke(g,along(0),id,onset(.13),onset(.13)+duration*.6,2.15,.94,'spine',N>=4)
  for(let k=0;k<18;k++){
   const side=k%2?1:-1,v=side*(.11+.102*Math.floor(k/2))
   const owner=owners[Math.floor(k*owners.length/18)]
   const call=calls[first+Math.floor(k*owners.length/18)]
   const start=Math.max(onset(.18+.78*k/18),events.find(q=>q.time>=call.downbeat-.00001)?.time??onset(0))
   const vein=t=>surface(t,v*(.56+.44*t)+.036*sin(8*t+phase)*sin(PI*t))
   stroke(g,sample(vein),owner,start,Math.min(plan.end,start+.39*duration),k%4<2?1.5:.88,.82,'vein',N>=4&&(k===5||k===14))
   for(let j=0;j<3;j++){
    const t0=.42+j*.14+.05*sin(k)
    const branch=sample(u=>surface(t0+u*.21,v*(.56+.44*(t0+u*.21))+.036*sin(8*(t0+u*.21)+phase)*sin(PI*(t0+u*.21))+side*.13*u**1.4),18)
    stroke(g,branch,owner,start,Math.min(plan.end,start+.32*duration),1.05,.85,'branch')
   }
  }
  if(i>=3)for(let k=0;k<46;k++){
   const t=.08+.009*k,side=k%2?1:-1
   stroke(g,sample(u=>surface(t-.054*u,side*u*(.13+.19*sin(k*.068))),10),id,onset(.4+.58*k/46),Math.min(plan.end,onset(.4+.58*k/46)+.36*duration),2.6,.95,'beard',false,.46)
  }
 }
 // The closing notes return along the inside of the folds.
 tail.forEach((q,k)=>{
  const {g,id,along}=petals[k%6]
  stroke(g,along((k%2?1:-1)*(.94-.07*Math.floor(k/6))).reverse(),id,q.time,
   k===tail.length-1?plan.end:Math.min(plan.end,q.time+Math.max(.45,q.d)),1.65,.89,'return',k%4===0||k===tail.length-1,.78)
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

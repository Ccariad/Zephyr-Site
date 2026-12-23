// Joplin's hanging garden. The score drives the pens and the moving canopy.
function drawJoplinWisteria(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos,PI,log2}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
 const clamp=x=>Math.max(0,Math.min(1,x)),jobs=[],svg=paper.ownerSVGElement
 const calls=plan.performance.filter(q=>!q.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const body=notes.filter(q=>q.time<plan.coda),tail=notes.slice(body.length)
 const turn=pairs.reduce((v,[a,b],i)=>v+log2(a/b)*(i+1)+log2(a/243),0)
 const rate=plan.stretch||1,penSlots=[]
 const points=(fn,m=36)=>Array.from({length:m+1},(_,i)=>fn(i/m))
 const line=ps=>'M'+ps.map(p=>p.map(x=>x.toFixed(2)).join(' ')).join('L')
 const backdrop=node('g',{opacity:.35,'data-depth':'back'},paper)
 const layers=Array.from({length:5},()=>node('g',{},paper))
 const inside=([x,y])=>{
  const r=Math.hypot(x-400,y-400),s=r>273?(273+10*Math.tanh((r-273)/10))/r:1
  return [400+(x-400)*s,400+(y-400)*s]
 }
 const owner=q=>calls.findLast(c=>c.downbeat<=q.time+.00001)?.id??0
 const at=f=>body[Math.floor(clamp(f)*(body.length-1))]
 // Mirror each moving frame in the pen layer, keeping the tips over the ink.
 const frames=new Map(),motion=[],quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
 function frame(parent,attrs,transform){
  const g=node('g',attrs,parent),guide=node('g',{},frames.get(parent)||guides)
  frames.set(g,guide)
  if(!quiet)motion.push((t,w)=>{
   const m=transform(t,w)
   g.setAttribute('transform',m)
   if(guide.childElementCount)guide.setAttribute('transform',m)
  })
  return g
 }
 const pivot=(a,x,y)=>'rotate('+a+' '+x+' '+y+')'
 const wind=(t,j)=>.61*sin(t*(1.46+j*.17)+turn+j*2.37)+.39*sin(t*2.83+turn*.6-j*1.94)
 const branch=(j,t,w)=>'translate('+(9*w*wind(t,j))+' '+(4*w*wind(t+.62,j))+') '+pivot(2.1*w*wind(t+.31,j),400,273)
 function stroke(g,ps,id,q,d,width,tone,role,tip=false,fill=0){
  const a=q.time,b=Math.min(plan.end,a+d),color=colors[id],ink=tone===1?color:shadeNote(color,tone)
  const shape=line(ps.map(inside))
  const wash=fill?node('path',{d:shape+'Z',fill:color,opacity:0},g):null
  const p=node('path',{d:shape,stroke:ink,'stroke-width':width,'data-start':a,'data-end':b,'data-role':role,'data-letter':id},g)
  const len=p.getTotalLength()
  // Keep chords and short names from crowding the flowers with tips.
  const slot=tip&&penSlots.filter(([x,y])=>a<y&&b>x).length<5
  if(slot)penSlots.push([a,b])
  const pen=slot?ringTip(frames.get(g)||guides,shadeNote(color,.55),.48):null
  p.setAttribute('stroke-dasharray',len+' '+(len+3))
  let prev=-1
  jobs.push(t=>{
   const u=clamp((t-a)/(b-a))
   if(prev===u)return
   prev=u
   const f=u+.82*u*u*(1-u)
   p.setAttribute('stroke-dashoffset',len*(1-f))
   p.setAttribute('visibility',u?'visible':'hidden')
   if(wash)wash.setAttribute('opacity',fill*u*u)
   if(pen)pen(u>0&&u<1?p.getPointAtLength(len*f):null,1)
  })
 }
 const arch=(j,t)=>{
  const x=129+542*t
  const y=363+35*j-(208-31*j)*sin(t*PI)+37*sin(turn+j*2.3+t*PI*2)+19*cos(9*t+j+turn)
  return [x,y]
 }
 for(let j=0;j<3;j++){
  const q=body[Math.min(body.length-1,j)],id=owner(q)
  const vine=frame(layers[0],{"data-vine":j},(t,w)=>branch(j,t,w))
  const path=points(u=>arch(j,j===1?1-u:u),110)
  stroke(vine,path,id,q,1.37*rate,5-j,.52,'vine',true)
  stroke(vine,path.map(([x,y],k)=>[x,y+4*sin(k*.18+j)]),id,q,1.5*rate,1.6,1,'rib')
 }
 // Alternate leaflets on the top of the arch. Small curling tendrils mark the cadence.
 for(let i=0;i<22;i++){
  const j=i%3,t=.07+.86*((i*13)%22)/21,[x,y]=arch(j,t)
  const a=-PI/2+1.12*sin(i*2.39+turn),L=34+27*cos(i+turn)**2
  const q=at(.04+.87*((i*9)%22)/22),id=owner(q)
  const shoot=frame(layers[0],{'data-leaf':i},(time,w)=>branch(j,time,w)+' '+pivot(w*(13*sin(time*(2.1+.41*cos(i))+i*2.4+turn)+6*wind(time-.27,j)),x,y))
  const leaf=(u,v)=>[x+L*u*cos(a)-v*sin(a),y+L*u*sin(a)+v*cos(a)-9*sin(PI*u)]
  const side=s=>points(u=>leaf(u,s*L*.19*sin(PI*u)**.82))
  stroke(shoot,side(-1).concat(side(1).reverse()),id,q,.62*rate,1.4,.6,'leaf',false,.32)
  stroke(shoot,points(u=>leaf(u,0)),id,q,.46*rate,1.2,1,'rib')
 }
 // Light, distant sprays move more slowly than the foreground.
 for(let i=0;i<5;i++){
  const side=i%2?1:-1,x=400+side*(110+54*cos(i+turn)),y=247+25*sin(i+turn)
  const q=at(.018+i*.079),id=owner(q),phase=turn+2.39*i
  const bg=frame(backdrop,{'data-spray':i},(t,w)=>pivot(8*w*wind(.64*t+i,i),x,y))
  const stem=u=>[x+side*55*u+41*sin(PI*u)*cos(phase+u*3),y+(234+64*sin(phase))*u]
  stroke(bg,points(stem),id,q,1.75*rate,2,.7,'spray')
  for(let k=0;k<10;k++){
   const [a,b]=stem(.15+.082*k),d=k%2?-1:1,L=28+13*cos(k+phase)
   const blade=v=>points(u=>[a+d*L*u,b+u*(23+12*sin(k+phase))+v*8*sin(PI*u)],16)
   stroke(bg,blade(1).concat(blade(-1).reverse()),id,at(.035+i*.079+k*.033),.8*rate,1.1,.73,'distant',false,.25)
  }
 }
 const count=4+Math.min(4,Math.floor(Math.sqrt(letters.length)+.9*Math.abs(sin(turn))))
 const clusters=[]
 for(let i=0;i<count;i++){
  const t=.116+.768*(i+.29*sin(turn+4*i))/(count-1),j=(i+Math.floor(Math.abs(turn)))%3
  const [x,y]=arch(j,t),phase=turn+2.4*i
  const room=376+Math.sqrt(273**2-(x-400)**2)-y
  const h=room*(.48+.51*cos(phase)**2),sway=24+17*cos(phase),lean=54*sin(phase+.8)
  const spine=u=>[x+lean*u+sway*sin(PI*u)*cos(phase+3*u),y+h*u]
  const q=at(.018+.24*((i*3.618)%count)/count)
  const lag=.16+h/820
  const g=frame(layers[1+j],{'data-cluster':i},(time,w)=>{
   const t=time-lag,arc=4.9*wind(t,j)+4.6*sin(t*(1.76+.24*cos(phase))+phase)
   return branch(j,time,w)+' '+pivot(w*arc*Math.min(1,235/h),x,y)
  })
  stroke(g,points(spine),owner(q),q,Math.min(1.7,1+h/580)*rate,2.35,.55,'stem',true)
  clusters.push({spine,phase,h,g,j,start:q.time,total:Math.max(6,Math.round(h/17))})
 }
 // Spread successive offbeats over different racemes. The broad standard and
 // folded wings are separate strokes, tapering to closed buds at each tip.
 const flowers=clusters.flatMap((c,i)=>Array.from({length:c.total},(_,k)=>({c,i,k,order:(k+1.65*sin(c.phase+k*.84))/c.total}))).sort((a,b)=>a.order-b.order)
 flowers.forEach(({c,i,k},idx)=>{
  const {phase,spine,j}=c,u=(k+1+.34*sin(k*3+phase))/(c.total+1),s=sin(k*2.63+phase)>0?1:-1
  const [x,y]=spine(u),tilt=s*(.88-.55*u)+.43*sin(phase+k)
  const g=frame(c.g,{'data-bloom':idx},(time,w)=>pivot(w*(6*wind(time-u*.46,j)+5*sin(time*2.45+phase+k*1.3)),x,y))
  const size=(18+j*3.3+4.9*sin(phase+k*3))*(1-.54*u**2)
  const off=s*size*(.57+sin(PI*u)*.59),cx=x+off,cy=y+size*.61
  const P=(v,w)=>[cx+size*(v*cos(tilt)+w*sin(tilt)),cy+size*(w*cos(tilt)-v*sin(tilt))]
  const index=Math.min(body.length-1,Math.floor((.034+.961*idx/flowers.length)*body.length))
  const q=body.slice(index).find(n=>n.time>=c.start)??body.at(-1)
  const id=owner(q),r=body[Math.min(body.length-1,body.indexOf(q)+1)]
  const speed=rate*(.34+.23*Math.tanh(q.d)+.1*cos(k+phase))
  stroke(g,points(v=>[x+off*v,y+size*(.61*v-.33*sin(PI*v))],12),id,q,speed*.63,1.4,.5,'stem')
  const fan=points(v=>{
   const a=2*PI*v,m=1+.09*sin(5*a+phase)
   return P(.94*sin(a)*m,-.58*(1-cos(a))*m+.17*cos(2*a))
  },44)
  stroke(g,fan,id,q,speed,1.95,.48,'standard',idx%2===0,.34)
  for(const side of [-1,1]){
   const wing=points(v=>P(side*(.4*(1-cos(2*PI*v))+.16*sin(2*PI*v)),.5*sin(2*PI*v)+.27*(1-cos(2*PI*v))),28)
   stroke(g,wing,id,r,speed*.79,1.55,.61,'wing',side===s&&idx%3===1,.54)
   for(let m=1;m<=3;m++)stroke(g,points(v=>P(side*m*.21*v**1.4,-v*(1.03-.09*m)),14),id,r,speed*.69,.88,m===1?1:.63,m===1?'rib':'side-vein')
  }
  stroke(g,points(v=>P(.23*sin(2*PI*v),.46*(1-cos(2*PI*v))),24),id,r,speed*.7,1.4,.48,'keel',false,.77)
 })
 tail.forEach((q,k)=>{
  const t=.12+.76*((k*0.618+Math.abs(turn))%1),[x,y]=arch(k%3,t),s=k%2?1:-1
  const tendril=points(u=>{
   const a=PI*(1.1+2.25*u),r=(21+16*sin(k+turn)**2)*(1-.85*u)
   return [x+s*(r*cos(a)+.9510565163*(21+16*sin(k+turn)**2)),y-r*sin(a)-.309*(21+16*sin(k+turn)**2)]
  },55)
  const last=k===tail.length-1
  stroke(frame(layers[4],{},(time,w)=>branch(k%3,time,w)),tendril,owner(q),q,last?plan.end-q.time:rate*.79,1.6,.61,'tendril',last||k%4===0)
 })
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  if(!orbit){orbit=svg.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+Math.max(0,t)*5)+')')
  const elapsed=Math.max(0,(t-body[0].time)/rate)
  const envelope=sin(PI/2*clamp(elapsed/.83))*sin(PI/2*clamp((plan.end-t)/(1.8*rate)))
  for(const move of motion)move(elapsed,envelope)
  for(const job of jobs)job(t)
 }}
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance)
 paths.rosePen.paint(-1)
}

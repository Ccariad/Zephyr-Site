// Your City. Each district has a note-pair footprint and a score-derived elevation.
function cityArt(svg,plan,letters){
 const music=plan.artScore
 if(!music?.attacks.length||!letters.length)return
 const {abs,log2,min,max,floor,round}=Math
 const paper='#fafcff',ink='#202229',unit=x=>max(0,min(1,x))
 const tone=(c,p)=>'rgb('+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*p)).join(',')+')'
 // Project the ground plan and every facade in the same rotated coordinates.
 const {sin,cos,PI,tanh,hypot}=Math, tau=2*PI
 const {all,attacks}=music,n=letters.length
 const duration=max(.01,attacks.at(-1).time-attacks[0].time)
 const rate=attacks.length/duration
 const count=min(13,max(3,n)+round(unit((rate-2)/5)*min(n,4)))
 const pitch=.29+.53*unit(.38+all.register*.84+all.leap*.43-all.direction*.28)
 const up=Math.sqrt(1-pitch*pitch)
 const view=PI*(all.direction+.72*all.leap+.35*all.register)
 const project=([x,y,z])=>[x,y*pitch-z*up]
 const move=([x,y,z],r,a,h=0)=>[x+r*cos(a),y+r*sin(a),z+h]
 const mix=(a,b,t)=>a.map((v,j)=>v+(b[j]-v)*t)
 const districts=[]
 let bearing=view,previous=[0,0,0]
 for(let i=0;i<count;i++){
  const id=floor(i*n/count),local=letters.slice(id,max(id+1,floor((i+1)*n/count)))
  const q=count===n?music.parts[id]:music.band(i,count)
  const pairs=local.map(l=>heard(l))
  const avg=f=>pairs.reduce((s,[a,b])=>s+f(a,b),0)/pairs.length
  const interval=tanh(avg((a,b)=>log2(b/a))),root=avg((a,b)=>log2(Math.sqrt(a*b)/243))
  const span=unit(avg((a,b)=>abs(log2(b/a))))
  const gap=unit(rate*(q.points.at(-1).time-q.points[0].time)/q.points.length/2)
  const r=44+19*q.density+12*span
  const distance=88+85*gap+44*(1-all.density)
  const onset=unit((q.points[0].time-attacks[0].time)/duration)
  bearing+=1.45*all.direction+.92*q.direction+.85*interval+.9*(q.leap-.42)
  // Keep a turning street from folding back through an occupied block.
  let pos
  for(let j=0;j<31;j++){
   const angle=bearing+(j%2?1:-1)*Math.ceil(j/2)*.29
   pos=move(previous,distance*(1+floor(j/18)*.55),angle)
   if(districts.every(d=>hypot(pos[0]-d.pos[0],pos[1]-d.pos[1])>=.86*(r+d.r))){
    bearing=angle;break
   }
  }
  previous=pos
  const relief=9+135*unit(.46+all.direction*.45-all.leap*.46)*unit(.48+q.register+.31*root)
  const height=43+177*unit(.34+q.register*.75+q.level*.52+root*.24+.18*q.direction)
  const sides=4+round(10*(1-q.leap)**3+2*span)
  districts.push({pos:[pos[0],pos[1],relief],r,height,q,interval,span,sides,angle:bearing,local,c:jewel(local[0]),t:onset*.66})
 }
 // Keep the original bearing unless the city recedes into a narrow column.
 function framing(a){
  const x=districts.map(d=>d.pos[0]*cos(a)-d.pos[1]*sin(a))
  const y=districts.map(d=>d.pos[1]*cos(a)+d.pos[0]*sin(a))
  const high=min(...districts.map((d,i)=>y[i]*pitch-(d.height+d.pos[2])*up))
  return (max(...x)-min(...x)+125)/(max(...y)*pitch-high+140)
 }
 let rotation=0
 for(let i=1;i<=12&&framing(rotation)<1.49;i++){
  const a=i*PI/24,b=framing(a)>framing(-a)?a:-a
  if(framing(b)>framing(rotation))rotation=b
 }
 for(const z of districts){
  const [x,y,h]=z.pos
  z.pos=[x*cos(rotation)-y*sin(rotation),y*cos(rotation)+x*sin(rotation),h]
  z.angle+=rotation
 }
 const layers=[]
 let g,x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
 function group(t,d,depth){
  g={t,d,depth,paths:[]};layers.push(g)
 }
 function draw(points,w=1.35,stroke=ink,fill='none',opacity=1){
  const a=points.map(project)
  for(const [x,y] of a){x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
  g.paths.push({a,w,stroke,fill,opacity})
 }
 const ring=(p,r,a,k)=>Array.from({length:k},(_,i)=>move(p,r,a+i*tau/k))
 function wall(bottom,top,c,glass=0){
  for(let i=0;i<bottom.length;i++){
   const j=(i+1)%bottom.length,A=bottom[i],B=bottom[j],C=top[j],D=top[i]
   if(A[0]<=B[0])continue
   const shade=A[1]>B[1]
   draw([A,B,C,D],1.5,ink,shade?tone(c,.44):paper)
   if(!glass)continue
   const cols=max(1,round(hypot(A[0]-B[0],A[1]-B[1])/8))
   const pane=(u,v)=>mix(mix(A,B,u),mix(D,C,u),v)
   for(let l=0;l<cols;l++){
    const a=(l+.11)/cols,b=(l+.89)/cols
    draw([pane(a,.13),pane(b,.13),pane(b,glass),pane(a,glass)],.7,ink,shade&&l%2?paper:c)
   }
  }
  draw(top,1.6,ink,paper)
 }
 // Separate paint order from musical entry order, so a foreground district
 // can sound first without the buildings behind it painting over it.
 function building(z,p,r,h,k,a,c,t,main){
  const {q,interval,span}=z
  const steps=main?max(4,round(h/15)):max(2,round(h/17))
  const depth=p[1]+r*.3
  let last=ring(p,r,a,k)
  for(let j=1;j<=steps;j++){
   const u=j/steps,v=(j-1)/steps
   const tilt=q.direction*.24*u+.16*sin(PI*u)*interval
   const center=move(p,r*tilt,a,h*u)
   const terrace=floor(u*(2+round(span*3)))/(2+round(span*3))
   const width=r*(1-(.12+.46*span)*(q.leap*terrace+(1-q.leap)*u)+.14*sin(PI*u*2)*q.direction)
   const top=ring(center,width,a+interval*u*.67,k)
   const notes=q.points,at=notes[floor(v*notes.length)]
   const phase=(at.time-notes[0].time)/max(.001,notes.at(-1).time-notes[0].time)
   group(t+.155*(phase*.68+v*.32),.087,depth)
   wall(last,top,c,.42+.47*at.level)
   if(at.density>.55)draw(ring(center,width*1.08,a+interval*u*.67,k),1.45,ink,paper)
   last=top
  }
  const center=move(p,r*q.direction*.24,a,h)
  group(t+.16,.087,depth)
  const tip=move(center,r*interval*.42,a,r*(.09+q.leap**2*2.3))
  if(q.leap>.25)for(let i=0;i<k;i++){
   const b=last[(i+1)%k]
   if(last[i][0]>b[0])draw([last[i],b,tip],1.2,ink,i%2?c:paper)
  }
  if(q.leap<=.25)draw(ring(center,r*.38,a,k),1.5,ink,c)
  if(main&&q.level>.31)draw([tip,move(tip,0,0,30*q.level)],1.7)
 }
 for(const [i,z] of districts.entries()){
  const {pos:p,c,q,r,angle:a,t,sides:k,local}=z
  const ground=[p[0],p[1],0]
  group(t*.58,.17,-100000)
  for(let j=0;j<3;j++){
   const coast=ring(ground,r+6+j*6,a,k)
   draw([...coast,coast[0]],1.25,j===1?c:ink,'none',.52-j*.11)
  }
  for(let j=0;j<16;j++){
   const v=j/16,P=move(ground,r+11+v*43,PI/2)
   P[0]+=q.sample('direction',v)*r*.6
   draw([P,move(P,7+23*q.sample('density',v),0)],1.7,c,'none',.76-v*.64)
  }
  if(i){
   const prev=districts[i-1],A=prev.pos,B=p
   const left=move(A,prev.r*.56,a),right=move(B,r*.56,a+PI)
   group(t*.82,.15,min(A[1],B[1])-.5)
   draw([left,right],12,ink);draw([left,right],8,paper);draw([left,right],2.2,c)
   const arch=[]
   for(let j=0;j<=12;j++){
    const u=j/12,P=mix(left,right,u),peak=move(P,0,0,6+sin(PI*u)*38*q.density)
    arch.push(peak);draw([P,peak],1.1)
   }
   draw(arch,2.1)
  }
  group(t*.76,.15,p[1]-r*.75)
  const tiers=1+floor(p[2]/16)
  for(let j=0;j<tiers;j++){
   const plateau=u=>ring(mix(ground,p,u),r*(1-.09*u),a,k)
   wall(plateau(j/tiers),plateau((j+1)/tiers),c)
  }
  draw(ring(p,r*.83,a,k),1.5,c,paper)
  draw(ring(p,r*.41,a,k),1.1,ink,paper)
  building(z,p,r*(.31+.18*q.leap),z.height,k,a,c,t+.04,true)
  const wings=min(8,max(local.length,round(8*q.density**1.6)))
  for(let j=0;j<wings;j++){
   const u=j/wings,theta=a+tau*u*(.42+.58*q.density)+q.direction
   const P=move(p,r*(.62+.05*q.leap),theta)
   const h=13+z.height*(.1+.36*unit(q.sample('register',u)+.4))*q.density
   building(z,P,r*(.14+.055*q.sample('level',u)),h,4+round(q.sample('leap',u)*2),a+PI/4,jewel(local[j%local.length]),t+.078+u*.016,false)
  }
 }
 const scale=min(1130/(x1-x0),630/(y1-y0)),fmt=v=>round(v*100)/100
 const point=([x,y])=>fmt(600+scale*(x-(x0+x1)/2))+' '+fmt(345+scale*(y-(y0+y1)/2))
 let markup=''
 for(const layer of layers.sort((a,b)=>a.depth-b.depth)){
  markup+='<g data-t="'+layer.t+'" data-d="'+layer.d+'" opacity="1">'
  for(const {a,w,stroke,fill,opacity} of layer.paths){
   const d='M'+a.map(point).join('L')+(fill==='none'?'':'Z')
   markup+='<path d="'+d+'" pathLength="1" stroke="'+stroke+'" stroke-width="'+fmt(w*min(1.6,max(.85,scale)))+'" fill="'+fill+'" opacity="'+opacity+'"/>'
  }
  markup+='</g>'
 }
 svg.setAttribute('viewBox','0 0 1200 690')
 svg.setAttribute('aria-label','Your City, an architectural drawing of the notes in your name')
 svg.innerHTML='<g stroke-linejoin="round" stroke-linecap="round">'+markup+'</g>'
 const groups=Array.from(svg.querySelectorAll('[data-t]'),g=>({g,t:+g.dataset.t,d:+g.dataset.d,alpha:+g.getAttribute('opacity'),paths:Array.from(g.children)}))
 plan.paintArt=t=>{
  const u=t<0?0:t>=plan.end?1:music.progress?.(t)??unit(t/plan.end)
  for(const a of groups){
   const f=u===1||u>=a.t+a.d-1e-9?1:unit((u-a.t)/a.d)
   if(a.last===f)continue
   a.last=f;a.g.style.visibility=f?'visible':'hidden'
   if(!f)continue
   for(const [j,p] of a.paths.entries()){
    const v=unit((f-.62*j/a.paths.length)/.38)
    p.style.strokeDasharray=v===1?'none':'1'
    p.style.strokeDashoffset=1-v
    p.style.fillOpacity=unit((v-.7)/.3)
   }
  }
 }
}

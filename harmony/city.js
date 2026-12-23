// Your City. Each district has a note-pair footprint and a score-derived elevation.
function cityArt(svg,plan,letters){
 const music=plan.artScore
 if(!music?.attacks.length||!letters.length)return
 const {abs,log2,min,max,floor,round}=Math
 const paper='#fafcff',ink='#202229',unit=x=>max(0,min(1,x))
 const tone=(c,p)=>'rgb('+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*p)).join(',')+')'
 // The score supplies the cross sections. All names use the same projection.
 const {sin,cos,PI,tanh}=Math
 const fmt=v=>round(v*100)/100
 const point=([x,y])=>fmt(x)+' '+fmt(y)
 const path=points=>'M'+points.map(point).join('L')
 const n=letters.length,count=min(11,n),attacks=music.attacks
 const start=attacks[0].time,duration=max(.01,attacks.at(-1).time-start)
 const beat=duration/max(1,attacks.length-1)
 const zones=Array.from({length:count},(_,i)=>{
  const id=floor(i*n/count),local=letters.slice(id,floor((i+1)*n/count))
  const pairs=local.map(l=>heard(l))
  const mean=fn=>pairs.reduce((v,[a,b])=>v+fn(a,b),0)/pairs.length
  const delta=tanh(mean((a,b)=>log2(b/a)))
  const span=unit(mean((a,b)=>abs(log2(b/a))))
  const pitch=mean((a,b)=>log2(Math.sqrt(a*b)/243))
  const q=local.length===1?music.parts[id]:music.band(i,count)
  const notes=q.points,first=notes[0].time,last=notes.at(-1).time
  const space=unit((last-first)/(notes.length*beat*2))
  const weight=(.73+.49*span)*(.72+space)
  const rise=2**(.52*pitch+2.1*q.register+.85*q.level+.42*q.direction)
  const onset=unit((first-start)/duration)
  return {q,local,delta,span,weight,rise,space,onset,c:jewel(local[0])}
 })
 const peak=max(...zones.map(z=>z.rise)),total=zones.reduce((v,z)=>v+z.weight,0)
 const extent=min(1070,365*count)
 let edge=600-extent/2
 for(const z of zones){
  z.bay=extent*z.weight/total
  z.x=edge+z.bay/2
  z.h=90+365*(z.rise/peak)**.83
  z.w=z.bay*(.85-.29*z.space)
  edge+=z.bay
 }
 let markup=''
 function group(t,d,alpha=1){
  markup+='<g data-t="'+t+'" data-d="'+d+'" opacity="'+alpha+'">'
 }
 function done(){markup+='</g>'}
 function line(d,w=1.5,c=ink,f='none',opacity=1){
  markup+='<path d="'+d+'" pathLength="1" stroke="'+c+'" stroke-width="'+fmt(w)+'" fill="'+f+'" opacity="'+opacity+'"/>'
 }
 // A loft through each phrase. Small steps bow the ribs, larger jumps
 // fold them into facets. Repeated leaps bring the floors into terraces.
 function tower(z,x,base,w,h,q,t,run,secondary=false){
  const {delta,span,local}=z
  const bend=unit(1-2.35*q.leap),step=unit(3*(q.leap-.49))
  const turns=2+round(4*q.leap+2*span)
  const levels=max(4,round(h/(31-12*q.level)))
  const cols=max(3,min(14,round(w/(17-7*q.density-4*q.level))))
  const lean=.25*q.direction+.12*delta
  const twist=delta*(.36+q.leap)*PI
  const fold=unit(.48+delta*.47+q.direction*.29)
  const color=z.c,shadow=tone(color,.39)
  function section(u,v,side=0){
   const k=u*turns
   const s=u+step*((side<0?floor(k-1e-7):floor(k+1e-7))/turns-u)
   const arc=sin(PI*u)
   const radius=.49*(1-(.16+.48*span+.18*q.direction)*s)
     +.13*bend*arc+.11*arc*q.sample('register',s)
   const center=lean*s+arc*(.14*bend*sin(PI*u*2+twist)+.12*q.sample('direction',s))
   const face=v+.15*sin(twist*u)*sin(PI*v)
   const crown=.55*abs(v-fold)+.45*(1-sin(PI*v))
   const drop=(1-bend)*crown+bend*(1-sin(PI*v))
   const Y=base-h*u+h*u**3*(.12+.36*q.leap+.14*span)*drop
   return [x+w*(center+(2*face-1)*radius),Y]
  }
  const slices=Array.from({length:levels*2+1},(_,j)=>j/(2*levels))
  if(step)for(let j=1;j<turns;j++)slices.push(j/turns)
  slices.sort((a,b)=>a-b)
  function rib(v){
   const pts=[]
   for(const u of slices){
    if(step&&u>0&&u<1&&abs(u*turns-round(u*turns))<1e-6)pts.push(section(u,v,-1))
    pts.push(section(u,v))
   }
   return pts
  }
  const row=(u,l=0,r=1)=>Array.from({length:13},(_,j)=>section(u,l+(r-l)*j/12))
  const outline=path([...rib(0),...row(1),...rib(1).reverse()])+'Z'
  group(t,run*.59)
  line(outline,1.7+q.level*2,ink,paper)
  line(path([...rib(.69),...row(1,.69,1),...rib(1).reverse()])+'Z',.9,ink,shadow)
  done()
  for(let j=0;j<levels;j++){
   const u=j/levels,v=(j+1)/levels,p=q.points[floor(u*q.points.length)]
   const phase=(p.time-q.points[0].time)/max(.001,q.points.at(-1).time-q.points[0].time)
   group(t+run*(.18+.56*(.42*u+.58*phase)),run*.25)
   const hue=jewel(local[j%local.length])
   const depth=.28+.59*p.level
   for(let k=0;k<cols;k++){
    const l=(k+.11)/cols,r=(k+.89)/cols,a=u+.09/levels,b=u+depth/levels
    const sample=q.sample('register',(j+k/cols)/levels)
    const light=sample+.45*p.density+.35*cos(PI*(k/cols-p.direction))
    const fill=light>.37?hue:light<-.16?shadow:paper
    line(path([section(a,l),section(a,r),section(b,r),section(b,l)])+'Z',.65,ink,fill,.94)
   }
   const ledge=step&&floor(u*turns)!==floor(v*turns)
   line(path(row(v)),ledge?3.5:1+p.level*1.5,ink)
   if(ledge||p.density>.55)line(path(row(v-.08/levels)),1.6,hue)
   done()
  }
  group(t+run*.51,run*.49)
  for(let k=0;k<=cols;k++)line(path(rib(k/cols)),k===0||k===cols?2.1:.85+q.level,ink)
  line(path(rib(.69)),2.2,color)
  line(path(row(1)),2.3)
  if(!secondary){
   const apex=section(1,fold)
   line('M'+point(apex)+'v-'+fmt(7+30*q.leap),1.8)
   line('M'+point(apex)+'v-'+fmt(6+27*q.leap),.85,color)
  }
  done()
 }
 // Lower voices make a second depth plane, with gaps between phrases.
 for(const z of zones){
  const {x,bay,q,c}=z
  group(z.onset*.45,.16,.47)
  let ridge=[]
  for(let j=0;j<q.points.length;j++){
   const p=q.points[j],X=x+bay*(j/q.points.length-.5)
   const Y=453-125*p.density-68*p.register
   ridge.push([X,Y],[X+bay/q.points.length,Y])
   line(path([[X,505],[X,Y]]),.85,tone(c,.44))
  }
  line(path(ridge),1.2)
  done()
 }
 for(const z of zones){
  const {x,w,h,q,bay,onset}=z
  const t=.58*onset
  tower(z,x,509,w,h,q,t,.34)
  if(q.density>.62||count<3){
   const side=q.direction>0?-1:1
   tower(z,x+side*bay*.326,516,bay*.29,h*(.35+.42*q.density),q,t+.1,.25,true)
  }
 }
 for(let i=1;i<count;i++){
  const a=zones[i-1],b=zones[i]
  const harmony=(a.q.density+b.q.density)/2
  if(harmony<.54)continue
  const x=a.x,y=b.x,H=min(a.h,b.h)
  const level=505-H*(.24+.35*harmony),lift=H*.21*harmony
  group(.39+.32*b.onset,.15)
  const arc=d=>'M'+point([x,level+d])+'Q'+point([(x+y)/2,level+d-lift])+' '+point([y,level+d])
  line(arc(0),10,ink);line(arc(0),6,paper);line(arc(1),2,b.c)
  if(harmony>.72){
   line(arc(0).replace('Q'+point([(x+y)/2,level-lift]),'Q'+point([(x+y)/2,level-3*lift])),2)
   for(let k=1;k<10;k++){
    const u=k/10,l=2*u*(1-u)*lift
    line('M'+point([x+(y-x)*u,level-l])+'v-'+fmt(2*l),1.1)
   }
  }
  done()
 }
 for(const z of zones){
  const {x,q,bay,c}=z
  group(.54+.24*z.onset,.14)
  const l=x-bay*.49,r=x+bay*.49,y=513-36*q.level
  line(path([[l,527],[l,y],[x,y-22*q.direction],[r,y],[r,527]])+'Z',2,ink,paper)
  const panes=max(3,round(bay/12))
  for(let j=0;j<panes;j++){
   const X=l+(j+.5)*(r-l)/panes
   line('M'+point([X,523])+'v-'+fmt(7+14*q.sample('level',j/panes)),bay/ panes*.64,j%2?c:tone(c,.46))
  }
  done()
  group(.735+.15*z.onset,.115)
  for(let j=0;j<56;j++){
   const u=j/56,p=q.points[j%q.points.length]
   const X=x+bay*(.28*p.direction+.1*sin(j*(1+z.span)))*(1-.45*u)
   const Y=541+u*(45+z.h*.19),w=bay*(.04+.29*p.density)*(1-.58*u)
   line('M'+point([X-w/2,Y])+'h'+fmt(w),1+3*p.level,j%3?c:tone(c,.38),'none',.94-.76*u)
  }
  done()
 }
 group(.72,.19)
 line('M35 527H1165M1134 532H66',2.2)
 done()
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

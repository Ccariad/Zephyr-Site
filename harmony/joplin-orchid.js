// Scott Joplin — Dancing Lady Orchid. All ink and washes use the entry palette.
function drawJoplinOrchid(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos,PI,log2}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
 const calls=plan.performance.filter(q=>!q.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const body=notes.filter(q=>q.time<plan.coda),tail=notes.slice(body.length),rate=plan.stretch||1
 const n=letters.length,turn=pairs.reduce((v,[a,b],i)=>v+log2(a/b)*(i+1)+log2(a/243),0)
 const jobs=[],svg=paper.ownerSVGElement,defs=node('defs',{},paper),spray=node('g',{},paper)
 const clamp=x=>Math.max(0,Math.min(1,x)),pts=(fn,m=42)=>Array.from({length:m+1},(_,i)=>fn(i/m))
 const xy=p=>p.map(x=>x.toFixed(2)).join(' '),line=ps=>'M'+ps.map(xy).join('L')
 function inside([x,y]){
  const r=Math.hypot(x-400,y-400),s=r>305?(305+17*Math.tanh((r-305)/17))/r:1
  return [400+(x-400)*s,400+(y-400)*s]
 }
 function cubic(a,b,c,d,t){
  const u=1-t
  return a.map((v,i)=>u**3*v+3*u*u*t*b[i]+3*u*t*t*c[i]+t**3*d[i])
 }
 const green=colors.reduce((best,c,i)=>parseInt(c.slice(3,5),16)-parseInt(c.slice(5),16)>parseInt(colors[best].slice(3,5),16)-parseInt(colors[best].slice(5),16)?i:best,0)
 const gradients=colors.map((c,i)=>{
  const id='orchid-shade-'+i,g=node('radialGradient',{id,cx:'47%',cy:'19%',r:'83%'},defs)
  for(const [offset,tone,opacity] of [[0,.48,.79],[.23,.8,.64],[.46,1,.34],[.73,1,.09],[.92,1,.39],[1,.76,.49]])
   node('stop',{offset,'stop-color':shadeNote(c,tone),'stop-opacity':opacity},g)
  return 'url(#'+id+')'
 })
 const slots=[]
 function trace(g,row,id,q,d,width,tone,role,tip=false,wash=0,alpha=1){
  const a=q.time,b=Math.min(plan.end,a+d),color=colors[id],ink=tone===1?color:shadeNote(color,tone)
  const shape=line(row.map(inside))
  const veil=wash<0?node('path',{d:shape+'Z',fill:'#fafcff',opacity:0},g):null
  const fill=wash?node('path',{d:shape+'Z',fill:wash<0?gradients[id]:color,opacity:0},g):null
  const p=node('path',{d:shape,stroke:ink,'stroke-width':width,opacity:alpha,'data-letter':id,'data-role':role,'data-start':a,'data-end':b},g)
  const len=p.getTotalLength(),show=tip&&slots.filter(([s,t])=>a<t&&b>s).length<5
  if(show)slots.push([a,b])
  const pen=show?ringTip(guides,shadeNote(color,.55),.48):null
  p.setAttribute('stroke-dasharray',len+' '+(len+3))
  let prev=-1
  jobs.push(t=>{
   const u=clamp((t-a)/(b-a))
   if(prev===u)return
   prev=u
   const f=u+.84*u*u*(1-u)
   p.setAttribute('stroke-dashoffset',(1-f)*len)
   p.setAttribute('visibility',u?'visible':'hidden')
   if(veil)veil.setAttribute("opacity",.8*u*u)
   if(fill)fill.setAttribute('opacity',Math.abs(wash)*u*u*(3-2*u))
   if(pen)pen(u>0&&u<1?p.getPointAtLength(f*len):null,1)
  })
 }
 const beat=f=>body[Math.floor(clamp(f)*(body.length-1))]
 const root=[262,681],stem=t=>cubic(root,[211,465],[336+20*sin(turn),269],[528,167],t)
 trace(spray,pts(stem,88),green,body[0],1.9*rate,6,.43,'stem',true)
 trace(spray,pts(t=>{let [x,y]=stem(t);return [x+1,y+1]}),green,body[0],1.9*rate,2,1,'rib')
 for(const [k,[b,c,d,w]] of [[[250,591],[230,306],[113,357],15],[[315,575],[538,495],[581,614],21],[[351,600],[465,595],[455,683],12],[[151,579],[124,505],[151,475],8]].entries()){
  const side=v=>pts(t=>{const [x,y]=cubic(root,b,c,d,t),h=w*v*sin(PI*t)**1.2;return k===0||k===3?[x+h,y]:[x,y+h]})
  trace(spray,side(-1).concat(side(1).reverse()),green,beat(.04+k*.18),1.25*rate,1.6,.43,'leaf',true,-.74)
  for(let j=-3;j<=3;j++)trace(spray,side(j/4),green,beat(.05+k*.18+.01*(j+3)),rate,.9,j===0?1:.64,j===0?'rib':'hatching',false,0,.72)
 }
 // The six-flower study sets the diagonal and the large foreground bloom.
 const places=[[179,524,.48,-.2],[265,422,.76,.13],[256,277,.72,-.28],[446,197,.7,.18],[443,374,1.15,.08],[610,243,.65,.24]]
 const subsets=[[],[4],[1,4],[2,4,5],[1,2,4,5],[1,2,3,4,5],[0,1,2,3,4,5]]
 const sites=calls.map((cue,i)=>{
  const id=cue.id,[a,b]=pairs[id],p=turn+i*2.4+log2(a/243),delta=log2(b/a)
  let x,y,r,angle
  if(n<=6){
   ;[x,y,r,angle]=places[subsets[n][i]]
   if(n===1){x=396;y=345;r=1.94}
   x+=10*sin(p);y+=10*cos(p);r*=1+.09*Math.tanh(delta);angle+=.16*sin(p)
  }else{
   const cols=Math.ceil(Math.sqrt(n*1.2)),rows=Math.ceil(n/cols),row=Math.floor(i/cols),v=(row+.5)/rows
   const cells=Math.min(cols,n-row*cols),u=((i%cols)+.5)/cells
   y=599-v*461+17*sin(p);x=400+(2*u-1)*Math.sqrt(278**2-(y-385)**2)+12*cos(p)
   r=Math.min(2.53/cols,2.33/rows)*(.87+.16*sin(p));angle=.46*cos(p)
  }
  return {id,i,x,y,r,angle,p,delta,cue}
 })
 for(const {id,i,x,y,r,angle,p,delta,cue} of sites.slice().sort((a,b)=>a.r-b.r)){
  const start=cue.downbeat,stop=calls.find(q=>q.downbeat>start)?.downbeat??plan.coda
  const row=body.filter(q=>q.time>=start-.00001&&q.time<stop-.00001)
  const run=row.length?row:body,at=f=>run[Math.floor(f*(run.length-1))]
  const duration=Math.min(1.12*rate,(stop-start)*.45)
  const g=node('g',{'data-orchid':id,'data-color':colors[id]},paper)
  const P=(u,v)=>[x+r*(u*cos(angle)-v*sin(angle)),y+r*(u*sin(angle)+v*cos(angle))]
  const from=stem(clamp((661-y)/580)*.91),branch=t=>cubic(from,[from[0]+13*cos(p),from[1]-57],[x-38,y+9],[x,y],t)
  trace(spray,pts(branch),green,at(0),duration*.8,3.2,.47,'branch',true)
  trace(spray,pts(t=>{const [a,b]=branch(t);return [a+1,b+1]}),green,at(.05),duration*.85,1.1,1,'rib')
  function petal(fn,w,time,role){
   const surface=(t,v)=>{
    const [u,h]=fn(t),a=fn(Math.max(0,t-.001)),b=fn(Math.min(1,t+.001))
    const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1
    const d=w*v*sin(PI*t)**.72*(1+.19*sin(13*t+p))
    return P(u-d*dy/l,h+d*dx/l)
   }
   const edge=v=>pts(t=>surface(t,v))
   trace(g,edge(-1).concat(edge(1).reverse()),id,at(time),duration,1.75,.48,role,true,-.93)
   for(let k=-3;k<=3;k++)trace(g,edge(k*.24),id,at(time+.013*(k+3)),duration,.84,k===0?1:.68,k===0?'rib':'hatching',false,0,.7)
  }
  for(const side of [-1,1]){
   petal(t=>cubic([0,0],[side*19,-9],[side*22,-43],[side*(47+7*sin(p)),-52],t),6,.07+(side+1)*.04,'sepal')
   petal(t=>t<.69?cubic([0,0],[side*37,9],[side*48,-34],[side*91,-9],t/.69):
    cubic([side*91,-9],[side*110,5],[side*105,29],[side*81,18],(t-.69)/.31),13,.16+(side+1)*.07,'wing')
  }
  petal(t=>[8*sin(PI*t+p)*t,-68*t],12,.23,'standard')
  // Draw the pleated lip as a fan of curved veins. Leave the paper visible
  // along the fold crests and concentrate pigment inside the valleys.
  function skirt(t,v){
   const a=v*(1.22+.07*sin(p)),fold=sin(16*v+p)+.39*sin(37*v-p)
   const length=127-24*v*v-15*Math.exp(-v*v*69)+7*fold
   const spread=t**1.36*(1+.14*sin(PI*t*2))
   return P(9*v+length*sin(a)*spread*.9+6*t*sin(p+3*t),
    12+length*t*(.25+.75*cos(a))+4*sin(PI*t)*fold+delta*4*t*v)
  }
  const side=v=>pts(t=>skirt(t,v)),hem=(a,b)=>pts(t=>skirt(1,a+(b-a)*t),62)
  const shape=(a,b)=>side(a).concat(hem(a,b),side(b).reverse())
  const paperLight=node('path',{d:line(shape(-1,1).map(inside))+'Z',fill:'#fafcff',opacity:0},g)
  const wash=node('path',{d:line(shape(-1,1).map(inside))+'Z',fill:gradients[id],opacity:0},g)
  let previous=-1
  jobs.push(t=>{const u=clamp((t-at(.38).time)/(duration*1.24));if(previous!==u){previous=u;paperLight.setAttribute('opacity',.89*u*u*(3-2*u));wash.setAttribute('opacity',.88*u*u*(3-2*u))}})
  for(const v of [-1,1])trace(g,side(v).concat(hem(v,0)),id,at(v<0?.31:.4),duration*1.35,2.12,.48,'hem',true)
  const m=n>13?24:48
  for(let k=0;k<m;k++){
   const v=2*k/m-1,f=.4+.52*(k%2?k/m:1-k/m)
   const value=(1+sin(v*16+p))*.5
   const shade=node('path',{d:line(shape(v,v+2/m).map(inside))+'Z',fill:shadeNote(colors[id],.78),opacity:0},g)
   const q=at(f)
   let last=-1
   jobs.push(t=>{const u=clamp((t-q.time)/duration);if(last!==u){last=u;shade.setAttribute('opacity',u*u*(.025+.35*value**2))}})
   trace(g,side(v),id,q,duration*.8,k%5===0?1.14:.72,k%3===0?1:.68,k%3===0?'rib':'hatching',k%13===0,0,.42+.43*value)
   if(k%3===0)trace(g,pts(t=>skirt(.47+.49*t,v+.036*t*t),18),id,q,duration*.78,.76,.56,'vein',false,0,.72)
  }
  for(let k=0;k<20;k++){
   const a=k*2.39996,z=Math.sqrt(k/20)
   trace(g,pts(t=>P(16*z*cos(a)+1.85*cos(2*PI*t),7+22*z*sin(a)+3.1*sin(2*PI*t)),14),id,at(.57+.4*k/20),duration*.35,1,.42,'spot',false,.65)
  }
  trace(g,pts(t=>P(6*cos(2*PI*t),-3+9*sin(2*PI*t)),24),id,at(.82),duration*.56,2.4,.43,'column',true,-.73)
 }
 const buds=Math.min(7,tail.length)
 for(let i=0;i<buds;i++){
  const id=calls[i%n].id,q=tail[Math.floor(i*tail.length/buds)],a=stem(.11+.89*(i+1)/buds)
  const dx=(i===buds-1?-1:i%2?-1:1)*(38+17*sin(turn+i)),dy=i===buds-1?-35:-61-20*cos(i+turn)
  const stalk=t=>cubic(a,[a[0]+dx*.7,a[1]-9],[a[0]+dx*.44,a[1]+dy*.8],[a[0]+dx,a[1]+dy],t)
  trace(spray,pts(stalk),green,q,.58*rate,2,.6,'bud-stem',true)
  const bud=v=>pts(t=>[a[0]+dx*(1+.35*t)+v*8*sin(PI*t),a[1]+dy-25*t+v*5*Math.sign(dx)*sin(PI*t)],24)
  const note=tail[Math.floor((i+1)*tail.length/buds)-1]
  trace(spray,bud(-1).concat(bud(1).reverse()),id,note,i===buds-1?plan.end-note.time:.76*rate,1.65,.49,'bud',true,-.85)
  trace(spray,bud(0),green,note,.81*rate,1.2,.69,'bud-fold')
 }
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  if(!orbit){orbit=svg.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+Math.max(0,t)*5)+')')
  for(const job of jobs)job(t)
 }}
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance)
 paths.rosePen.paint(-1)
}

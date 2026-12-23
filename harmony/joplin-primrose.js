// Evening primrose for Joplin. Four folded petals with branching veins,
// eight pollen-bearing filaments and a four-armed stigma.
function drawJoplinPrimrose(paper,guides,notes,plan,letters,paths,node){
 const {PI,sin,cos,log2}=Math,rate=plan.stretch||1
 const colors=letters.map(jewel),pairs=letters.map(heard),n=letters.length
 const calls=plan.performance.filter(q=>!q.answer).sort((a,b)=>a.downbeat-b.downbeat)
 const body=notes.filter(q=>q.time<plan.coda),tail=notes.slice(body.length)
 const seed=pairs.reduce((a,[f,h],k)=>a+(k+1)*log2(h/f)+log2(f/243),0)
 const cx=400+16*sin(seed),cy=410+10*cos(seed),angle=-1.24+.38*sin(seed*.8)
 const clamp=x=>Math.max(0,Math.min(1,x)),jobs=[],svg=paper.ownerSVGElement
 const points=(fn,m=44)=>Array.from({length:m+1},(_,i)=>fn(i/m))
 const xy=p=>p.map(x=>x.toFixed(2)).join(' '),line=ps=>'M'+ps.map(xy).join('L')
 const slots=[],ink='#232025'
 function stroke(g,ps,id,q,d,w,color,role,tip=false,alpha=1){
  const a=q.time,b=Math.min(plan.end,a+d)
  const p=node('path',{d:line(ps),stroke:color,'stroke-width':w,opacity:alpha,
   'data-letter':id,'data-role':role,'data-start':a,'data-end':b},g)
  const len=p.getTotalLength(),show=tip&&slots.filter(([s,t])=>s<b&&a<t).length<5
  if(show)slots.push([a,b])
  const pen=show?ringTip(guides,shadeNote(colors[id],.59),.48):null
  p.setAttribute('stroke-dasharray',len+' '+(len+3))
  let prev=-1
  jobs.push(t=>{
   const u=clamp((t-a)/(b-a))
   if(prev===u)return
   prev=u
   const f=u+.86*u*u*(1-u)
   p.setAttribute('stroke-dashoffset',len*(1-f))
   p.setAttribute('visibility',u?'visible':'hidden')
   if(pen)pen(u>0&&u<1?p.getPointAtLength(len*f):null,1)
  })
 }
 function wash(g,ps,color,opacity,q,d){
  const fill=node('path',{d:line(ps)+'Z',fill:color,opacity:0},g)
  let last=-1
  jobs.push(t=>{
   const u=clamp((t-q.time)/d)
   if(last!==u){last=u;fill.setAttribute('opacity',opacity*u*u*(3-2*u))}
  })
 }
 const defs=node('defs',{},paper)
 const owner=q=>calls.findLast(c=>c.downbeat<=q.time+.00001)?.id??0
 const layers=[0,2,1,3].map(i=>node('g',{'data-petal':i},paper))
 // Trace opposite sides first. The offbeats carry ink back into earlier petals.
 for(const [j,i] of [0,2,1,3].entries()){
  const g=layers[j],row=body.slice(Math.floor(j*body.length/4),Math.floor((j+1)*body.length/4))
  const at=u=>row[Math.floor((row.length-1)*u)]
  const id=owner(at(0)),[lo,hi]=pairs[id],delta=Math.tanh(log2(hi/lo))
  const phase=seed+2.39*i+.021*lo,theta=angle+i*PI/2+.062*cos(phase)
  const reach=284+14*sin(phase)+8*delta,spread=.96+.055*cos(phase)
  function surface(t,v){
   const fold=sin(13*v+phase)+.32*sin(29*v+phase*2)
   const notch=(30+7*sin(phase))*Math.exp(-57*(v-.042*delta)**2)
   const rim=reach-notch-91*v**6-25*v*v+7*fold+2.2*sin(56*v+i)
   const r=10+(rim-10)*t+sin(PI*t)*(6*fold+9*v)
   const a=theta+spread*v*(1+.14*sin(PI*t))+.17*sin(PI*t+.3*delta)+.028*fold*sin(PI*t)
   const x=cx+r*cos(a),y=cy+.91*r*sin(a)+.075*r*cos(a)
   const scale=Math.min(1,321/Math.hypot(x-400,y-400))
   return [400+(x-400)*scale,400+(y-400)*scale]
  }
  const along=v=>points(t=>surface(t,v))
  const arc=(l,r,m=96)=>points(t=>surface(1,l+(r-l)*t),m)
  const fan=(l,r,m)=>along(l).concat(arc(l,r,m),along(r).reverse())
  const shape=fan(-1,1,186),d=Math.min(1.37*rate,.81*(at(1).time-at(0).time)+.12)
  const gradient=node('radialGradient',{id:'prim-'+i,gradientUnits:'userSpaceOnUse',cx,cy,r:reach},defs)
  for(const [offset,tone,opacity] of [[0,.4,.81],[.16,.63,.72],[.32,1,.54],[.57,1,.23],[.78,1,.09],[.96,1,.39],[1,.69,.54]])
   node('stop',{offset,'stop-color':shadeNote(colors[id],tone),'stop-opacity':opacity},gradient)
  wash(g,shape,'#fafcff',.79,at(.09),d)
  wash(g,shape,'url(#prim-'+i+')',.92,at(.1),d)
  const bands=68
  for(let k=0;k<bands;k++){
   const v=k*2/bands-1,value=.5+.5*sin(13*v+phase+.26)
   wash(g,fan(v,v+2/bands,5),colors[id],.026+.34*value**3,at(.11+.31*Math.abs(v)),d*.7)
  }
  for(const sign of [-1,1]){
   const q=at(sign<0?0:.075)
   stroke(g,along(sign).concat(arc(sign,0)),id,q,d,2.22,ink,'edge',true,.92)
   stroke(g,along(.974*sign).concat(arc(sign,0).map(([x,y])=>[cx+.988*(x-cx),cy+.988*(y-cy)])),id,q,d*1.07,1.3,colors[id],'rim')
  }
  // Bifurcating veins follow the curved surface all the way to the scalloped lip.
  for(let k=0;k<23;k++){
   const v=(k%2?1:-1)*Math.ceil(k/2)/12
   const q=at(.09+.86*k/23),who=owner(q),dark=shadeNote(colors[who],.55)
   const curve=t=>v*(.61+.39*t)+.041*sin(7*t+phase+v)*sin(PI*t)
   const vein=t=>surface(t,curve(t))
   const path=points(vein)
   stroke(g,k%4===3?path.reverse():path,who,q,d*.72,k%3===0?1.79:1.06,colors[who],'rib',k%2===0,.94)
   stroke(g,points(t=>surface(t,curve(t)+.008)),who,q,d*.72,.7,ink,'engraving',false,.57)
   for(let z=0;z<5;z++){
    const base=.25+z*.112+.034*sin(k+z),side=(z+k)%2?1:-1
    const twig=u=>{const t=base+.193*u;return surface(t,curve(t)+side*.057*u**1.45)}
    const accent=at(Math.min(1,.1+.85*k/23+.012*z))
    stroke(g,points(twig,15),who,accent,d*.54,.91,dark,'branch',false,.76)
    if(z%2===0)stroke(g,points(u=>{
     const f=.44+.56*u,t=base+.193*f
     return surface(t,curve(t)+side*(.057*f**1.45-.031*u))
    },10),who,accent,d*.5,.68,dark,'twig',false,.64)
   }
  }
 }
 const center=node('g',{},paper)
 const polar=(a,r)=>[cx+r*cos(a),cy+r*sin(a)*.89]
 for(let k=0;k<56;k++){
  const a=angle+k*2.399963,r=12+31*Math.sqrt(k/56)
  const q=body[Math.floor(body.length*(.025+.96*k/56))],id=owner(q)
  stroke(center,points(t=>polar(a+.25*t,8+t*r),12),id,q,.35*rate,1.32,ink,'throat',false,.75)
 }
 const close=tail.length?tail:body.slice(-12)
 for(let i=0;i<8;i++){
  const a=angle+i*PI/4+.14*sin(seed+i),r=74+23*cos(2.36*i+seed)
  const q=close[Math.floor(i*close.length/10)],id=calls[i%n].id
  const filament=points(t=>polar(a+.3*sin(PI*t),r*t))
  stroke(center,filament,id,q,.77*rate,5,ink,'filament',true)
  stroke(center,filament,id,q,.77*rate,2.8,colors[id],'thread')
  const [x,y]=filament.at(-1)
  const cap=points(t=>[x+11*sin(t*2*PI)*sin(a)+4*cos(t*2*PI)*cos(a),y-11*sin(t*2*PI)*cos(a)+4*cos(t*2*PI)*sin(a)],26)
  wash(center,cap,colors[id],.94,q,.86*rate)
  stroke(center,cap,id,q,.84*rate,1.65,ink,'anther')
 }
 for(let i=0;i<4;i++){
  const q=close[Math.floor((close.length-1)*(.74+.26*i/3))],id=calls[i%n].id
  const a=angle+PI/4+i*PI/2,d=i===3?plan.end-q.time:.86*rate
  const arm=points(t=>polar(a+.35*sin(t*PI),t*36))
  stroke(center,arm,id,q,d,9,ink,'stigma',true)
  stroke(center,arm,id,q,d,5.5,colors[id],'style')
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

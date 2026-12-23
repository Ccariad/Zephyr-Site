// Chopin • Spider chrysanthemum. The quills, rolled edges and branching
// veins come from the archived Joplin study. The piano controls their growth.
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
 // Use one set of gradients per pigment. Keep the light on the moving
 // pen, so the finished drawing retains all of its fine linework.
 const defs=node('defs',{},paper),paints=new Map()
 for(const [i,color] of colors.entries()){
  if(paints.has(color))continue
  const ink=inkFor(letters[i]),key='chopin-pen-'+i
  const radial=(name,attrs,stops)=>{
   const id=key+name,gradient=node('radialGradient',{id,...attrs},defs)
   for(const [offset,tone,alpha] of stops)
    node('stop',{offset,'stop-color':tone,'stop-opacity':alpha},gradient)
   return 'url(#'+id+')'
  }
  const glow=radial('-light',{},[[0,'#ffffff',.94],[.27,'#ffffff',.86],[.42,color,.42],[.69,color,.15],[1,color,0]])
  const bead=radial('-bead',{cx:'.35',cy:'.3',r:'.74'},
   [[0,'#ffffff',1],[.24,color,1],[.68,color,1],[1,ink,1]])
  const fold=radial('-fold',{cx:'.48',cy:'.52',r:'.62'},
   [[0,ink,.32],[.5,ink,.94],[1,ink,.15]])
  paints.set(color,{glow,bead,fold})
 }
 function luminousTip(guide,color,ink,layer,level){
  const {glow,bead}=paints.get(color)
  const r=[5.25,4.9,4.55,3.7][layer]*(.95+.14*clamp(level))
  const dot=node('g',{'data-pen':'chopin','pointer-events':'none',visibility:'hidden'},guide)
  node('circle',{r:r*3.4,fill:glow},dot)
  node('circle',{r:r+1.2,fill:'#fff',opacity:.94},dot)
  node('circle',{r,fill:bead,stroke:ink,'stroke-width':1.05},dot)
  node('circle',{cx:-.27*r,cy:-.32*r,r:r*.23,fill:'#fff'},dot)
  return (p,u)=>{
   if(!p){
    dot.setAttribute('visibility','hidden')
    dot.removeAttribute('transform')
    return
   }
   const ease=clamp(Math.min(u/.07,(1-u)/.13))
   const scale=.56+.44*ease*(2-ease)
   dot.setAttribute('transform','translate('+xy([p.x,p.y])+') scale('+scale.toFixed(3)+')')
   dot.setAttribute('visibility','visible')
  }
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
 function petal(id,attack,reply,layer,angle,reach,bend,hook,width,end){
  const color=colors[id],ink=inkFor(letters[id]),g=node('g',{'data-letter':id,'data-layer':layer,'data-hand':attack.left?'left':'right'},layers[layer])
  const edges=[[],[]],rib=[],steps=86
  let x=origin[0]+6*cos(angle),y=origin[1]+6*sin(angle),extent=1
  for(let k=0;k<=steps;k++){
   const u=k/steps,z=clamp((u-.68)/.32)
   const a=angle+bend*(u+.21*sin(2*PI*u))+hook*z*z*(2-z)
   if(k){x+=reach*cos(a)/steps;y+=reach*sin(a)/steps}
   // Open the shoulders without thickening the curled ends or the veins.
   const breadth=1+[.19,.17,.15,.11][layer]*sin(PI*u)**.75
   const w=width*breadth*(layer===0?1.52:1.21)*(.11+.89*sin(PI*u)**.67)*(.78+.22*cos(8*u+bend))*(1-.65*z)
   const point=v=>[x-w*v*sin(a),y+w*v*cos(a)]
   edges[0].push(point(-1));edges[1].push(point(1));rib.push(point(.21*sin(5*u+hook)))
   extent=Math.max(extent,(Math.hypot(x-400,y-400)+w)/323)
  }
  if(extent>1)for(const row of [...edges,rib])for(const p of row)for(let j=0;j<2;j++)p[j]=400+(p[j]-400)/extent
  const fill=node('path',{d:line(edges[0].concat(edges[1].slice().reverse()))+'Z',fill:color,opacity:0},g)
  const start=attack.time,second=reply.time
  const h=hands[+attack.left],guide=node('g',{},guides)
  // Mix continuous movement with the impulse of the pianist's hand.
  const progress=a=>{
   const lo=h.d[index.get(a)],span=h.d[index.get(end)]-lo
   return t=>t<=a?0:t>=end?1:.54*(t-a)/(end-a)+.46*(h.now-lo)/span
  }
  const fillProgress=progress(second)
  let last=-1
  jobs.push(t=>{
   const f=fillProgress(t)
   if(f!==last){last=f;fill.setAttribute('opacity',(.16+.065*layer)*f*f)}
  })
  // Alternate curls catch different currents. Return to the exact drawn
  // outline on the last attack. Pen and ink share the same transform.
  if(layer<3){
   const speed=1.57+.31*cos(hook)+.21*layer,phase=angle+hook*.53
   const hand=attack.left?-1:1,amplitude=3.08+.94*sin(bend+angle)
   let rested=true
   jobs.push(t=>{
    if(t<=start||t>=finish){
     if(!rested){g.removeAttribute('transform');guide.removeAttribute('transform');rested=true}
     return
    }
    const tail=clamp((finish-t)/1.31),age=t-start
    const gust=.7*sin(age*speed+phase)+.3*sin(2.74*age+angle*2)
    const settle=tail*tail*(3-2*tail)
    const turn=hand*amplitude*(gust+.59*(1-fillProgress(t)))*settle
    // A small delayed change in lean follows the sway of each separate petal.
    // Both transforms pivot at the flower's heart and also carry its pen.
    const lean=(.84+.28*layer)*sin(age*1.97+phase*1.68)*settle
    const tr='translate('+xy(origin)+') rotate('+turn.toFixed(4)+') skewX('+lean.toFixed(4)+') translate('+xy(origin.map(v=>-v))+')'
    g.setAttribute('transform',tr);guide.setAttribute('transform',tr);rested=false
   })
  }
  function trace(points,a,stroke,w,role,tip){
   const fraction=progress(a)
   const path=node('path',{d:line(points),stroke,'stroke-width':w,'data-start':a,'data-end':end,'data-role':role,'data-letter':id},g)
   const len=path.getTotalLength(),pen=tip?luminousTip(guide,color,ink,layer,attack.level):null
   path.setAttribute('stroke-dasharray',len+' '+(len+3))
   let prev=-1
   jobs.push(t=>{
    const u=fraction(t)
    if(prev===u)return
    prev=u
    const f=u+u*u*(1-u)*.88
    path.setAttribute('stroke-dashoffset',(1-f)*len)
    path.setAttribute('visibility',u?'visible':'hidden')
    if(pen)pen(u>0&&u<1?path.getPointAtLength(f*len):null,u)
   })
  }
  trace(edges[0],start,ink,1.85,'sweep',true)
  trace(edges[1],second,shadeNote(color,.76),1.24,'fold',false)
  trace(rib,second,color,1.32,'rib',false)
  if(layer<3){
   // Follow the actual folded surface. Each side branch grows from the midrib.
   const between=(k,side,u)=>rib[k].map((v,j)=>v+(edges[side][k][j]-v)*u)
   const roll=hook>0?1:0
   const ridge=rib.map((_,k)=>between(k,roll,.72+.15*cos(k*.11+bend)))
   trace(ridge,second,shadeNote(color,.59),.98,'rolled-edge',false)
   const shade=node('path',{d:line(ridge.concat(edges[roll].slice().reverse()))+'Z',fill:paints.get(color).fold,opacity:0},g)
   let shadow=-1
   jobs.push(t=>{
    const u=fillProgress(t)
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

 // Give each hand its own spiral. Sample the accompaniment and melody
 // independently so even the opening bass notes draw a visible stroke.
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
   const reach=[366,262,154][layer]*(.93+.14*sin(angle*3+axis)+.1*height+.1*tilt*cos(angle)+.16*q.level)
   const bend=.96*d+.74*sin(angle*2+pitch)+.34*rise
   const hook=(Math.abs(rise)<.04?sign:Math.sign(rise))*(2.65+1.13*Math.abs(d)+1.08*(1+height))
   const next=times[i+1],reply=next-q.time<.46?{time:next}:q
   const target=q.time+[1.95,1.43,1.06][layer]*(1-.2*height+.14*sin(2*angle))
   let stop=i+2
   while(stop<last&&times[stop]<target&&times[stop]<plan.coda+.36)stop++
   petal(id,q,reply,layer,angle,reach,bend,hook,7+3*Math.abs(d)+3*q.level,times[stop])
  }
 }
 // The last short quills appear in the center during the coda. Complete
 // the innermost one on the final piano attack and hold through the decay.
 const close=[...new Map(cadence.filter(e=>e.time<finish).map(e=>[e.time,e])).values()]
 const curls=Math.min(30,close.length)
 for(let j=0;j<curls;j++){
  const k=curls===1?0:Math.round(j*(close.length-1)/(curls-1)),q=close[k]
  const id=letters.length-1-j%letters.length,d=intervals[id]
  const end=times[Math.min(last,index.get(q.time)+4)]
  petal(id,q,q,3,axis+j*spiral,97-53*j/curls,.9+d,(q.left?-1:1)*(2.8+d),5.5,end)
 }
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

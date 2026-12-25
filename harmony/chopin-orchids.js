// Chopin • Dancing Lady Orchids. Drawing coordinates follow the supplied botanical study.
function drawChopinOrchids(paper,guides,notes,plan,letters,paths,node){
 const {sin,cos}=Math,colors=letters.map(jewel),pairs=letters.map(heard)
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
  paints.set(color,{glow,bead})
 }
 function luminousTip(guide,color,ink,layer,level,size){
  const {glow,bead}=paints.get(color)
  const r=[5.25,4.9,4.55,3.7][layer]/size*(.95+.14*clamp(level))
  const dot=node('g',{'data-pen':'chopin','pointer-events':'none',visibility:'hidden'},guide)
  node('circle',{r:r*3.4,fill:glow},dot)
  node('circle',{r:r+1.2,fill:'#fff',opacity:.94},dot)
  node('circle',{r,fill:bead,stroke:ink,'stroke-width':1.05/size},dot)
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
 const jobs=[],n=letters.length
 const clamp=x=>Math.max(0,Math.min(1,x)),xy=p=>p.map(x=>x.toFixed(2)).join(' ')
 const pitch=pairs.map(([a,b])=>Math.tanh(Math.log2(b/a)))
 const key=letters.reduce((v,e,i)=>v+(i+1)*(e.c?.codePointAt(0)||0)*.12+pitch[i],0)
 const wave=i=>sin(key+i*2.399963+pitch[Math.floor(i)%n]*1.83)
 // Match the botanical plate to the inner edge of the player's orbit.
 const fit=.527,frame='translate(400 400) scale('+fit+') translate(-627 -627)'
 for(const g of [paper,guides])g.setAttribute('transform',frame)
 const layer=(parent,attrs={})=>node('g',attrs,parent)
 const pigments=new Map(),black='#141418'
 function palette(id){
  const col=colors[id%n]
  if(pigments.has(col))return pigments.get(col)
  const ink=inkFor(letters[id%n]),edge=jewelEdge(letters[id%n]),uid='orchid-'+pigments.size
  const wash=(name,stops,axis={x1:0,y1:0,x2:0,y2:1})=>{
   const ident=uid+name,g=node('linearGradient',{id:ident,...axis},defs)
   for(const [offset,c,a] of stops)node('stop',{offset,'stop-color':c,'stop-opacity':a*.63},g)
   return 'url(#'+ident+')'
  }
  const set={col,ink,edge,
   lip:wash('lip',[[0,ink,.96],[.22,col,.9],[.56,col,.54],[.86,col,.25],[1,col,.67]]),
   turn:wash('turn',[[0,col,.65],[.3,col,.31],[.6,col,.81],[1,ink,.82]],{x1:0,x2:.9,y1:.3,y2:.75}),
   silk:wash('silk',[[0,ink,.58],[.24,col,.79],[.49,col,.2],[.71,col,.55],[1,ink,.85]],{x1:.1,x2:.95,y1:.5,y2:.38}),
   reverse:wash('back',[[0,ink,.93],[.42,ink,.64],[.79,col,.56],[1,col,.32]])}
  pigments.set(col,set)
  return set
 }
 // Structural strokes follow bass attacks, petal and vein strokes follow the melody.
 const pulses=[false,true].map(left=>[...new Set(notes.filter(q=>q.left===left).map(q=>index.get(q.time)))])
 const coda=times.findIndex(t=>t>=plan.coda)
 const beat=x=>Math.min(last-1,Math.max(0,Math.round(x<=1?x*coda:coda+(x-1)*(last-coda))))
 const onset=(x,bass)=>pulses[+bass].find(i=>i>=beat(x)&&i<last)??beat(x)
 let inkLayer=layer(paper),guideLayer=layer(guides),size=fit
 function draw(d,id,start,span,w,stroke,paint='',pen=false,bass=false,alpha=1,noteRange=null){
  const a=noteRange?noteRange[0]:start===0?0:onset(start,bass)
  const b=noteRange?noteRange[1]:span<0?last:Math.min(last,Math.max(a+2,beat(start+span)))
  const h=hands[+bass],col=palette(id),width=w*Math.pow(fit/size,.37)
  const path=node('path',{d,stroke,'stroke-width':width,'stroke-linejoin':'round',opacity:alpha,
   'data-start':times[a],'data-end':times[b],'data-letter':id%n,'data-hand':bass?'left':'right',
   fill:paint||'none','fill-opacity':0},inkLayer)
  const length=path.getTotalLength()
  path.setAttribute('stroke-dasharray',length+' '+(length+3))
  const tip=pen?luminousTip(guideLayer,col.col,col.ink,noteRange||w<1.8?3:w>3?0:w>2?1:2,notes.find(q=>q.time===times[a]).level,size):null
  if(tip)path.setAttribute('data-led','true')
  let previous=-1
  // The pen advances once for each note its hand strikes, and rests between them.
  const strikes=pulses[+bass].filter(i=>i>=a&&i<b)
  if(strikes[0]!==a)strikes.unshift(a)
  const steps=strikes.map((i,k)=>({at:times[i],d:Math.min(.45,Math.max(.09,times[strikes[k+1]??b]-times[i]))}))
  jobs.push(t=>{
   let u=0
   if(t>=times[b])u=1
   else if(t>times[a]){
    for(const s of steps){const x=clamp((t-s.at)/s.d);u+=1-(1-x)*(1-x)}
    u/=steps.length
   }
   if(u===previous)return
   previous=u
   const f=u
   path.setAttribute('visibility',u?'visible':'hidden')
   path.setAttribute('stroke-dashoffset',length*(1-f))
   if(paint)path.setAttribute('fill-opacity',clamp((f-.58)/.42)**1.5)
   if(tip)tip(u>0&&u<1?path.getPointAtLength(f*length):null,u)
  })
  return path
 }
 function fine(d,id,t,dur,w=1.23,color=palette(id).edge,alpha=.88,bass=false,lit=false){
  const p=draw(d,id,t,dur,w,color,'',lit,bass,alpha);p.setAttribute('data-vein','true')
 }
 // Paired cubic curves define a blade or sepal. Fan veins share the curved surface.
 function curve(c,t){
  const u=1-t
  return [0,1].map(k=>c[0][k]*u**3+3*c[1][k]*u*u*t+3*c[2][k]*u*t*t+c[3][k]*t**3)
 }
 const bez=pts=>'M'+xy(pts[0])+' C'+pts.slice(1).map(xy).join(' ')
 const mix=(a,b,u)=>a.map((x,k)=>x+(b[k]-x)*u)
 function blade(id,t,span,a,b,count,petal=false,led=true){
  const pal=palette(id)
  draw(bez(a)+' C'+b.slice(0,3).reverse().map(xy).join(' ')+'Z',id,t,span,petal?2.9:2.2,pal.ink,pal.silk,led,!petal)
  for(let j=1;j<count;j++){
   const p=a.map((q,k)=>mix(q,b[k],j/count))
   const mid=j===Math.ceil(count/2)
   fine(bez(p),id,t+span*(.09+.42*j/count),span*.76,mid?2.1:j%4?1.1:1.85,
    mid?black:j%3===0?'#fff':pal.ink,mid?.79:j%3===0?.72:.56,!petal)
  }
  return (u,v)=>mix(curve(a,u),curve(b,u),v)
 }
 // Choose stems and the small flower centers from the name's own pigments.
 function nearest(rgb){
  const dist=colors.map(c=>rgb.reduce((v,a,j)=>v+(parseInt(c.slice(1+2*j,3+2*j),16)-a)**2,0))
  return dist.indexOf(Math.min(...dist))
 }
 const leaf=nearest([94,169,31]),gold=nearest([247,175,35]),sap=palette(leaf)
 const root=[310,1108]
 const positions=[[207,855,.47,-11],[367,702,.77,7],[354,422,.58,-10],
  [710,252,.55,12],[997,313,.56,-3],[700,541,1.02,-4],
  [1066,585,.535,9],[385,168,.424,-8]]
 const flowers=positions.map(([x,y,s,r],i)=>{
  const letter=[4,1,2,3,5,0,n>6?6:3,n>7?7:4][i]%n
  return {x:x+wave(31+i)*17,y:y+wave(22+i)*15,scale:s*(1+.066*wave(18+i)),
    angle:r+7*wave(88+i),id:letter}
 })
 const ends=flowers.map(f=>[f.x,f.y])
 const arc=(p,a,b,q)=>bez([p,a,b,q])
 function branch(d,t,span,w=8){
  draw(d,leaf,t,span,w+2,black,'',false,true,.81)
  draw(d,leaf,t,span,w,sap.col,'',w>=5,true,.78)
  fine(d,leaf,t,span,w*.27,'#fff',.81,true)
 }
 // Multiple stems share joints so buds, leaves and flowers stay connected.
 const fork=[396+14*wave(2),602],branchlet=[522+15*wave(4),396],top=[810+12*wave(9),274]
 const hip=[313,803],mid=[474+wave(77)*22,631]
 branch(arc(root,[212,945],[228,810],fork),0,.25,10)
 branch(arc(fork,[435,502],[455,444],branchlet),.20,.19)
 branch(arc(branchlet,[618,358],[715,365],top),.35,.20,7)
 branch(arc(top,[853,240],[902,177],[964,176]),.53,.19,6)
 branch(arc(root,[368,990],[396,856],hip),.036,.21,9)
 branch(arc(hip,[288,737],[389,665],mid),.19,.19,8)
 branch(arc(mid,[577,616],[569,535],ends[5]),.36,.24,8)
 const upperStem=[ends[5],[756,412],[825,402],ends[4]]
 branch(bez(upperStem),.57,.18,7)
 // Smaller sprays at three and eleven o’clock grow from existing joints.
 branch(arc(curve(upperStem,.43),[895,393],[1015,476],ends[6]),.625,.128,6)
 branch(arc(branchlet,[459,337],[521,227],ends[7]),.375,.129,6)
 branch(arc(root,[261,1066],[176,947],ends[0]),.043,.16)
 branch(arc(hip,[347,809],[340,741],ends[1]),.235,.14)
 branch(arc(fork,[444,487],[411,436],ends[2]),.25,.16)
 branch(arc(branchlet,[652,374],[627,253],ends[3]),.388,.16,6)
 branch(arc([964,176],[1008,202],[989,257],ends[4]),.68,.10,5)
 // Arching leaf blades at the base and behind the blooms.
 const sw=wave(45)*34
 blade(leaf,.014,.22,[root,[386,984],[845,718+sw],[1034,996]],
  [root,[568,959],[905,821+sw],[1034,996]],16)
 blade(leaf,.08,.21,[root,[452,998],[741,974],[770,1190]],
  [root,[509,1055],[718,1007],[770,1190]],12)
 blade(leaf,.04,.23,[root,[151,904],[309,532],[83,440]],
  [root,[136,937],[435,565],[83,440]],15)
 blade(leaf,.122,.175,[root,[114,902],[44,767],[143,709]],
  [root,[156,916],[74,793],[143,709]],9)
 const budLeaf=[554,906]
 blade(leaf,.175,.16,[root,[315,932],[482,842],budLeaf],
  [root,[370,950],[483,863],budLeaf],7)
 // Small unopened flowers are traced from stalk to tip.
 function bud(p,q,t,s,i){
  const a=-1.05+.38*wave(i+10),x=q[0],y=q[1],dx=s*cos(a),dy=s*sin(a)
  const P=(u,v)=>[x+u*dx-v*dy,y+u*dy+v*dx]
  branch(arc(p,[p[0]+.36*(x-p[0]),p[1]+.47*(y-p[1])+9],P(-19,5),q),t,.09,4.6)
  blade(leaf,t+.06,.079,[q,P(27,-36),P(54,-4),P(84,0)],[q,P(18,31),P(54,12),P(84,0)],7,false,s>=.9)
  const id=i%n
  draw(arc(P(19,-11),P(54,-13),P(76,3),P(86,-5))+' Q'+xy(P(61,16))+' '+xy(P(19,-11)),id,t+.1,.05,1.8,palette(id).ink,palette(id).lip)
 }
 bud(fork,[321,623],.29,.65,0)
 bud(branchlet,[531,306],.4,.79,1)
 bud(branchlet,[565,364],.43,.68,2)
 bud(top,[812,207],.54,.97,3)
 bud(curve([top,[853,240],[902,177],[964,176]],.74),[920,147],.655,.67,4)
 bud([964,176],[1008,169],.71,.51,5)
 bud(budLeaf,[567,910],.28,.65,4)
 // Follow the last treble ascent, then open the central flower through
 // the descent. Exclude the rolled final chord when finding the high note.
 // The Robert reference rounds attack times to six decimal places.
 const pickup=plan.coda-.000001*plan.nocturne.factor
 const run=notes.filter(e=>!e.left&&e.time>=pickup&&e.time<finish-.09*plan.nocturne.factor)
 const summit=run.slice(Math.floor(run.length/2)).reduce((p,q)=>!p||q.f>p.f?q:p,null)
 const ascent=pulses[0].filter(j=>times[j]>=pickup&&times[j]<=(summit?.time??finish))
 const cue=u=>ascent[Math.round(clamp(u)*(ascent.length-1))]??coda
 const gather=Math.max(0,times.findIndex(t=>t>=plan.coda-.94*plan.nocturne.factor))
 const smooth=u=>u*u*(3-2*u)
 function phrasing(t,a,b){
  if(t<=times[a])return 0
  if(t>=times[b])return 1
  const h=hands[0]
  return smooth(clamp(.56*(t-times[a])/(times[b]-times[a])+.44*(h.now-h.d[a])/(h.d[b]-h.d[a])))
 }
 // A moving highlight follows the original line. Both edges run off
 // the end of the curve, leaving the final ink and saved print untouched.
 function glint(d,tone,width){
  const brush=layer(guideLayer,{visibility:'hidden',fill:'none','stroke-linecap':'round'})
  for(const [stroke,w,span] of [[tone,width,.32],['#fff',width*.42,.22]])
   node('path',{d,pathLength:1,stroke,'stroke-width':w,'stroke-dasharray':span+' 2'},brush)
  return u=>{
   if(u<=0||u>=1){brush.setAttribute('visibility','hidden');return}
   brush.setAttribute('visibility','visible')
   brush.setAttribute('stroke-dashoffset',(.32-1.32*u).toFixed(4))
   brush.setAttribute('opacity',(.96*sin(Math.PI*u)**.65).toFixed(3))
  }
 }
 // A flower's small sway is local to its attachment. Each pen stays on
 // its own stroke and follows the same moving coordinate system.
 let rails
 const starts=[.127,.265,.354,.493,.658,.537,.712,.443]
 for(const i of [0,1,2,3,4,7,6,5]){
  const {x,y,scale,angle,id}=flowers[i],t=starts[i],hero=i===5
  const span=hero?.441:i===4?.315:.285
  const pal=palette(id),heart=palette(gold)
  const sign=(i===2||i===4||i===7)?-1:1
  // Stagger the openings up the stem, across the crown and back to the center.
  const entry=[0,.13,.26,.53,.66,.86,.77,.4][i]
  const open=cue(entry),answer=cue(entry+.10)
  const spread=hero?last:cue(entry+.23),resolve=entry>.65?last:cue(entry+.33)
  // Fold each petal at its attachment before it opens. Transform its
  // drawing tips with the same hinge and derive every frame from score time.
  function hinge(side,ribbon=false){
   const ink=inkLayer,light=guideLayer
   const start=side*sign<0?open:answer,end=side*sign<0?spread:resolve
   const sweep=[]
   let previous=-1,previousRise=-1
   jobs.push(time=>{
    const rise=phrasing(time,start,end)
    const fold=phrasing(time,gather,open)*(1-rise)
    if(rise!==previousRise){
     for(const paint of sweep)paint(rise)
     previousRise=rise
    }
    if(fold===previous)return
    previous=fold
    const tr=ribbon?'rotate('+(side*(hero?24:18)*fold).toFixed(3)+')':
     'rotate('+(side*(hero?14:10)*fold).toFixed(3)+' 0 24) translate(0 24) scale('+
      (1-(side?.06:.22)*fold).toFixed(4)+' '+(1-(side?.04:.12)*fold).toFixed(4)+') translate(0 -24)'
    for(const g of [ink,light])if(fold)g.setAttribute('transform',tr);else g.removeAttribute('transform')
   })
   return sweep
  }
  const mount='translate('+xy([x,y])+') rotate('+angle+') scale('+sign*scale+' '+scale+')'
  const group=layer(paper,{'data-orchid':i,'data-pigment':pal.col,transform:mount})
  const lamps=layer(guides,{transform:mount})
  inkLayer=group;guideLayer=lamps;size=scale*fit
  const rootTime=times[beat(t)],phase=1.56*i+wave(i+1)
  jobs.push(time=>{
   const age=Math.max(0,time-rootTime),gain=clamp(age/.96)*clamp((finish-time)/1.7)
   const lean=(hero?1.8:3.35)*gain*(.68*sin(1.34*age+phase)+.32*sin(age*2.21+phase*.4))
   const tr=mount+' rotate('+lean.toFixed(3)+')'
   group.setAttribute('transform',tr);lamps.setAttribute('transform',tr)
  })
  const at=u=>t+span*u
  function form(d,from,len,tone=pal,fill=tone.lip,weight=2.62,led=true){
   return draw(d,id,at(from),span*len,weight,tone.ink,fill,led)
  }
  function marks(d,from,len,tone=pal.ink,w=1.35,a=.7){
   return fine(d,id,at(from),span*len,w,tone,a)
  }
  // The two long ribbon petals curl in opposite directions. Interpolate
  // their curved edges by arc length to trace the fine parallel veins.
  function ribbon(side,delay){
   const prior=inkLayer,old=guideLayer
   const turn=side===1?8+10*wave(12+i):-5+7*wave(55+i)
   const tr='rotate('+turn+') scale('+side*(1+.07*wave(36+i+side))+' '+(1+.09*wave(24+i+side))+')'
   inkLayer=layer(group);guideLayer=layer(lamps)
   const sweep=hinge(side,true)
   inkLayer=layer(inkLayer,{transform:tr});guideLayer=layer(guideLayer,{transform:tr})
   const a='M0 1 C44 -12 51 -65 103 -52 C139 -49 152 -19 187 -20 C235 -22 254 18 212 48 C191 63 177 54 171 43'
   const b='M0 1 C37 12 79 40 121 18 C156 -3 169 -7 190 3 C214 17 203 45 171 43'
   sweep.push(glint(a,pal.ink,hero?9:7))
   const closed=a+' C203 45 214 17 190 3 C169 -7 156 -3 121 18 C79 40 37 12 0 1Z'
   form(closed,delay,.265,pal,pal.turn,2.8)
   if(!rails){
    const top=node('path',{d:a},defs),bottom=node('path',{d:b},defs)
    const sample=(p,L,u)=>{const point=p.getPointAtLength(L*u);return [point.x,point.y]}
    const lenA=top.getTotalLength(),lenB=bottom.getTotalLength()
    rails=Array.from({length:42},(_,k)=>{
     const u=k/41;return [sample(top,lenA,u),sample(bottom,lenB,u)]
    })
    top.remove();bottom.remove()
   }
   for(let j=1;j<=11;j++){
    const d=rails.map(([r,s],k)=>(k?'L':'M')+xy(mix(r,s,j/12+.019*sin(k*.52+phase+j)))).join('')
    if(j===6)fine(d,id,at(delay+.04+.012*j),span*.235,1.8,black,.75,false,hero)
    else marks(d,delay+.04+.012*j,.235,j%4===0?'#fff':pal.ink,j%3===0?1.45:1.1,j%4===0?.71:.44)
   }
   form('M186 -19 C237 -17 229 43 184 49 C207 28 224 1 186 -19Z',delay+.185,.121,pal,pal.reverse,1.35,false)
   inkLayer=prior;guideLayer=old
  }
  ribbon(-1,.01);ribbon(1,.11)
  // Upright sepals, their tiny markings and central column.
  function sepal(a,b,delay){
   const spot=blade(gold,at(delay),span*.217,a,b,6,true)
   let flecks=''
   for(let k=0;k<23;k++){
    const u=.22+.6*k/23,v=.5+.31*sin(k*2.39996+phase)
    const p=spot(u,v),q=spot(u+.036+.018*cos(k*4.6),v),r=spot(u+.014,v+.071)
    flecks+='M'+xy(p)+'Q'+xy(r)+' '+xy(q)+'Q'+xy(spot(u+.012,v-.08))+' '+xy(p)+'Z'
   }
   draw(flecks,id,at(delay+.12),span*.208,1.1,pal.ink,pal.ink,false,false,.87)
  }
  sepal([[0,0],[-21,-69],[-29,-92],[-101,-109]],[[0,0],[-72,-48],[-46,-89],[-101,-109]],.045)
  sepal([[0,0],[-8,-57],[-60,-66],[7,-147]],[[0,0],[65,-97],[12,-83],[7,-147]],.139)
  // Hand-shaped lobes. The hem of each one is also the target of a fan
  // of curved lines that follow the folds from throat to scalloped edge.
  function fan(origin,outline,hem,closing,delay,duration,count,side){
   inkLayer=layer(group);guideLayer=layer(lamps)
   const sweep=hinge(side)
   const contour=outline+' '+hem.slice(hem.indexOf('C'))+' '+closing
   form(contour,delay,duration,pal,pal.lip,2.92)
   // A separate ink nib catches the scallops. Its light follows one
   // continuous hem instead of jumping between bundled vein segments.
   fine(hem,id,at(delay+.36*duration),duration*.62,1.97,black,.82,false,hero||side===0)
   const edge=glint(hem,pal.ink,hero?10:8)
   sweep.push(u=>edge((u-.38)/.62))
   const rim=node('path',{d:hem},defs),length=rim.getTotalLength()
   const lines=['','','','','','']
   for(let k=1;k<count;k++){
    const u=(k+.12*sin(phase+4*k))/count,p=rim.getPointAtLength(u*length)
    const end=[p.x,p.y],start=[origin[0]+(u-.5)*31,origin[1]+5*cos(k*2.4)]
    const curl=9*sin(5.3*u+phase)+4*sin(k*.63)
    const c1=[start[0]+p.x*.21+side*12,start[1]+(p.y-start[1])*.49+curl]
    const c2=[p.x*.81+side*4+curl,p.y-(p.y-start[1])*.05-19*sin(3.14159*u)]
    const stroke=arc(start,c1,c2,end)
    if(k===Math.round(count*.38)||k===Math.round(count*.73)){
     const first=k<count*.5
     fine(stroke,id,at(delay+duration*(first?.25:.6)),duration*.69,1.74,black,.77)
     const vein=glint(stroke,pal.col,first?8:5)
     sweep.push(u=>vein((u-(first?0:.14))/.72))
    }else lines[k%6]+=stroke
   }
   rim.remove()
   lines.forEach((d,k)=>marks(d,delay+duration*(.27+.065*k),duration*.65,
    k===1||k===4?'#fff':k===0?pal.col:pal.ink,k%2?1.15:1.52,k===1||k===4?.77:.47))
   inkLayer=group;guideLayer=lamps
  }
  // Lower skirt and the rolled-under shadows remain visible between folds.
  form('M-5 5 C-32 118 -142 123 -102 222 C-84 279 -59 257 -47 281 C-32 311 -26 275 -9 294 C20 322 17 284 53 284 C91 280 72 246 114 253 C168 271 158 163 115 139 Q41 96 -5 5Z',.221,.225,pal,pal.reverse,2.62,hero)
  fan([0,42],'M-11 19 C27 59 40 68 83 56 C139 39 179 107 203 104 C229 102 234 132 222 153',
   'M222 153 C214 168 245 175 220 199 C209 211 205 195 194 217 C176 254 158 219 140 242 C122 271 118 213 85 229 C46 250 29 212 13 224',
   'C-2 181 22 96 -11 19Z',.263,.271,54,1)
  fan([-16,43],'M-13 10 C-48 96 -97 10 -151 81 C-181 120 -203 77 -208 116 C-212 130 -199 134 -208 150',
   'M-208 150 C-224 178 -194 173 -188 193 C-175 230 -154 169 -139 193 C-130 231 -110 201 -88 220 C-61 246 -43 184 -30 211',
   'C-5 178 -4 77 -13 10Z',.303,.287,53,-1)
  form('M-118 215 C-69 173 -42 233 -69 257 C-67 226 -97 243 -118 215Z',.513,.124,pal,pal.reverse,1.8,false)
  form('M108 227 C87 258 66 248 74 207 Q98 191 108 227Z',.534,.134,pal,pal.reverse,1.9,false)
  fan([-8,36],'M-19 17 C-33 105 -88 117 -117 174 C-123 186 -145 204 -125 222',
   'M-125 222 C-98 247 -70 181 -56 242 C-49 273 -17 239 -23 277 C-24 304 10 284 17 290 C43 306 26 257 60 263 C100 270 71 227 109 235 C145 244 150 212 118 196',
   'C60 159 68 93 14 23Z',.409,.292,66,0)
  // Patterning inside the throat. These are small ink marks; only the
  // active drawing tips are luminous.
  form('M-32 30 Q-79 39 -47 64 L-25 66 L-32 89 L-13 83 L-5 113 L8 85 Q26 109 23 77 L44 84 L36 58 Q73 37 31 31Z',.628,.17,heart,heart.silk,2,false)
  let dots=''
  for(let j=0;j<38;j++){
   const u=j/38,theta=2.4*j+phase,xx=sin(theta)*(66-26*u),yy=52+68*u+cos(theta)*10
   const r=3.6-1.8*u
   dots+='M'+xy([xx,yy])+'q'+xy([r*2,-r])+' '+xy([r,2.6*r])+'q'+xy([-r*2,1])+' '+xy([-r,-2.6*r])+'Z'
  }
  draw(dots,id,at(.70),span*.20,1,pal.ink,pal.ink,false,false,.87)
  form('M-7 8 C-29 -39 21 -76 32 -45 C48 -20 5 -12 17 14 Q52 42 24 49 L11 35 Q6 78 -21 45 Q-72 40 -30 24Z',.662,.235,heart,heart.turn)
  marks('M-23 41 Q-1 25 -8 9 C-14 -10 9 -44 29 -42 M27 46 Q6 33 8 13 M-1 48 Q13 34 0 18',.761,.167,heart.ink,2.6)
  form('M-13 -2 Q9 -25 19 2 Q19 28 4 35 Q-21 16 -13 -2Z',.811,.16,heart,heart.silk,2.4,false)
  marks('M-6 3 Q-5 20 6 21 M-1 -17 Q6 -35 17 -39',.874,.108,'#fff',3,.92)
  if(!hero){
   // Runs in the coda answer one another across the whole spray.
   const a=1+.124*[0,2,1,4,3,0,3.5,1.5][i]
   draw(arc([-6,46],[-14,101],[-82,161],[-96,214]),id,a,.27,1.9,'#fff','',true,false,.84)
   draw(arc([15,43],[38,91],[110,191],[173,212]),id,a+.17,.24,1.85,pal.edge,'',false,false,.85)
  }
  if(hero){
   // Leave the last luminous stitches in the central bloom for the cadence.
   for(let k=0;k<12;k++){
    const side=k%2?1:-1,r=Math.floor(k/2),a=1+.077*k
    const p=[side*(7+2*r),13+2*r],q=[side*(19+10*r),63+13*r]
    draw(arc(p,[side*20,33],[q[0]*.6,q[1]-7],q),id,a,k===11?-1:.18,
     k%3?1.7:2.4,k%3?pal.ink:'#fff','',k%4===1||k%4===2,false,.8)
   }
   draw('M-13 1 C-13 -11 14 -21 17 -2 Q20 17 5 29 Q-8 22 -13 1Z',gold,1.79,-1,3,heart.ink,heart.silk,true)
  }
 }
 // Draw a double scale in the space between the existing outer circles.
 // Paired pens travel in opposite directions. Each hand crosses the
 // divisions on its own piano attacks and both finish on the last note.
 inkLayer=layer(paper,{'data-rim':'chopin'})
 guideLayer=layer(guides,{'data-rim':'chopin'})
 size=fit
 const degree=Math.PI/180
 const polar=(angle,r)=>[627+r*cos(angle*degree)/fit,627+r*sin(angle*degree)/fit]
 for(const bass of [true,false]){
  const strikes=pulses[+bass],dir=bass?1:-1,r=bass?353:364
  const crossings=Array.from({length:7},(_,j)=>j===6?last:j===0?0:strikes.length>=6?strikes[Math.floor(strikes.length*j/6)]:Math.round(last*j/6))
  for(let j=0;j<6;j++)for(const opposite of [0,180]){
   const a=-90+opposite+j*30*dir,b=a+30*dir
   const id=(Math.floor(j*n/6)+(opposite?Math.ceil(n/2):0)+(bass?0:1))%n
   const range=[crossings[j],crossings[j+1]],p=polar(a,r),q=polar(b,r)
   if(range[1]<=range[0])continue
   const d='M'+xy(p)+' A'+(r/fit)+' '+(r/fit)+' 0 0 '+(bass?1:0)+' '+xy(q)
   draw(d,id,0,0,bass?1.48:1.32,bass?black:palette(id).ink,'',false,bass,bass?.74:.8,range)
   if(bass){
    let ticks=''
    for(let k=0;k<10;k++){
     const angle=a+3*k
     ticks+='M'+xy(polar(angle,k%5===0?348:353))+' L'+xy(polar(angle,k%5===0?369:k%2===0?362:358))
    }
    draw(ticks,id,0,0,1.32,black,'',false,true,.68,range)
   }
  }
 }
 let orbit
 paths.rosePen={fineFlower:true,ownClock:true,list:[{alpha:1}],paint(t){
  t=Math.min(t,finish)
  let lo=0,hi=last
  while(lo<hi){const m=(lo+hi+1)>>1;if(times[m]<=t)lo=m;else hi=m-1}
  for(const h of hands)h.now=h.d[lo]+move(h.v[lo],Math.max(0,t-times[lo]))
  if(!orbit){orbit=paper.ownerSVGElement.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+Math.max(0,t)*5)+')')
  for(const job of jobs)job(t)
 }}
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance)
 paths.rosePen.paint(-1)
}

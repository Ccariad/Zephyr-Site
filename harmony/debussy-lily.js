const debussyLily=(()=>{
const REFERENCE={"events": [[0.12, 128, 0.40019999999999994, "echo", 0, 3.9], [0.205, 512, 0.69, "call", 0, 2.73], [0.63, 192, 0.2363390669034555, "echo", 0, 2.07], [1.14, 288, 0.20890974369621942, "echo", 0, 2.07], [1.65, 324, 0.30425590483081666, "echo", 0, 2.07], [2.19, 243, 0.2700363897674493, "echo", 0, 2.07], [2.325, 384, 0.5313, "answer", 0, 2.7399999999999993], [2.77, 288, 0.1968158530390824, "echo", 0, 2.07], [3.19, 432, 0.2783782393113037, "echo", 0, 1.9199999999999995], [3.64, 324, 0.2988622389790702, "echo", 0, 1.4699999999999993], [4.52, 108, 0.40019999999999994, "echo", 1, 3.9], [4.605, 486, 0.69, "call", 1, 2.12], [4.89, 162, 0.2363390669034555, "echo", 1, 2.07], [5.22, 216, 0.20890974369621942, "echo", 1, 2.07], [5.59, 324, 0.30425590483081666, "echo", 1, 2.07], [6.05, 128, 0.2700363897674493, "echo", 1, 2.07], [6.115, 512, 0.6279, "answer", 1, 2.9800000000000013], [6.43, 192, 0.1968158530390824, "echo", 1, 2.07], [6.75, 288, 0.2783782393113037, "echo", 1, 2.07], [7.07, 432, 0.2988622389790702, "echo", 1, 2.07], [7.46, 648, 0.2834053259464001, "echo", 1, 1.680000000000001], [8.02, 576, 0.32422149797862904, "echo", 1, 1.120000000000001], [8.55, 96, 0.45239999999999997, "echo", 2, 3.9], [8.635, 768, 0.78, "call", 2, 2.5], [9.02, 144, 0.2671659017169497, "echo", 2, 2.07], [9.4, 216, 0.23615884070007417, "echo", 2, 2.07], [9.77, 243, 0.34394145763483625, "echo", 2, 2.07], [10.06, 576, 0.3949585275632036, "echo", 2, 2.07], [10.49, 192, 0.22248748604418012, "echo", 2, 2.07], [10.525, 384, 0.5304000000000001, "answer", 2, 2.4399999999999995], [10.97, 288, 0.31468844443886507, "echo", 2, 2.039999999999999], [11.36, 432, 0.33784427015025337, "echo", 2, 1.649999999999999], [11.7, 486, 0.32037123802636536, "echo", 2, 1.3099999999999992], [12.42, 81, 0.46399999999999997, "echo", 3, 3.9], [12.505, 512, 0.8, "call", 3, 2.03], [12.67, 121.5, 0.27401630945328176, "echo", 3, 2.07], [12.91, 162, 0.24221419558981966, "echo", 3, 2.07], [13.13, 216, 0.35276046936906286, "echo", 3, 2.07], [13.36, 324, 0.31308566929559345, "echo", 3, 2.07], [13.58, 384, 0.22819229337864627, "echo", 3, 2.07], [13.89, 243, 0.32275737891165646, "echo", 3, 2.07], [13.925, 486, 0.6960000000000001, "answer", 3, 2.6100000000000003], [14.25, 729, 0.4385069437438496, "echo", 3, 2.07], [14.52, 648, 0.32858588515524656, "echo", 3, 2.06], [14.81, 576, 0.3759089831636279, "echo", 3, 1.77], [15.13, 486, 0.4552319140366935, "echo", 3, 1.4500000000000002], [15.45, 432, 0.26462026409971817, "echo", 3, 1.1300000000000003], [15.99, 96, 0.5104, "echo", 4, 3.8199999999999985], [16.075, 384, 0.88, "call", 4, 2.07], [16.22, 144, 0.3014179403986099, "echo", 4, 2.07], [16.42, 192, 0.2664356151488016, "echo", 4, 2.07], [16.61, 243, 0.3880365163059691, "echo", 4, 2.07], [16.8, 288, 0.34439423622515275, "echo", 4, 2.07], [16.98, 432, 0.2510115227165109, "echo", 4, 2.07], [17.14, 486, 0.4562331168028221, "echo", 4, 2.07], [17.31, 648, 0.4823576381182345, "echo", 4, 2.07], [17.49, 144, 0.2602444736707712, "echo", 4, 2.07], [17.535, 576, 0.8976000000000001, "answer", 4, 2.2299999999999986], [17.7, 216, 0.31229988147999066, "echo", 4, 2.07], [17.89, 324, 0.3995551054403628, "echo", 4, 1.9199999999999986], [18.09, 432, 0.29108229050969, "echo", 4, 1.7199999999999984], [18.29, 576, 0.37516332526012214, "echo", 4, 1.5199999999999987], [18.5, 729, 0.49470490591216343, "echo", 4, 1.3099999999999987], [18.73, 864, 0.4345307794993773, "echo", 4, 1.0799999999999983], [18.93, 972, 0.3538965333760948, "echo", 4, 0.8799999999999987], [19.22, 128, 0.58, "echo", 5, 3.9], [19.305, 768, 1, "call", 5, 2.16], [19.41, 192, 0.3425203868166022, "echo", 5, 2.07], [19.585, 288, 0.30276774448727456, "echo", 5, 2.07], [19.75, 324, 0.44095058671132853, "echo", 5, 2.07], [19.93, 432, 0.39135708661949176, "echo", 5, 2.07], [20.09, 512, 0.4002403667233078, "echo", 5, 2.07], [20.24, 648, 0.5184467236395706, "echo", 5, 2.07], [20.42, 768, 0.548133679679812, "echo", 5, 2.07], [20.6, 864, 0.41073235644405814, "echo", 5, 2.07], [20.71, 128, 0.35488622895453487, "echo", 5, 2.07], [20.74, 384, 0.45403989254586685, "echo", 5, 2.07], [20.8, 648, 0.4457753301246477, "echo", 5, 2.07], [20.855, 1024, 1.08, "answer", 5, 2.370000000000001], [21.02, 432, 0.3113219605228661, "echo", 5, 2.07], [21.28, 768, 0.5621646658092766, "echo", 5, 1.9900000000000007], [21.53, 648, 0.4937849767038378, "echo", 5, 1.7400000000000007], [21.84, 576, 0.40215515156374404, "echo", 5, 1.4300000000000006], [22.22, 512, 0.5297807736318217, "echo", 5, 1.0500000000000007], [22.68, 108, 0.42339999999999994, "echo", 6, 3.9], [22.765, 972, 0.73, "call", 6, 2.67], [23.05, 162, 0.25003988237611957, "echo", 6, 2.07], [23.44, 243, 0.22102045347571042, "echo", 6, 2.07], [23.78, 324, 0.3218939282992698, "echo", 6, 2.07], [24.06, 486, 0.369640673232229, "echo", 6, 2.07], [24.36, 648, 0.2921754677080147, "echo", 6, 2.07], [24.7, 144, 0.2945161082568865, "echo", 6, 2.07], [24.8, 432, 0.31618758616626275, "echo", 6, 2.07], [24.825, 864, 0.5402, "answer", 6, 2.770000000000001], [25.24, 384, 0.21588462020416244, "echo", 6, 2.07], [25.7, 288, 0.25906694713681044, "echo", 6, 1.9400000000000008], [26.21, 216, 0.3314491215584828, "echo", 6, 1.430000000000001], [27.05, 96, 0.36, "ripple", 6, 4.809999999999999], [27.14, 144, 0.24, "ripple", 6, 4.719999999999999], [27.27, 243, 0.19, "ripple", 6, 4.59], [27.4, 288, 0.21, "ripple", 6, 4.460000000000001], [27.57, 432, 0.23, "ripple", 6, 4.289999999999999], [27.85, 576, 0.26, "ripple", 6, 4.009999999999998], [28.39, 768, 0.33, "ripple", 6, 3.469999999999999]], "starts": [0.12, 4.52, 8.55, 12.42, 15.99, 19.22, 22.68, 27.05]}
function lilyScore(keys,cues,idea,stretch){
 const letters=seq,n=letters.length,rate=stretch*.90
 const rows=[],starts=[],shape=[],events=[]
 const base=[192,216,243,256,288,324,364.5]
 const scale=k=>base[(k%7+7)%7]*2**Math.floor(k/7)
 const id=e=>e.lily243||(!incoming&&e.c==='243')?37:e.digit!=null?27+e.digit:/^[0-9]$/.test(e.c)?27+Number(e.c):e.source+1
 const reference=n===7&&letters.every((e,i)=>id(e)==='JOAQUIN'.charCodeAt(i)-64&&e.t===i*4&&!e.v)
 const tags=letters.map(id)
 let t=.12
 const add=(time,f,g,role,i,d)=>rows.push([time,f,g,role,i,d])
 if(reference){
  rows.push(...REFERENCE.events)
  starts.push(...REFERENCE.starts)
  t=starts[n]
 }else{
  const widths=letters.map((e,i)=>{
   const [x,y]=heard(e),a=tags[i],p=tags[(i+n-1)%n]
   return 3.22+.027*a+.52*Math.abs(Math.log2(y/x))+.09*((p+3*a+i)%5)+.07*Math.min(4,Math.max(0,e.t-(letters[i-1]?.t??-4)-4))
  })
  // Use the sequence to locate the crest, then stretch the opening and release.
  const seed=tags.reduce((v,h,i)=>(v*31+h*(i+1))%65521,0)
  const crest=.55+.024*(seed%8)
  const waves=letters.map((e,i)=>{
   const u=(i+.5)/n
   const f=u<crest?u/crest:(1-u)/(1-crest)
   return n===1?.42:Math.sin(Math.PI*.5*f)**2
  })
  const weight=widths.map((w,i)=>w*(1.085-.205*waves[i]))
  const fit=Math.min(58,widths.reduce((x,y)=>x+y))/weight.reduce((x,y)=>x+y)
  function pitch(f){
   while(f<192)f*=2
   while(f>=384)f/=2
   return base.indexOf(f)
  }
  for(let i=0;i<n;i++){
   const e=letters[i],a=tags[i],p=tags[(i+n-1)%n],z=tags[(i+1)%n]
   const [x,y]=heard(e),dir=Math.sign(y-x),rank=pitch(x)
   const duration=weight[i]*fit,turn=.36+.015*((a+2*p+i)%11)
   const energy=waves[i]
   const octave=n===1&&e.source===14?1:Math.min(x,y)<150?4:((a+p+i)%5===0&&Math.max(x,y)<=256?4:2)
   const g=.53+.36*energy+.016*(a%5)
   starts.push(t)
   add(t+.023*duration,x*octave,g,'call',i,duration*(turn+.13))
   add(t+turn*duration,y*octave,g*(.74+.035*(z%7)),'answer',i,duration*(1.05-turn))
   const root=rank-7+[0,-2,2][a%3]
   const count=Math.max(4,Math.min(19,Math.round(duration*(1.55+.083*(a%5)+3.25*energy**1.6))))
   const color=(a+z+seed)%3
   const line=[[0,4,7,8,11,14,16,18,15,13,11,8,7,4],
               [0,4,6,9,11,13,16,18,16,14,11,9,6,4],
               [0,4,7,9,11,14,15,18,16,13,9,8,7,4]][color]
   for(let j=0;j<count;j++){
    const r=j/count
    // Push forward through the ascent and relax into the next bass note.
    const pos=r+(.14*Math.sin(j*(a+z))+.28*Math.sin(2*Math.PI*r))/count
    const v=r*13,lo=Math.floor(v)
    let k=root+Math.round(line[lo]+(line[lo+1]-line[lo])*(v-lo))
    if(j>1&&j<count-1&&(j+p+z)%4===0)k+=dir
    while(k< -7)k+=7
    while(k>16)k-=7
    const swell=Math.sin(Math.PI*r)**2
    const touch=j?.25+.09*swell+.095*energy*swell+.018*((a+j)%5):.61
    add(t+duration*pos,scale(k),g*touch,'echo',i,Math.min(j?1.95-.86*energy:3.8,duration*(1-pos)+.46))
   }
   t+=duration
  }
  starts.push(t)
  // Resolve the last pair through a reflection of the opening and the crest.
  const last=heard(letters[n-1]),first=heard(letters[0])
  const k=pitch(last[1]),peak=heard(letters[waves.indexOf(Math.max(...waves))])
  const inner=heard(letters[Math.floor(n/2)])
  const tones=[k-7,k-3,pitch(peak[1]),pitch(first[0])+7,pitch(inner[seed%2])+7,pitch(last[0])+7,k+7]
  const delays=[0,.105,.265,.47,.73,1.02,1.55]
  let at=0
  tones.forEach((tone,j)=>{
   if(j)at+=(delays[j]-delays[j-1])*(.86+.04*((tags[(j+seed)%n]+seed+j)%9))
   if(j&&tone===tones[j-1])tones[j]+=j===6?-7:(j<4?4:-3)
   add(t+at,scale(tones[j]),[.36,.24,.19,.21,.24,.18,.31][j],'ripple',n-1,4.81-at)
  })
 }
 rows.sort((a,b)=>a[0]-b[0])
 for(let [at,f,level,role,i,d] of rows){
  const time=at*rate
  events.push({time,f,d:d*rate,level,role,owner:i,k:0,pan:Math.max(-.36,Math.min(.35,.2*Math.log2(f/350))),bright:Math.min(5900,2200+2700*level+1.4*f)})
  if(role==='call'||role==='answer'){
   let e=letters[i],q=cues.find(c=>c.v===e.v&&c.t===e.t&&!!c.answer===(role==='answer'))
   Object.assign(q,{time,downbeat:time,len:d*rate})
   Object.assign(keys[q.keyIndex],{time,f})
   if(role==='call'){e.time=time;e.len=(starts[i+1]-starts[i])*rate;e.played=[f]}
   else e.played.push(f)
  }
 }
 cues.sort((a,b)=>a.time-b.time)
 return {keys,cues,idea,stretch,performance:cues,twoPass:true,events,end:(t+4.95)*rate,coda:t*rate,resolution:t*rate,opening:0,lead:0,beat:t*rate/(2*n),frame:'',anchors:[],chord:[],closingIndex:events.findIndex(e=>e.role==='ripple'),lily:{reference,rate,tags,starts:starts.map(s=>s*rate),events:rows.map(r=>[r[0]*rate,...r.slice(1)])}}
}

// Japanese water iris from above. One continuous field around the player’s
// existing centre disk. Every stroke is a function of the score playhead.
function waterIris(svg,plan,paths){
 const {sin,cos,PI,log2,abs}=Math
 const {starts,rate}=plan.lily, notes=plan.events, n=seq.length
 const {end,coda}=plan
 const paper='#fafcff', ink=seq.map(drawingInk), edge=seq.map(inkFor)
 const node=(parent,tag,attrs={})=>{
  const e=document.createElementNS(svg.namespaceURI,tag)
  for(const [key,value] of Object.entries(attrs))e.setAttribute(key,value)
  parent.append(e)
  return e
 }
 const group=(p,a)=>node(p,'g',a)
 const flower=group($('melody'),{id:'waterIris','data-flower':'Japanese Water Iris',transform:'translate(540 210) scale(.5)',
  fill:'none','stroke-linejoin':'round','stroke-linecap':'round','pointer-events':'none'})
 const defs=node(flower,'defs'),bloom=group(flower,{id:'irisBloom'})
 const water=group(bloom),back=group(bloom),front=group(bloom)
 const guide=group(bloom,{id:'roseGuide'})
 const ball={r:5,'stroke-width':2.35,fill:paper}
 const tips=Array.from({length:4},()=>node(guide,'circle',{...ball,visibility:'hidden'}))
 const smooth=x=>x*x*(3-2*x)
 const mix=(x,y,t)=>x+(y-x)*t
 const polar=(r,a)=>[r*cos(a),r*sin(a)]
 const path=ps=>'M'+ps.map(([x,y])=>+x.toFixed(2)+' '+(+y.toFixed(2))).join('L')
 const sample=(fn,a=0,b=1,count=56)=>Array.from({length:count+1},(_,i)=>fn(mix(a,b,i/count)))
 const jobs=[],pens=[]
 function animate(at,until,paint){
  const dt=Math.max(.00001,Math.min(end,until)-at)
  let previous
  jobs.push(t=>{
   const u=clamp((t-at)/dt)
   if(u!==previous){paint(u);previous=u}
  })
 }
 function fade(g,a,b){
  animate(a,b,u=>g.setAttribute('opacity',smooth(u)))
 }
 // Integrate the local note accents. Held notes keep moving and the next
 // attack changes the speed without skipping any of the contour.
 function line(g,pts,color,w,alpha,a,b,priority=0,clock=penTempo(a,Math.min(end,b),notes,rate)){
  b=Math.min(end,b)
  const p=node(g,'path',{d:path(pts),stroke:color,'stroke-width':w,opacity:alpha,
   pathLength:1,'stroke-dasharray':'1 1','data-start':a,'data-end':b})
  let f=0
  animate(a,b,u=>{
   f=clock(u)
   p.style.visibility=u?'visible':'hidden'
   p.style.strokeDashoffset=1-f
  })
  if(priority){
   let length
   pens.push({a,b,color,priority,point(){
    length??=p.getTotalLength()
    return p.getPointAtLength(f*length)
   }})
  }
  return p
 }
 const voices=seq.map((e,i)=>{
  const own=notes.filter(q=>q.owner===i&&q.role!=='ripple')
  const call=own.find(q=>q.role==='call'),answer=own.find(q=>q.role==='answer')
  return {i,call,answer,arc:log2(answer.f/call.f),span:(starts[i+1]-starts[i])/rate}
 })
 const first=voices[0],last=voices[n-1]
 const rise=voices.reduce((s,v)=>s+v.arc,0)
 const phrase=voices.reduce((s,v,i)=>s+sin((i+1)*2.4+log2(v.call.f/192)*1.9+v.arc*3.1+v.span),0)/Math.sqrt(n)
 const turn=rise===0?(first.arc>0?1:-1):Math.sign(rise)
 const rotation=-PI*.37+.78*sin(phrase+first.arc+log2(first.call.f/last.answer.f))
 const hits=notes.filter(q=>q.time<coda)
 const nearest=target=>hits.reduce((p,q)=>abs(q.time-target)<abs(p.time-target)?q:p)
 const at=u=>nearest(starts[0]+(coda-starts[0])*u)
 // A wide fall answers a folded standard across the disk. The first fall
 // opens on the bass. Its far edge travels home on the first piano call.
 const entries=Array.from({length:6},(_,j)=>{
  if(!j)return hits[0]
  if(n<3)return at(j/6)
  const owner=k=>n<6?Math.floor(k*n/6):Math.round(k*(n-1)/5)
  const v=voices[owner(j)]
  return owner(j)===owner(j-1)?v.answer:v.call
 })
 // The two open spaces in the iris close on separate piano attacks.
 const ripples=notes.slice(plan.closingIndex)
 entries.push(ripples[0],ripples[3])
 const seats=[0,4,3,7,2,5,1,6]
 // Unequal gaps, heights and folds keep the silhouette off the grid.
 const angles=[0,.91,1.56,2.21,3.09,3.99,4.85,5.53]
 const heights=[11,-41,-6,-17,-21,-47,14,-8]
 const breadth=[.57,.31,.41,.34,.52,.33,.56,.32]
 const parts=[]
 for(let j=0;j<entries.length;j++){
  const closing=j>=6
  const slot=seats[j],broad=slot%2===0,ev=entries[j],id=ev.owner
  const v=voices[id],prev=voices[(id+n-1)%n],next=voices[(id+1)%n]
  const base=rotation+turn*angles[slot]
  const delta=log2(v.call.f/prev.answer.f),lift=log2(next.call.f/v.answer.f)
  const phase=1.71*slot+phrase+v.arc*3.7+delta*2.2+v.span
  const side=turn*([2,3,6,7].includes(slot)?-1:1)
  const axis=base+.094*sin(phase)+.069*v.arc
  const tall=slot===1||slot===3||slot===5
  const width=(tall?1.11:1)*breadth[slot]*(1+.11*sin(phase*.75+lift)+.065*abs(v.arc))
  // Extend the three shorter petals into the gaps between the falls.
  const length=tall?307+7*cos(phase):(broad?288:274)+heights[slot]+(broad?12:17)*cos(phase)+10*sin(v.span+delta*2)+9*(v.answer.level-.6)
  const curl=side*(broad?.164:.225)+.076*sin(phase+.6)
  const yaw=.19*sin(phase+v.arc)+.085*lift
  const limit=plan.idea.duet?236:296
  // Work in polar coordinates. A folded lip has a shorter inner edge,
  // a scalloped rim and veins sharing the same curved surface.
  function surface(t,z){
   const puff=Math.max(0,sin(PI*t**(broad?1.41:1.17)))**(broad?.51:.79)
   const fan=z*(puff+(broad?.5:.81)*(1-t)**4)
   const ripple=sin(phase+10*fan+5*t)+.45*cos(18*fan-7*t+phase)
   const lip=sin(phase+12*fan+3*t)+.48*sin(phase*1.2-23*fan+5*t)
   const bow=(tall?side*.19*sin(PI*t)*(.35+t):0)+turn*(.22*t-.14)+side*.21*sin(PI*t)+curl*sin(PI*(1.47*t-.29))+.07*side*sin(PI*2*t)+yaw*(t-.4)
   const a=axis+bow+width*fan*(1+.064*sin(phase+10*t+z)+.033*ripple)+.024*puff*sin(phase+t*9)
   const reach=(length-80)*t+(broad?9:3)*t**3*lip+4*fan*ripple*t+7*fan*sin(phase+4*t)*t
   // Compress the last part of the longest falls smoothly, clear of the letters.
   const r=reach<194?reach:194+22*Math.tanh((reach-194)/22)
   return polar(80+r*(limit-80)/216,a)
  }
  const lane=(z,a=0,b=1,count=56)=>sample(t=>surface(t,typeof z==='function'?z(t):z),a,b,count)
  const margin=s=>sample(x=>surface(.5-.5*cos(PI*x),s),0,1,104)
  const left=margin(-side),right=margin(side)
  const outline=path(left.concat(right.slice().reverse()))+'Z'
  const g=group(broad?front:back,{'data-iris':slot,'data-letter':id,'data-part':broad?'fall':'standard'})
  const color=ink[id],dark=edge[id],light=digitOf(seq[id])===0?jewelEdge(seq[id]):color
  const wash=group(g),folds=group(g),inkwork=group(g)
  const paint='irisWash'+j
  const tip=surface(1,0),root=surface(0,0)
  const gradient=node(defs,'linearGradient',{id:paint,gradientUnits:'userSpaceOnUse',x1:root[0],y1:root[1],x2:tip[0],y2:tip[1]})
  for(const [offset,c,opacity] of [[0,light,.46],[.19,light,.19],[.43,light,.055],[.72,light,.14],[.91,light,.05],[1,light,.29]])
   node(gradient,'stop',{offset,'stop-color':c,'stop-opacity':opacity})
  node(wash,'path',{d:outline,fill:paper,opacity:.66})
  node(wash,'path',{d:outline,fill:'url(#'+paint+')'})
  function silk(u,w,c,opacity,a=0,b=1){
   node(folds,'path',{d:path(lane(u,a,b).concat(lane(w,b,a)))+'Z',fill:c,opacity})
  }
  const start=ev.time,following=entries[j+1]?.time??coda
  const gap=following-start
  const run=j===0?Math.min(1.42*rate,Math.max(1.05*rate,gap*.94))
   :Math.min((broad?5.45:5.12)*rate,Math.max(1.42*rate,gap*.96))
  const stop=closing?mix(start,end,j===6?.72:.87):Math.min(coda+rate*.55,start+run)
  const duration=stop-start
  const open=start+duration*.87
  const beat=f=>closing?ripples[Math.min(6,(j===6?0:3)+Math.round(f*5))].time
   :Math.max(start,Math.min(open,nearest(start+duration*f).time))
  const answer=j===0?first.call.time:beat(.17)
  line(inkwork,left,light,j===0?4.9:closing?4.25:3.55,.96,start,open,closing?5:3)
  line(inkwork,right.slice().reverse(),dark,2.37,.97,answer,stop,closing?4:2)
  line(inkwork,lane(-side*.972),dark,1.35,.94,start,open)
  line(inkwork,lane(t=>side*(.92-.095*sin(PI*t)),1,0),light,2.75,.88,answer,stop)
  fade(wash,start+duration*(j===0?.09:.34),stop)
  fade(folds,start+duration*.5,stop+duration*.24)
  // The narrow bands give the pen pressure without an opaque petal fill.
  silk(-side,t=>-side*(1-.14*sin(PI*t)**2),light,.41)
  silk(side,t=>side*(.88+.055*cos(11*t+phase)),dark,.17)
  silk(t=>side*(.69+.1*sin(5*t)),t=>side*(.54+.18*cos(4*t)),paper,.86)
  silk(t=>side*.12*sin(t*4),t=>side*(.3-.14*sin(t*6)),light,.14)
  silk(t=>-side*(.44+.24*t),t=>-side*(.61+.18*t),light,.13)
  const crest=broad?.73:.88
  silk(t=>-.22*sin(PI*t/crest),t=>.22*sin(PI*t/crest),paper,.92,0,crest)
  silk(t=>-.085*sin(PI*t/crest),t=>.085*sin(PI*t/crest),color,.82,0,crest)
  const veins=broad?5:3
  for(let k=-veins;k<=veins;k++){
   const q=k/(veins+.78)
   const reach=.98-.065*abs(q)+.016*sin(phase+k*2)
   const rib=t=>q*(.58+.41*smooth(t))+.088*sin(phase+5*t+q)*sin(PI*t)
   const a=beat(.12+.63*abs(q)+(k>0?.08:0))
   const b=Math.min(end,a+duration*(.81-.24*abs(q)))
   const spine=lane(rib,.018,reach),tempo=penTempo(a,b,notes,rate)
   line(inkwork,spine,k%3?light:dark,k===0?2.1:k%3?1.25:1.55,k===0?.94:.81,a,b,k===0?1:abs(k)===3?.5:0,tempo)
   if(k!==0){
    const cut=.38+.21*(.5+.5*cos(phase+k*2))
    const fork=t=>rib(t)+Math.sign(k)*(.11+.055*cos(phase+k))*smooth((t-cut)/(reach-cut))
    // Let a fork start when the main vein reaches the junction.
    const split=(spine.length-1)*(cut-.018)/(reach-.018)
    let full=0,run=0
    for(let h=1;h<spine.length;h++){
     const ds=Math.hypot(spine[h][0]-spine[h-1][0],spine[h][1]-spine[h-1][1])
     full+=ds
     run+=ds*clamp(split-h+1)
    }
    let lo=0,hi=1
    for(let m=0;m<12;m++){
     const u=(lo+hi)/2
     if(tempo(u)*full<run)lo=u
     else hi=u
    }
    line(inkwork,lane(fork,cut,reach,26),dark,1.02,.67,mix(a,b,hi),b)
   }
  }
  // An arched style lies over each fall. Its two lips turn outward
  // and separate into little crests before the broad, ruffled edge.
  if(broad){
   const curl=t=>side*(.74*sin(PI*1.23*t-.63)-.012)
   const lip=t=>side*(.74*sin(PI*1.23*t-.63)-.012-.46*sin(PI*t/.85))
   const a=beat(.44),b=closing?end:Math.min(coda+rate,a+duration*.94)
   const fold=group(g)
   silk(curl,lip,paper,.94,0,.85)
   silk(t=>mix(curl(t),lip(t),.18),lip,light,.33,0,.85)
   line(fold,lane(curl,0,.85),dark,2.06,.87,a,b,1)
   line(fold,lane(lip,.85,0),light,2.72,.92,beat(.65),b+.45*rate)
   line(fold,lane(t=>mix(curl(t),lip(t),.31),0,.83),light,1.32,.97,a,b)
  }
  // Short engravings follow the rolled margin and taper back into the folds.
  for(let k=0;k<(broad?13:8);k++){
   const z=(k+.5)/(broad?13:8)
   const s=z<.5?-1:1
   const t0=.61+.37*sin(PI*z)
   const p=sample(u=>surface(t0-u*(.045+.07*sin(PI*z)),s*(1-.12*u)),0,1,14)
   node(folds,'path',{d:path(p),stroke:dark,'stroke-width':.88,opacity:.49})
  }
  // A quieter reflection of each broad petal starts on the other
  // side of the instrument. Its outward stroke passes the returning one.
  if(broad&&!closing){
   const v0=j===0?start:Math.max(start,v.call.time)
   const v1=v.answer.time>v0?v.answer.time:v0+.44*duration
   const v2=Math.max(v1+.35*rate,starts[id+1])
   const bend=.27+.19*sin(phase)+.08*delta
   const reflect=(u,k)=>polar(80+(limit-88)*sin(.615*PI*u),
    axis+PI+turn*(.14+.75*u-.72*sin(PI*u)+bend*sin(2*PI*u)+k*.29*sin(PI*u)**.81))
   const outgoing=sample(t=>reflect(t,0),0,1,100)
   const incoming=sample(t=>reflect(t,1),1,0,100)
   line(water,incoming,dark,j===0?2.75:1.52,.84,v0,j===0?Math.min(v1+.72*rate,start+1.6*rate):v1+.72*rate,2)
   if(j===0)line(water,sample(t=>reflect(t,.64),0,1,100),light,2.9,.92,first.call.time,start+1.72*rate,2)
   line(water,outgoing,light,2.21,.88,v1,v2+.25*rate,2)
   line(water,sample(t=>reflect(t,.13),0,.96,96),dark,1.08,.74,v1,v2+.3*rate)
  }
  parts.push({start,slot,id,lane,side,light,dark,g:inkwork})
 }
 // Even when the name has more than six phrases, each letter draws its own
 // pair of lines with its own pigment and direction on the active fold.
 for(const {i,call,answer,arc} of voices){
  const part=parts.find(p=>p.id===i)||parts.findLast(p=>p.start<=call.time)||parts[0]
  const handed=arc<0?-1:1
  const z=.48*sin(i*2.4+phrase+arc)
  const tint=digitOf(seq[i])===0?jewelEdge(seq[i]):ink[i]
  const branch=t=>z*(.55+.4*t)+.24*handed*sin(PI*t)
  const back=t=>branch(t)-handed*.25*sin(PI*t)**.68
  line(part.g,part.lane(branch,0,.99),tint,2.65,.9,call.time,answer.time+.22*rate,2)
  line(part.g,part.lane(back,.99,0),edge[i],1.67,.79,answer.time,starts[i+1]+.34*rate,2)
 }
 // Each note of the closing arpeggio carries a long return across a fold.
 // The final one settles into the centre as the piano dies away.
 for(const [i,q] of ripples.entries()){
  const part=parts[[2,4,0,3,5,1,7][i]],s=part.side*(i===6?-1:1)
  const ridge=t=>s*(.36+.58*t+.12*sin(PI*2*t+q.f*.018)*sin(PI*t))
  const a=i%2===0?1:0
  const b=mix(q.time,end,.46+.54*i/Math.max(1,ripples.length-1))
  line(part.g,part.lane(ridge,a,1-a),part.light,3.35,.91,q.time,b,i===0||i===ripples.length-1?3:1)
  line(part.g,part.lane(t=>ridge(t)*.92,a,1-a),part.dark,1.23,.87,q.time,b)
 }
 // Keep the two dotted rows between the flower and the outer rim.
 // Test the full size of the letter halos, including their accent pulse.
 const {duet,times}=plan.idea
 const count=duet?times.length:n
 const dense=count>=19
 const radii=dense?(duet?[301,354.6]:[count>56?306:308,350]):[308,342]
 const rows=radii.map(r=>group(flower,{'data-iris-row':r}))
 const labels=seq.map((e,i)=>{
  const index=duet?times.indexOf(e.t):i
  const theta=2*PI*(index+.5)/count-PI/2
  const [x,y]=polar(duet&&e.v?274:328,theta)
  return {x,y,space:n>12?26.5:e.c.length>1?50:40}
 })
 function clear([x,y]){
  return Math.hypot(x,y+362)>45&&Math.hypot(x,y-362)>20&&
   labels.every(l=>Math.hypot(x-l.x,y-l.y)>l.space)
 }
 // Each of the six main petals leaves two short runs of three balls. Offset the runs into
 // open space so they read as arcs without covering a name or a duet.
 for(const [j,part] of parts.slice(0,6).entries()){
  const centre=[0,3,2,5,4,1][j]*PI/3+PI/12
  const points=angle=>Array.from({length:6},(_,i)=>{
   const row=i%2
   // With many letters, centre the pairs on the gaps between labels.
   const step=2*PI/count
   const gap=Math.round((angle+PI/2)/step)+Math.floor(i/2)-1
   return polar(radii[row],dense?gap*step-PI/2:angle+(i-2.5)*.047)
  })
  let best=[],score=-1
  for(let k=0;k<=40&&score<6;k++){
   const offset=Math.ceil(k/2)*(k%2?-1:1)*.017
   if(dense&&offset!==0&&Math.abs(offset)>.51-3*PI/count)break
   const run=points(centre+offset)
   const open=run.filter(clear).length
   if(open>score){best=run;score=open}
  }
  const next=parts[j+1]?.start??coda
  const accents=hits.filter(e=>e.time>=part.start&&e.time<next)
  best.forEach((pt,i)=>{
   if(!clear(pt))return
   const [cx,cy]=pt
   const index=turn>0?i:5-i
   const at=accents[Math.floor(index*accents.length/6)]?.time??part.start
   const bead=node(rows[i%2],'circle',{...ball,cx,cy,stroke:part.dark,opacity:0})
   animate(at,at+.64*rate,u=>{
    bead.setAttribute('opacity',smooth(clamp(u*5))*(1-.29*smooth(u)))
    bead.setAttribute('fill',part.light)
    bead.setAttribute('fill-opacity',1-.8*smooth(u))
   })
  })
 }
 // Use playback time for reproducible drift on pause, replay and seek.
 const driftStart=hits[0].time
 const driftClock=penTempo(driftStart,end,notes,rate)
 pens.sort((a,b)=>b.priority-a.priority||b.a-a.a)
 paths.rosePen={list:[{alpha:1}],paint(t){
  const dial=svg.querySelector('.dialName')
  if(dial&&!dial.hasAttribute('data-iris-centre')){
   dial.setAttribute('transform','translate(540 210) scale(.50)')
   dial.setAttribute('data-iris-centre','')
  }
  const travel=driftClock(clamp((t-driftStart)/(end-driftStart)))
  bloom.setAttribute('transform','rotate('+(turn*9*smooth(travel))+')')
  for(const job of jobs)job(t)
  // Every visible ball stays attached to its stroke, even on reverse seeks.
  const active=[]
  for(const job of pens){
   if(t<job.a||t>=job.b)continue
   const p=job.point()
   const space=active.reduce((d,q)=>Math.min(d,Math.hypot(p.x-q.x,p.y-q.y)),Infinity)
   if(space<15)continue
   const tip=tips[active.length]
   const fade=clamp(Math.min(t-job.a,job.b-t)/(.068*rate))
   tip.setAttribute('opacity',fade*clamp((space-15)/9))
   tip.setAttribute('cx',p.x);tip.setAttribute('cy',p.y)
   tip.setAttribute('stroke',job.color);tip.setAttribute('visibility','visible')
   active.push(p)
   if(active.length===tips.length)break
  }
  for(let i=active.length;i<tips.length;i++)tips[i].setAttribute('visibility','hidden')
 }}
}


// Only the approved seven-letter performance uses the original video soundtrack.
// All other entries use the piano score calculated above.
let cached
async function master(){
 if(!cached)cached=(async()=>{
  const res=await fetch('/harmony/debussy-joaquin.m4a?v=1a6593ff')
  if(!res.ok)throw Error('Could not load the Debussy recording.')
  const bytes=await res.arrayBuffer()
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
  if(digest!=='1a6593ff0edd75da0391373ffe7b08c6283da02e8fc984f0a3e50780ec04d791')throw Error('Incomplete recording. Please retry.')
  const file=new File([bytes],'debussy-joaquin.m4a',{type:'audio/mp4'})
  const ctx=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000)
  const decoded=await ctx.decodeAudioData(bytes)
  const l=decoded.getChannelData(0),r=decoded.getChannelData(1)
  const pcm=l.map((x,i)=>(x+r[i])*.5)
  return {file:()=>file,pcm:()=>pcm}
 })().catch(e=>{cached=null;throw e})
 return cached
}
return {score:lilyScore,draw:waterIris,master}
})()

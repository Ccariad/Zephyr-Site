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

function waterLily(svg,plan,paths){
 const a=plan.lily,scale=a.rate
 const node=(tag,attrs,parent)=>{const x=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);parent.append(x);return x}
 const paper=node('g',{transform:'translate(340 10) scale(.5)',fill:'none','stroke-linecap':'round',id:'waterLily'},$('melody'))
 const guides=node('g',{transform:'translate(340 10) scale(.5)'},$('melody'))
 const jobs=[],ink=seq.map(drawingInk)
 const curve=u=>u*u*(3-2*u)
 const layers=Array.from({length:5},()=>node('g',{},paper))
 const notes=plan.events, defs=node('defs',{},paper)
 const {sin,cos,PI}=Math
 const seed=a.tags.reduce((s,v,i)=>(s*31+v*(i+1))%65521,7)
 let state=seed
 const random=()=>((state=state*16807%2147483647)/2147483647)
 const t0=notes[0].time,end=plan.end
 const add=(start,span,paint)=>{
  let last
  jobs.push(t=>{
   const u=clamp((t-start)/span)
   if(last!==u)paint(u)
   last=u
  })
 }
 const tipJobs=[]
 function line(g,d,color,w,alpha,start,span,pen){
  const path=node('path',{d,stroke:color,'stroke-width':w,opacity:alpha,pathLength:1,'stroke-dasharray':'1 1','data-start':start},g)
  const len=pen?path.getTotalLength():0
  let progress=0
  add(start,span,u=>{
   progress=u*(1.32-.32*u)
   path.style.visibility=u?'visible':'hidden'
   path.style.strokeDashoffset=1-progress
  })
  if(pen)tipJobs.push({start,stop:start+span,color,point:()=>{const pt=path.getPointAtLength(progress*len);return g.motion?pt.matrixTransform(g.motion.matrix):pt}})
 }
 // Three upright standards and three broad, ruffled falls share one throat.
 paper.dataset.blooms=1
 const root=400+15*sin(seed),base=394+9*cos(seed),phase=seed*.17
 const dark=i=>shadeNote(inkFor(seq[i]),.66)
 const beats=notes.filter((q,i)=>!i||q.time>notes[i-1].time+.035*scale)
 const entries=[t0]
 for(const u of [.16,.32,.49,.68]){
  const target=t0+u*(plan.coda-t0)
  const row=beats.filter(q=>q.time>entries.at(-1)&&q.time<plan.coda)
  entries.push(row.length?row.reduce((a,b)=>Math.abs(a.time-target)<Math.abs(b.time-target)?a:b).time:target)
 }
 entries.push(plan.coda,end)
 const stem='M'+root+' '+base+' q-20 95 11 231'
 line(layers[0],stem,dark(0),6,.84,t0,1.8*scale,false)
 line(layers[0],stem,ink[0],3,.94,t0,1.8*scale,false)
 // Reflections break into short brush strokes on the bass.
 for(const [i,q] of notes.filter(q=>q.f<230||q.role==='ripple').entries()){
  const x=root+150*(random()-.5),y=615+random()*50,w=28+random()*64
  const d='M'+(x-w/2)+' '+y+' q'+w*.27+' -4 '+w*.56+' 0 t'+w*.44+' 0'
  const r=node('path',{d,stroke:ink[q.owner],'stroke-width':1+random()*4},layers[0])
  add(q.time,Math.min(end-q.time,q.d,2.6*scale),u=>{
   r.setAttribute('opacity',.5*sin(PI*u)**2+(i%4===0?.19*u:0))
   r.setAttribute('transform','translate('+((i%2?1:-1)*21*curve(u))+' '+(7*u)+')')
  })
 }
 const form=[[-155,-202,54,-48],[161,-184,55,48],[-12,-185,57,22],
  [-250,63,87,71],[241,86,89,-68],[25,201,111,31]]
 for(const [i,[dx,dy,width,bow]] of form.entries()){
  const at=entries[i],until=entries[i+1],span=until-at
  const strikes=notes.filter(q=>q.time>=at&&q.time<until)
  const q=strikes.find(q=>q.role==='call'||q.role==='answer')||strikes.at(-1)||notes.at(-1)
  const owner=q.owner,color=ink[owner],edge=dark(owner),fall=i>=3
  const g=node('g',{'data-letter':owner,'data-iris':i},layers[fall?2:1])
  const angle=phase+a.tags[owner]+i*1.31
  const x=dx+12*sin(angle),y=dy+10*Math.tanh(Math.log2(410/q.f))
  const length=Math.hypot(x,y),nx=-y/length,ny=x/length
  const wide=width*(.9+.15*clamp(q.level)),bend=bow+11*cos(angle)
  // A shared curved surface keeps every engraved vein inside its own blade.
  function pt(t,v){
   const fan=Math.sin(PI*t**(fall?1.65:1.2)*(fall?.89:.96))**(fall?.52:.74)
   const ripple=t**3*(6*sin(10*v+angle+4*t)+3*cos(18*v+angle))
   const reach=t+(ripple-(fall?32:18)*v*v*t**3)/length
   const cross=bend*sin(PI*t)+wide*fan*v*(1+.055*sin(15*t+v+angle))
   return [root+x*reach+nx*cross,base+y*reach+ny*cross].map(z=>z.toFixed(2)).join(' ')
  }
  function trace(v,finish=1,from=0){
   const points=[]
   for(let k=0;k<=72;k++){
    const t=from+(finish-from)*k/72
    points.push(pt(t,v*(.52+.48*curve(t))))
   }
   return points
  }
  const left=trace(-1),right=trace(1)
  for(let k=1;k<=40;k++){left.push(pt(1,-1+k/40));right.push(pt(1,1-k/40))}
  const outline='M'+left.join(' L')+' L'+right.slice().reverse().join(' L')+'Z'
  const id='irisWash'+i,grad=node('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:root,y1:base,x2:root+x,y2:base+y},defs)
  for(const [offset,c,opacity] of [[0,edge,.78],[.24,color,.59],[.58,color,.23],[.83,'white',.48],[1,color,.63]])
   node('stop',{offset,'stop-color':c,'stop-opacity':opacity},grad)
  const wash=node('g',{},g)
  node('path',{d:outline,fill:'#fafcff',opacity:.91},wash)
  node('path',{d:outline,fill:'url(#'+id+')'},wash)
  const duration=Math.min(span*.77,2.35*scale)
  add(at+duration*.32,duration*.68,u=>wash.setAttribute('opacity',curve(u)))
  const joint=svg.createSVGTransform()
  g.transform.baseVal.appendItem(joint);g.motion=joint
  const motion=notes.filter(r=>r.time>=at&&(r.owner===owner||r.f<220))
  jobs.push(t=>{
   let tilt=(i%2?1:-1)*(fall?12:8)*(1-curve(clamp((t-at)/duration)))
   for(let j=motion.findLastIndex(r=>r.time<=t);j>=0;j--){
    const r=motion[j],u=(t-r.time)/(1.34*scale)
    if(u>=1)break
    tilt+=2.7*sin(PI*u)**2*r.level*sin(angle+r.f)*clamp((end-t)/scale)
   }
   joint.setRotate(tilt,root,base)
  })
  line(g,'M'+left.join(' L'),edge,3.2,.98,at,duration,true)
  line(g,'M'+right.join(' L'),edge,2.65,.95,at,duration*1.12,true)
  const veins=fall?[0,-.43,.43,-.76,.76,-.21,.21,-.6,.6]:[0,-.37,.37,-.7,.7]
  const attacks=strikes.filter(r=>r.time>at+.04*scale)
  let prev=at
  for(const [j,v] of veins.entries()){
   const target=at+span*(.09+.69*j/veins.length)
   const hit=attacks.find(r=>r.time>=Math.max(prev+.045*scale,target-.08*scale)&&r.time<=Math.min(target+.12*scale,at+.82*span))
   const start=hit?.time??Math.max(target,prev+.01*scale)
   prev=start
   const stop=j===veins.length-1?until:Math.min(until,start+Math.min(1.65*scale,.46*span))
   const d='M'+trace(v,.97-.13*Math.abs(v)+.02*sin(j+angle),.035).join(' L')
   line(g,d,j===0?edge:dark(hit?.owner??owner),j===0?3.4:j<5?2.25:1.55,j<5?.94:.8,start,stop-start,true)
  }
  if(fall){
   const flash='M'+trace(-.19,.55,.05).join(' L')+' L'+trace(.19,.55,.05).reverse().join(' L')+'Z'
   const signal=node('path',{d:flash,fill:'white'},wash)
   signal.setAttribute('opacity',.75)
  }
 }
 const pens=Array.from({length:4},()=>node('circle',{r:5.1,stroke:'white','stroke-width':1.6},guides))
 paths.rosePen={list:[{alpha:1}],paint(t){
  const label=svg.querySelector('.dialName')
  if(label&&!label.hasAttribute('data-garden')){
   label.setAttribute('data-garden','')
   label.setAttribute('transform','translate(540 68) scale(.30)')
  }
  for(const job of jobs)job(t)
  const centers=[]
  let count=0
  for(const job of tipJobs){
   if(t<job.start||t>=job.stop)continue
   const pt=job.point()
   if(centers.some(q=>Math.hypot(pt.x-q.x,pt.y-q.y)<17))continue
   centers.push(pt)
   const pen=pens[count++]
   pen.setAttribute('cx',pt.x);pen.setAttribute('cy',pt.y)
   pen.setAttribute('fill',job.color);pen.setAttribute('visibility','visible')
   if(count===pens.length)break
  }
  for(;count<pens.length;count++)pens[count].setAttribute('visibility','hidden')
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
return {score:lilyScore,draw:waterLily,master}
})()

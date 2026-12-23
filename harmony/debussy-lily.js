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
 const a=plan.lily,n=a.tags.length,st=a.starts,scale=a.rate
 const node=(tag,attrs,parent)=>{const x=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);parent.append(x);return x}
 const paper=node('g',{transform:'translate(340 10) scale(.5)',fill:'none','stroke-linecap':'round',id:'waterLily'},$('melody'))
 const guides=node('g',{transform:'translate(340 10) scale(.5)'},$('melody'))
 const jobs=[],tracks=[],ink=seq.map(drawingInk)
 const pi=Math.PI,rad=pi/180,curve=u=>u*u*(3-2*u)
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
 // Divide the treble into phrases, retaining a call for each letter even
 // when that voice sits below the middle of the accompaniment.
 const body=notes.filter(q=>q.time<plan.coda)
 const median=body.map(q=>q.f).sort((a,b)=>a-b)[Math.floor(body.length/2)]
 const high=body.filter(q=>q.f>=median||q.role==='call'||q.role==='answer')
 const turns=high.filter((q,i)=>i&&i+1<high.length&&q.f>high[i-1].f&&q.f>=high[i+1].f)
 const count=Math.min(high.length,5,Math.max(1,Math.round(Math.sqrt(turns.length))))
 const flowers=[],petals=[]
 const mean=(arr,fn)=>arr.reduce((v,q)=>v+fn(q),0)/arr.length
 const drift=high[0].f<=high.at(-1).f?1:-1
 for(let id=0;id<count;id++){
  const row=high.slice(Math.floor(id*high.length/count),Math.floor((id+1)*high.length/count))
  const spread=Math.log2(Math.max(...row.map(q=>q.f))/Math.min(...row.map(q=>q.f)))
  const energy=mean(row,q=>q.level)
  const rise=Math.tanh(Math.log2(row.at(-1).f/row[0].f))
  const pitch=Math.tanh(mean(row,q=>Math.log2(q.f/median)))
  const power=clamp(energy*1.4+.17*spread)
  const w=(id===0?150:55)+power*(id===0?72:89)
  const h=(id===0?142:75)+64*power+pitch*21
  const targetX=400+drift*(id===0?128:250)*Math.tanh(rise-pitch-.25)
  const targetY=438-128*pitch+104*(id/count)
  // Pack the note-selected sites inside the orbit, leaving the title clear.
  let best=null
  for(let shrink=1;shrink>.36;shrink-=.08){
   const W=w*shrink,H=h*shrink
   for(let x=118;x<=682;x+=14)for(let y=284;y<=640;y+=14){
    if(y-H<217&&Math.abs(x-400)<W+62)continue
    if(Math.hypot(Math.abs(x-400)+W*1.07,Math.abs(y-400))>325||
       Math.hypot(Math.abs(x-400)+W*.54,Math.abs(y-H-400))>315)continue
    if(flowers.some(f=>Math.hypot((x-f.x)/(W+f.w+16),(y-H*.43-f.y+f.h*.43)/((H+f.h)*.56+16))<1))continue
    const cost=Math.hypot(x-targetX,y-targetY)+490*(1-shrink)
    if(!best||cost<best.cost)best={x,y,w:W,h:H,cost}
   }
  }
  if(!best){flowers.at(-1).row.push(...row);continue}
  flowers.push({...best,row,lean:rise*.16,open:clamp(.15+.31*spread),count:Math.max(row.length>24?Math.ceil(row.length/4):0,Math.round(8+best.w/17))})
 }
 paper.dataset.blooms=flowers.length
 const pool=layers[0]
 // Every low note pushes a wave away from its own flower. Long tones
 // leave horizontal fragments of the petal color below the waterline.
 for(const q of notes){
  const f=flowers.findLast(f=>f.row[0].time<=q.time)||flowers[0]
  const color=ink[q.owner],sustain=Math.min(end-q.time,Math.max(.32,q.d))
  if(q.f<median||q.role==='ripple'||q===notes[0]){
   const wave=node('g',{stroke:color},pool)
   const width=Math.min(320-Math.abs(f.x-400),f.w+42+q.level*128)
   for(let j=0;j<3;j++)node('ellipse',{cx:0,cy:0,rx:width-j*8,ry:width*(.23-j*.02),'stroke-width':2.5-j*.53,'stroke-dasharray':'86 9 32 6 54 21',opacity:1-j*.26},wave)
   add(q.time,Math.min(end-q.time,1.5*scale+sustain),u=>{
    wave.setAttribute('transform','translate('+f.x+' '+(f.y+7+u*13)+') scale('+(.12+.88*u*(2-u))+')')
    wave.setAttribute('opacity',sin(PI*u)*(.23+.57*q.level)+(q.role==='ripple'?.17*u:0))
   })
  }
  const glimmer=node('g',{stroke:color},pool)
  const depth=Math.min(706-f.y,35+50*sustain/scale)
  const origin=f.x+f.w*.83*Math.tanh(Math.log2(q.f/median))
  for(let k=0;k<Math.min(21,4+5*sustain/scale);k++){
   const v=random(),y=f.y+6+depth*v
   const extent=Math.sqrt(Math.max(0,335**2-(y-400)**2))
   const x=400+Math.sign(origin-400)*Math.min(extent*.8,Math.abs(origin-400))+(random()-.5)*48
   const l=7+random()*Math.min(f.w*.46,63)
   node('path',{d:'M'+(x-l/2)+' '+y+'q'+l*.42+' '+(random()*7-3.5)+' '+l+' '+(random()*4-2),'stroke-width':1+random()*7,opacity:(.14+.47*random())*(1-.66*v)},glimmer)
  }
  add(q.time,sustain,u=>{
   glimmer.setAttribute('opacity',curve(clamp(6*u))*(.38+.57*sin(PI*u)))
   glimmer.setAttribute('transform','translate('+((1-u)*18*sin(PI*2*u))+' '+(u*7)+')')
  })
 }
 for(const [id,f] of flowers.entries()){
  const base=node('g',{},pool)
  for(let k=0;k<4;k++){
   node('ellipse',{cx:f.x,cy:f.y+6+k*4,rx:f.w*(.83+k*.11),ry:9+6*k,stroke:ink[(k+id)%n],'stroke-width':k?1.5:3,opacity:.52,'stroke-dasharray':'71 8 13 4 30 8'},base)
  }
  add(f.row[0].time,1.3*scale,u=>base.setAttribute('opacity',curve(u)))
  for(let j=0;j<f.count;j++){
   const first=Math.floor(j*f.row.length/f.count)
   const q=f.row[first],owner=q.owner,tier=j%3
   const next=Math.max(first+1,Math.floor((j+1)*f.row.length/f.count))
   const at=q.time,until=f.row[next]?.time??flowers[id+1]?.row[0].time??plan.coda
   const strikes=f.row.slice(first,next)
   const z=(Math.floor(j/3)+.45+.13*tier)/(Math.ceil((f.count-tier)/3))
   const side=(2*z-1)*(.965+.035*sin(a.tags[owner]+j))
   const seedNote=q
   const lift=.94+.07*sin(seedNote.f*.061+j)+.04*random()
   const height=f.h*lift*(.965+.035*cos(a.tags[owner]))*(1-.29*tier)*(1-(.28+.49*f.open)*side**2)
   const dx=f.w*side*(1+.11*tier)+height*f.lean
   const len=Math.hypot(dx,height)
   const width=Math.min(f.h*.38,f.w*.55)*(.86+.24*random())
   const rootX=f.x+side*f.w*.04,rootY=f.y-5*side**2
   const pt=(t,k)=>{
    const b=width*k,bulge=sin(PI*t)
    return (rootX+dx*t+b*height/len+side*width*.27*bulge).toFixed(2)+' '+(rootY-height*t+b*dx/len+Math.abs(side)*width*.12*bulge).toFixed(2)
   }
   petals.push({id,owner,tier,pt,dy:-height,index:petals.length,rootX,rootY,side,j,at,until,strikes})
  }
 }
 for(const p of petals.sort((a,b)=>a.tier-b.tier||a.dy-b.dy)){
  const {owner,pt,tier,index,at,strikes}=p
  const color=ink[owner],edge=inkFor(seq[owner])
  const g=node('g',{'data-letter':owner},layers[1+tier])
  // Rotate each blade about its own base. Local notes modulate its opening.
  const joint=svg.createSVGTransform()
  g.transform.baseVal.appendItem(joint)
  g.motion=joint
  const motion=notes.filter(q=>q.time>=at&&(q.owner===owner||q.f<220))
  const opening=(p.side*24+5*sin(index*4))*(.6+flowers[p.id].open*.52)
  let old
  jobs.push(t=>{
   if(t<at&&old===undefined)return
   let tilt=-opening*(1-curve(clamp((t-at)/Math.max(.4,Math.min(2.5*scale,p.until-at)))))
   if(t>=at&&t<end){
    for(let i=motion.findLastIndex(q=>q.time<=t);i>=0;i--){
     const q=motion[i],v=(t-q.time)/(scale*(.94+.12*(index%6)))
     if(v>=1)break
     tilt+=sin(PI*v)**2*(q.owner===owner?7:2)*q.level*sin(index*1.73+q.f)
    }
    tilt*=clamp((end-t)/scale)
   }
   if(old!==tilt)joint.setRotate(tilt,p.rootX,p.rootY)
   old=tilt
  })
  const C=(a,b,c,d,e,f)=>' C'+pt(a,b)+' '+pt(c,d)+' '+pt(e,f)
  const root='M'+pt(0,0)
  const left=root+C(.18,-.34,.38,-1.08,.68,-.56)+C(.86,-.32,.99,-.26,1,0)
  const right=root+C(.21,.54,.48,.93,.75,.39)+C(.88,.23,.99,.23,1,0)
  const outline=left+C(.99,.23,.88,.23,.75,.39)+C(.48,.93,.21,.54,0,0)+'Z'
  const id='lilyWash'+index
  const [x1,y1]=pt(0,0).split(' '),[x2,y2]=pt(1,0).split(' ')
  const grad=node('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1,y1,x2,y2},defs)
  for(const [offset,c,opacity] of [[0,edge,.82],[.23,color,.79],[.57,color,.38],[.84,'white',.75],[1,color,.69]])
   node('stop',{offset,'stop-color':c,'stop-opacity':opacity},grad)
  const fill=node('g',{},g)
  node('path',{d:outline,fill:'#fafcff',opacity:.93},fill)
  node('path',{d:outline,fill:'url(#'+id+')'},fill)
  node('path',{d:left+C(.76,-.09,.66,-.39,.44,-.31)+C(.2,-.21,.1,-.07,0,0)+'Z',fill:color,opacity:.29},fill)
  node('path',{d:root+C(.48,.44,.77,.35,1,0)+C(.72,.21,.5,.01,0,0)+'Z',fill:'white',opacity:.65},fill)
  const duration=Math.max(.14,Math.min(1.36*scale,(p.until-at)*.9))
  add(at+duration*.32,duration*.68,u=>fill.setAttribute('opacity',curve(u)))
  line(g,left,edge,2.05,.95,at,duration,true)
  line(g,right,color,2.45,.99,at,duration*1.09,false)
  for(let k=-7;k<=7;k++){
   const h=k/7,tip=.96-.24*Math.abs(h)
   const q=strikes[Math.floor((k+7)*strikes.length/15)]
   const start=q?.time??at
   const d=root+C(.18,h*.24,.37,h*.69,.56,h*.56)+C(.68,h*.49,.72,h*.32,tip,h*.19)
   line(g,d,k===0?'white':edge,k===0?2.4:k%3?.76:1.16,k===0?.94:.46,start,Math.min(1.04*scale,Math.max(.16,p.until-start)),k===-6||k===-2||k===3||k===6)
  }
 }
 const last=notes.filter(q=>q.time>=plan.coda)
 for(let i=0;i<24;i++){
  const q=last[Math.floor(i*last.length/24)]||notes.at(-1)
  const f=flowers[i%flowers.length],x=f.x-40+random()*80,y=f.y+15+random()*24
  line(layers[4],'M'+x+' '+y+' q'+(i%2?25:-25)+' 4 '+(i%2?53:-53)+' 0',ink[q.owner],2,.66,q.time,Math.min(end-q.time,.84*scale),i%4===0)
 }
 const pens=Array.from({length:4},()=>node('circle',{r:5.1,stroke:'white','stroke-width':1.6},guides))
 paths.rosePen={list:[{alpha:1}],paint(t){
  const label=svg.querySelector('.dialName')
  if(label&&!label.hasAttribute('data-garden')){
   label.setAttribute('data-garden','')
   label.setAttribute('transform','translate(540 92) scale(.43)')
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
  if(!res.ok)throw Error('Could not load the water lily recording.')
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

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
 const {starts,rate}=plan.lily,notes=plan.events,n=seq.length
 const {sin,cos,PI,abs,log2,hypot}=Math, end=plan.end
 const ns=svg.namespaceURI
 const node=(tag,props,parent)=>{
  const el=document.createElementNS(ns,tag)
  for(const [k,v] of Object.entries(props))el.setAttribute(k,v)
  parent.append(el)
  return el
 }
 const group=(parent,props={})=>node('g',props,parent)
 const paper=group($('melody'),{id:'waterLily',transform:'translate(540 210) scale(.5)',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})
 const defs=node('defs',{},paper), garden=group(paper)
 const water=group(garden),back=group(garden),stalks=group(garden),leaves=group(garden),flowers=group(garden),guides=group(garden)
 const ink=seq.map(drawingInk),dark=seq.map(e=>shadeNote(inkFor(e),.67))
 const white='#fafcff',list=[],tips=[],motions=new WeakMap()
 const ease=u=>u*u*(3-2*u)
 const plus=([x,y],[a,b])=>[x+a,y+b]
 const mix=(a,b,u)=>a+(b-a)*u
 const pts=(f,a=0,b=1,count=38)=>Array.from({length:count+1},(_,j)=>f(mix(a,b,j/count)))
 let radius=0,top=0
 const path=arr=>{
  for(const [x,y] of arr){
   radius=Math.max(radius,hypot(x,y))
   if(abs(x)<90)top=Math.max(top,-y)
  }
  return 'M'+arr.map(p=>p.map(x=>+x.toFixed(2)).join(' ')).join('L')
 }
 const boundary=(u,v)=>path(u.concat(v.slice().reverse()))+'Z'
 const ribbon=(g,u,v,fill,opacity)=>node('path',{d:boundary(u,v),fill,opacity},g)
 const shape=(g,d,color,w,alpha)=>node('path',{d,stroke:color,'stroke-width':w,opacity:alpha},g)
 let serial=0
 function gradient(a,b,stops){
  const id='irisTint'+serial++
  const grad=node('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:a[0],y1:a[1],x2:b[0],y2:b[1]},defs)
  for(const [offset,c,opacity] of stops)node('stop',{offset,'stop-color':c,'stop-opacity':opacity},grad)
  return 'url(#'+id+')'
 }
 // All clocks are functions of player time, including reverse seeks and replay.
 function animate(start,span,paint){
  let last
  span=Math.max(.001,Math.min(span,end-start))
  list.push(t=>{
   const u=clamp((t-start)/span)
   if(last!==u){paint(u);last=u}
  })
 }
 function tint(g,at,span,alpha=1){
  g.setAttribute('opacity',0)
  animate(at,span,u=>g.setAttribute('opacity',alpha*ease(u)))
 }
 function stroke(g,d,c,w,alpha,at,span,pen=false){
  const line=shape(g,d,c,w,alpha)
  line.setAttribute('pathLength',1)
  line.setAttribute('stroke-dasharray','1 1')
  line.setAttribute('data-start',at)
  line.style.visibility='hidden'
  let f=0
  animate(at,span,u=>{
   f=u*(1.22-.22*u)
   line.style.visibility=u?'visible':'hidden'
   line.style.strokeDashoffset=1-f
  })
  if(pen){
   let len
   tips.push({at,stop:at+span,c,get(){
    len??=line.getTotalLength()
    const p=line.getPointAtLength(f*len)
    const frame=motions.get(g)
    return frame?frame(p):[p.x,p.y]
   }})
  }
  return line
 }
 // Phrase dates, register, return intervals and changing dynamics supply the layout.
 const voices=seq.map((e,i)=>{
  const events=notes.filter(q=>q.owner===i&&q.role!=='ripple')
  const a=events.find(q=>q.role==='call'),b=events.find(q=>q.role==='answer')
  return {i,a,b,events,arc:log2(b.f/a.f),dur:(starts[i+1]-starts[i])/rate}
 })
 const pitchRise=voices.reduce((v,q)=>v+Math.max(0,q.arc),0)
 const descent=voices.reduce((v,q)=>v+Math.max(0,-q.arc),0)
 const span=voices.reduce((s,q)=>s+q.dur,0)
 const change=voices.reduce((s,q,i)=>s+(i?abs(log2(q.a.f/voices[i-1].b.f)):0),0)
 const first=voices[0],last=voices[n-1],crest=voices.reduce((a,b)=>a.b.level>b.b.level?a:b)
 const spread=clamp((pitchRise*1.8+change*.33)/Math.max(1,n)*2.25)
 const down=descent/(pitchRise+descent||1)
 const reach=clamp((Math.max(...voices.map(q=>Math.max(q.a.f,q.b.f)))-400)/600)
 const echo=voices.find((q,i)=>i>=3&&i<n-1&&abs(q.arc)>.34&&voices.slice(0,i-2).some(p=>p.a.f===q.a.f&&p.b.f===q.b.f&&p.arc!==0))
 const unison=voices.find((q,i)=>i>0&&i<n-1&&abs(q.arc)>.32&&q.a.f===voices[i-1].a.f&&q.b.f===voices[i-1].b.f)
 const pair=n>3&&echo&&pitchRise>0
 const bud=!pair&&n>=3&&unison
 const small=n===1
 const sign=first.arc<0?1:-1
 const turn=clamp(.5+.5*log2(last.b.f/first.a.f))
 const slant=sin(3.1*first.arc+1.7*last.arc+log2(crest.a.f/first.a.f)+change*.61)
 const side=bud?-sign:sign
 const origin=[-(pair?66:bud?48:small?38:26)*side+16*slant,small?-30:-(pair?85:bud?76:52)-20*reach+12*turn]
 const base=[origin[0]*.23+20*slant,218+10*turn]
 const factor=small?.83:pair?.83:bud?.91:.92+reach*.12
 const branch=pair?[side*132,58+15*turn]:bud?[side*160,73-28*spread]:null
 paper.dataset.blooms=pair?'2':'1'
 paper.dataset.buds=bud?'1':'0'
 // A phrase can own a complete feature or leave a finer mark inside a later fold.
 const sound=notes.filter(q=>q.role!=='ripple')
 
 function atBeat(target,beats=notes){
  return beats.reduce((a,b)=>abs(a.time-target)<abs(b.time-target)?a:b).time
 }
 function during(q,u){
  return atBeat(starts[q.i]+u*q.dur*rate,q.events)
 }
 const choose=u=>voices[Math.min(n-1,Math.floor(u*n))]
 const after=(at,d)=>Math.min(end-at,d*rate)
 // Stems and blades taper toward their tips. Both edges share the midrib.
 function blade(g,from,to,bow,width,q,time,duration,stem=false){
  const [x,y]=from,dx=to[0]-x,dy=to[1]-y,len=hypot(dx,dy)
  const c=ink[q.i],edge=dark[q.i]
  const offset=(t,v)=>{
   const fan=stem?1-.48*t:(.24+.76*sin(PI*t**.89))*(1-t**4)
   const h=bow*sin(PI*t)*(.66+.7*t)+v*width*fan+(!stem?.38*width*sin(2*PI*t):0)
   return [x+t*dx-h*dy/len,y+t*dy+h*dx/len]
  }
  const left=pts(t=>offset(t,-1)),right=pts(t=>offset(t,1))
  const layer=group(g,{'data-letter':q.i,'data-part':stem?'stem':'blade'})
  const body=group(layer)
  const paint=gradient(from,to,[[0,edge,.42],[.29,c,.25],[.7,c,.49],[1,white,.42]])
  ribbon(body,left,right,white,.94);ribbon(body,left,right,paint,1)
  ribbon(body,pts(t=>offset(t,-.94)),pts(t=>offset(t,-.08)),c,stem?.65:.32)
  shape(body,path(pts(t=>offset(t,.13))),white,stem?1.5:2,.92)
  tint(body,time+duration*.41,duration*.64)
  stroke(layer,path(left),edge,stem?2.1:2.45,.97,time,duration,true)
  stroke(layer,path(right),edge,1.48,.88,time,duration*1.12)
  if(!stem){
   for(const [j,v] of [0,-.57,.58].entries()){
    const d=path(pts(t=>offset(t,v),.03,.97-.07*j))
    stroke(layer,d,edge,j?.9:1.65,j?.6:.9,atBeat(time+duration*(.12+.16*j)),duration*(1-.14*j),!j)
   }
  }
 }
 const stemTime=notes[0].time
 blade(stalks,base,origin,21*slant+8*sign,5.2,first,stemTime,after(stemTime,Math.min(2,span*.3)),true)
 const bladeCount=small?1:n===2?2:pair||bud?3:down>.9?4:3
 const bends=[-side,side,pair||bud||down>.9?-side:slant>0?1:-1,side]
 for(let i=0;i<bladeCount;i++){
  const s=bends[i],q=choose([.14,.41,.9,.72][i]),inside=i>1,short=(pair||bud)&&s===side
  const length=clamp(.44+(q.dur-span/n)*.28-q.arc*.23+q.b.level*.19)
  const x=s*(inside?86+76*length:short?237:small?171:244+17*length)
  const y=inside?135-81*length:short?(pair?131:72)-72*length:small?-120:105-(down>.92?285:217)*length-26*s*slant
  const from=plus(base,[s*(5+2*i),i])
  const t=during(q,i===0?.23:.1)
  blade(inside?leaves:back,from,[x,y],s*(inside?-12-22*length:short?30:29+length*27),inside?8.4:12+5*length,q,t,after(t,Math.min(q.dur*.96,3.6)))
 }
 if(branch){
  const q=pair?echo:unison
  const start=starts[q.i]
  blade(stalks,plus(base,[side*6,0]),branch,-side*22,3.9,q,start,after(start,1.55),true)
 }
 // A petal is one curved sheet. Inset veins, hatching and glints are clipped
 // against its own ruffled contour, even on the tightest turns.
 function petal(parent,o,q,dx,dy,bend,width,kind,at,stop,unit,phase){
  const fall=kind==='fall',closed=kind==='bud',mini=unit<.7
  const c=ink[q.i],edge=dark[q.i],length=hypot(dx,dy)
  const [x,y]=o
  const strength=fall?1:closed?.13:.5
  const g=group(parent,{'data-iris':serial,'data-letter':q.i,'data-part':kind})
  const surface=(t,v)=>{
   const w=sin(PI*t**(fall?1.65:closed?1:1.22))
   const fan=Math.max(0,w)**(fall?.46:closed?.88:.71)
   const crimp=sin(phase+12*t+2*v)+.48*cos(23*t+phase+3*v)
   const flounce=sin(phase+22*t+v*3)+.52*sin(40*t-5*v+phase)
   const ruffle=sin(phase+v*fan*8+3*t)+.47*cos(v*fan*17-3*t+phase)
   const h=sin(PI*t)*bend+width*fan*(v*(1+.066*strength*crimp)+.077*strength*flounce*t*t*v*v+.085*sin(phase+5*t))
   const along=length*t+strength*unit*(8.2*ruffle*t**5+4.5*flounce*v*v*w*t*t+5*crimp*sin(PI*t)*v)
   return [x+(dx*along-dy*h)/length,y+(dy*along+dx*h)/length]
  }
  const trace=(v,a=0,b=1,m=48)=>pts(t=>surface(t,typeof v==='function'?v(t):v),a,b,m)
  const edgeLine=v=>pts(t=>surface(1-(1-t)**1.8,v),0,1,98)
  const l=edgeLine(-1),r=edgeLine(1),outline=boundary(l,r)
  const clip='irisClip'+serial++
  node('path',{d:outline},node('clipPath',{id:clip},defs))
  const wash=group(g),details=group(g,{'clip-path':'url(#'+clip+')'})
  const paint=gradient(o,plus(o,[dx,dy]),[[0,edge,.89],[.19,c,.68],[.42,c,.37],[.72,c,.13],[.89,white,.38],[1,c,.57]])
  node('path',{d:outline,fill:white,opacity:.98},wash)
  node('path',{d:outline,fill:paint},wash)
  const total=stop-at, dur=Math.min(total*.83,(mini?1.64:2.82)*rate)
  // The petal gradually opens toward its final angle. Each new call or answer
  // gives the nearest voice a small lift. Pens follow the rotated paths.
  const sideOfStem=dx<0?-1:1
  const pulse=notes.filter(e=>e.time>=at&&(e.role!=='echo'||e.owner===q.i))
  let angle=0
  const follow=p=>{
   const u=p.x-x,v=p.y-y
   return [x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle)]
  }
  motions.set(g,follow);motions.set(details,follow)
  list.push(t=>{
   if(t<at)return
   let tilt=(fall?6:4)*(1-ease(clamp((t-at)/dur)))
   for(let j=pulse.findLastIndex(e=>e.time<=t);j>=0;j--){
    const e=pulse[j],u=(t-e.time)/(1.5*rate)
    if(u>=1)break
    const weight=e.owner===q.i?1.7:.56
    tilt+=weight*e.level*sin(PI*u)**2*sin(phase+log2(e.f)*3.2)
   }
   const next=-sideOfStem*tilt*PI/180
   if(abs(next-angle)<.00002&&next!==0)return
   if(next===angle)return
   angle=next
   g.setAttribute('transform','rotate('+(angle*180/PI)+' '+x+' '+y+')')
  })
  tint(wash,at+.31*dur,.71*dur)
  const folds=group(details)
  tint(folds,at+.44*dur,dur*.65)
  const side=bend>0?1:-1
  // White glints and narrow shadows turn at the same crease as the ink.
  ribbon(folds,trace(side),trace(t=>side*(.67+.29*sin(3*t+phase))),edge,.13)
  ribbon(folds,trace(-side),trace(t=>-side*(.81+.16*cos(9*t+phase))),c,.36)
  ribbon(folds,trace(t=>side*(.56+.13*sin(5*t+phase))),trace(t=>side*(.42+.16*sin(5*t+phase))),white,.55)
  ribbon(folds,trace(t=>-.26*side*sin(PI*t),.04,.91),trace(t=>-.05*side*sin(PI*t),.04,.91),c,.19)
  if(fall){
   const length=.44+.11*clamp(q.b.level)
   const flare=s=>pts(t=>surface(t,s*.23*sin(PI*(t/length)**1.5)**.66),0,length-.0001)
   ribbon(folds,flare(-1),flare(1),white,.95)
   ribbon(folds,trace(-.054,.02,length-.05),trace(.054,.02,length-.05),c,.82)
  }
  const weight=unit**.52
  stroke(g,path(l),edge,2.83*weight,.99,at,dur,true)
  stroke(g,path(r),edge,2.04*weight,.98,at,dur*1.08,true)
  const count=closed?2:mini?2:fall?3+Math.round(2*clamp(q.b.level)):2+Math.round(clamp(q.a.level))
  const beatList=notes.filter(e=>e.time>=at&&e.time<stop)
  const lineTime=f=>beatList.length?atBeat(at+f*total,beatList):at
  for(let j=0;j<=2*count;j++){
   const v=Math.ceil(j/2)/(count+.7)*(j%2?1:-1)
   const atLine=lineTime(.08+.62*j/(count*2))
   const from=.023+.016*abs(v)
   const to=.93-.06*abs(v)+.035*cos(phase+j)
   const vein=t=>v*(.39+.59*ease(t))+.035*sin(phase+5*t+j)*sin(PI*t)
   const len=Math.min(stop-atLine,Math.max(dur*.62,total*.37))
   const deep=j===0||j===3||j===4
   stroke(details,path(trace(vein,from,to)),edge,weight*(j===0?2.35:deep?1.76:1.26),deep?.92:.8,atLine,len,!j)
   if(!mini&&!closed&&j){
    const a=.44+.1*sin(j*3+phase)
    const twig=trace(t=>vein(t)+Math.sign(v)*.12*ease((t-a)/(.94-a)),a,.92-.02*(j%3),22)
    stroke(details,path(twig),edge,.92,.59,atLine+len*.43,len*.56)
   }
  }
  if(!closed){
   // Engraved folds at the throat and the rolled outer lip.
   for(let j=0;j<(mini?7:15);j++){
    const v=2*(j+.5)/(mini?7:15)-1
    shape(folds,path(trace(t=>v*(.53+.46*t),.035,.24+.14*(.5+.5*cos(phase+j*7)),14)),edge,weight*.94,.61)
   }
   for(const s of [-1,1]){
    const margin=trace(t=>s*(.88+.09*cos(13*t+phase)),.56,.995,34)
    const mark=lineTime(.62)
    stroke(details,path(margin),edge,1.25*weight,.79,mark,Math.min(stop-mark,dur*.62))
   }
  }
 }
 function blossom(o,unit,secondary){
  const [x,y]=o
  const s=secondary?-side:side
  const start=secondary?during(echo,.12):starts[0]
  const finish=secondary?plan.coda:end
  const layer=group(flowers,{'data-flower':secondary?'answer':'lead'})
  const phraseWidth=secondary?.72:small?.32:.43+.44*spread+.08*reach
  const dip=secondary?.52:down
  const tilt=(secondary?-.39*s:small?-.14*s:.33*slant+.1*first.arc)*unit
  const rotation=(a,b)=>[unit*a-tilt*b,unit*b+tilt*a]
  const crescent=secondary?.6:clamp(.5+.45*crest.arc)
  const phase=change+first.arc*4+turn*PI+(secondary?1.1:0)
  const make=(q,u,a,b,width,bow,type,part)=>{
   const [dx,dy]=rotation(a,b)
   const pos=secondary?atBeat(mix(start,finish,part*.82),sound.filter(k=>k.time>=start&&k.time<finish)):during(q,u)
   const at=secondary?Math.max(start,pos):pos
   const span=secondary?Math.min((finish-start)*.42,6*rate):Math.min(7*rate,Math.max(1.5*rate,q.dur*rate*1.24,plan.coda*.17))
   const stop=Math.min(end,at+span)
   petal(layer,o,q,dx,dy,bow*unit,width*unit,type,at,stop,unit,phase+part*9+q.arc*2.3)
  }
  // Irises carry three raised standards behind the broad, drooping falls.
  // A single pair opens only the near side of the flower.
  const l=secondary?echo:first,r=secondary?last:choose(.2),m=secondary?echo:choose(.34)
  const tall=small?183:119+22*reach+16*turn
  const outer=small?62:84+32*spread
  make(l,0,-s*outer,-tall*(.67+.22*abs(l.arc)),small?23:28+9*crescent,-s*19,'standard',0)
  if(!small)make(r,.08,s*outer*.94,-tall*(.61+.18*r.b.level),32+6*dip,s*22,'standard',.12)
  make(m,.27,small?-5:19*slant,-tall,small?31:30+9*abs(m.arc),-s*(small?16:28),'standard',.25)
  const left=secondary?echo:choose(.5),right=secondary?last:choose(.68)
  const fan=129+63*phraseWidth
  if(!small)make(left,.09,-s*fan,11+81*dip+29*left.arc,56+16*abs(left.arc),s*(57+16*crescent),'fall',.40)
  make(right,small?.49:.1,s*(small?123:fan*.96),small?34:35+82*dip-31*right.arc,small?37:58+14*crescent,-s*(small?26:48+22*crescent),'fall',.56)
  const front=secondary?last:choose(.86)
  make(front,small?.68:.13,(small?-34:54*slant-26*s),small?133:110+51*dip+14*reach,small?39:60+22*phraseWidth,-s*(22+12*dip),'fall',.79)
  // A folded crest above each fall breaks the radial join.
  const heart=group(layer)
  const accent=secondary?echo:crest
  const at=secondary?during(last,.23):accent.b.time
  for(const dir of [-1,1]){
   const color=ink[accent.i],edge=dark[accent.i]
   const p=pts(t=>[x+dir*unit*54*t,y-unit*(26*sin(PI*t*.84)+5*t)])
   const v=pts(t=>[x+dir*unit*54*t,y-unit*(11*sin(PI*t*.84)+12*t)])
   ribbon(heart,p,v,white,.99);ribbon(heart,p,v,color,.29)
   shape(heart,path(p),edge,1.8*unit,.98)
   shape(heart,path(v),edge,1.2*unit,.9)
   for(const k of [.34,.7])shape(heart,path(p.map(([X,Y],i)=>[X,mix(Y,v[i][1],k)])),color,1.35*unit,.9)
  }
  tint(heart,at,after(at,1.36))
 }
 blossom(origin,factor,false)
 if(pair)blossom(branch,.36+.09*abs(echo.arc),true)
 if(bud){
  const q=unison,next=voices[q.i+1]
  const onset=during(q,.12),finish=starts[q.i+2]
  const groupBud=group(flowers,{'data-flower':'bud'})
  const length=84+27*abs(q.arc)
  petal(groupBud,branch,q,side*36,-length,side*10,20,'bud',onset,finish,.77,change)
  petal(groupBud,branch,next,side*31,-length*.87,-side*6,14,'bud',during(q,.46),finish,.72,span)
  blade(groupBud,branch,plus(branch,[side*52,-length*.71]),side*5,9,q,during(q,.62),after(onset,2.2))
  blade(groupBud,branch,plus(branch,[-side*6,-length*.66]),-side*8,8,next,starts[next.i],after(starts[next.i],1.8))
 }
 // Short broken reflections answer bass attacks. The final one dissolves
 // over the full release, using the same clock as the last note.
 const ripples=notes.filter((q,i)=>q.f<215||q.role==='ripple'||i===0)
 let previous=-Infinity
 for(const [i,q] of ripples.entries()){
  if(q.time-previous<.22*rate&&q.role!=='ripple')continue
  previous=q.time
  const a=sin(log2(q.f)*6+i),w=32+52*q.level+17*abs(a)
  const x=base[0]-w*.5+61*a,y=base[1]+5+26*(.5+.5*cos(i*2+q.f))
  const line=shape(water,path(pts(t=>[x+t*w,y+2*sin(6*t+i)+1.3*sin(12*t)],0,1,24)),ink[q.owner],1.6+2.6*q.level,0)
  const hold=q.role==='ripple'?end-q.time:Math.min(q.d,rate*2.95)
  animate(q.time,hold,u=>{
   line.setAttribute('transform','translate('+(13*ease(u)*a)+' '+(3*u)+')')
   line.setAttribute('opacity',.58*sin(PI*u)**2+(q.role==='ripple'&&i%2===0?.32*u:0))
  })
 }
 const ring=shape(water,'M'+(base[0]-79)+' '+base[1]+'q24 -6 56 -4 m47 0q99 5 16 9 m-42 0q-66 -1 -54 -3',dark[first.i],1.55,.52)
 tint(ring,stemTime,1.58*rate,.51)
 // A returning letter traces a smaller ridge inside the main flower at the cadence.
 const [cx,cy]=origin
 for(const [i,q] of notes.slice(plan.closingIndex).entries()){
  const k=i%2?1:-1
  const twig=pts(t=>[cx+k*(12+i*2.9)*factor*sin(t*1.37),cy-factor*(18+i*3.1)*t+6*sin(PI*t)])
  stroke(flowers,path(twig),dark[q.owner],1.36,.88,q.time,(end-q.time)*(.66+.34*i/Math.max(1,notes.length-plan.closingIndex-1)),true)
 }
 // Fit the actual control points, reserving the name disk and the orbit letters.
 const fit=Math.min(1,(plan.idea?.duet?231:289)/radius,212/Math.max(1,top))
 garden.setAttribute('transform','scale('+fit+')')
 const pens=Array.from({length:3},(_,i)=>node('circle',{r:i?3.7:5,stroke:white,'stroke-width':i?1.45:2.2,visibility:'hidden'},guides))
 paths.rosePen={list:[{alpha:1}],paint(t){
  const name=svg.querySelector('.dialName')
  if(name&&!name.hasAttribute('data-garden')){
   name.setAttribute('data-garden','')
   name.setAttribute('transform','translate(540 68) scale(.30)')
  }
  for(const update of list)update(t)
  const visible=[]
  for(const job of tips){
   if(t<job.at||t>=job.stop)continue
   const [x,y]=job.get()
   if(visible.some(p=>hypot(x-p[0],y-p[1])<20))continue
   const pen=pens[visible.length]
   pen.setAttribute('cx',x);pen.setAttribute('cy',y)
   if(visible.length)pen.setAttribute('fill',job.c)
   else {pen.setAttribute('stroke',job.c);pen.setAttribute('fill',white)}
   pen.setAttribute('visibility','visible')
   visible.push([x,y])
   if(visible.length===pens.length)break
  }
  for(let j=visible.length;j<pens.length;j++)pens[j].setAttribute('visibility','hidden')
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

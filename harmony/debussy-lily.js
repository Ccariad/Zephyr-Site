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
 const jobs=[],tracks=[],ink=!a.reference?balancePetals(seq.map(e=>drawingInk(e)),x=>x,(_,i)=>(i%2?Math.ceil(Math.max(6,seq.length)/2):0)+Math.floor(i/2)):['#756992','#007bb4','#da3817','#b719ad','#ef4c24','#7120c9','#008c58']
 const pi=Math.PI,rad=pi/180,curve=u=>u*u*(3-2*u)
 const layers=Array.from({length:5},()=>node('g',{},paper))
 const pen=node('circle',{r:4.5,stroke:'#362650','stroke-width':2,fill:'none'},guides)
 const music=a.events
 function draw(layer,d,col,w,o,t,b,lead=false){
  let p=node('path',{d,stroke:col,'stroke-width':w,opacity:o,visibility:'hidden'},layers[layer])
  const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L+' '+(L+1))
  const cues=music.filter(q=>q[0]>=t&&q[0]<b)
  let steps=180,v=[0],last=-1
  for(let j=0;j<steps;j++){
   const f=(j+.5)/steps,s=t+(b-t)*f
   let g=.31
   for(let [at,h,level] of cues)g+=2.8*level*Math.exp(-(((s-at-.074)/.118)**2))
   v.push(v[j]+g*Math.min(1,f*13,(1-f)*9))
  }
  jobs.push(s=>{
   const k=clamp((s-t)/(b-t))*steps,i=Math.min(steps-1,Math.floor(k)),u=(v[i]+(v[i+1]-v[i])*(k-i))/v[steps]
   if(u===last)return
   last=u
   p.setAttribute('visibility',u?'visible':'hidden')
   p.setAttribute('stroke-dashoffset',L*(1-u))
   if(lead&&s>=t&&s<b){
    const q=p.getPointAtLength(L*u)
    pen.setAttribute('cx',q.x);pen.setAttribute('cy',q.y);pen.setAttribute('stroke',col)
    pen.setAttribute('opacity',clamp(Math.min((s-t)/.07,(b-s)/.07)))
   }
  })
  tracks.push([t,b,L])
 }
 function petal(i,layer,angle,r,w,bend,first,tip,end,color,lead=false){
  const c=Math.cos(angle*rad),s=Math.sin(angle*rad),base=75
  const pt=(x,y)=>[400+x*c+y*s,400+x*s-y*c].map(q=>q.toFixed(2)).join(' ')
  const xy=(x,y)=>pt(w*x+bend*y*y,base+(r-base)*y)
  let left='M'+xy(-.1,0)+' C'+xy(-.62,.11)+' '+xy(-1.13,.31)+' '+xy(-.89,.59)+' C'+xy(-.74,.78)+' '+xy(-.23,.88)+' '+xy(0,1)
  let right='M'+xy(0,1)+' C'+xy(.16,.87)+' '+xy(.96,.77)+' '+xy(.98,.46)+' C'+xy(1.02,.24)+' '+xy(.43,.12)+' '+xy(.1,0)
  if(!a.reference){
   const lean=.06*Math.sin(i+layer)
   left='M'+xy(-.1,0)+' C'+xy(-.5,.1)+' '+xy(-1.13,.38)+' '+xy(-.91,.67)+' C'+xy(-.73,.93)+' '+xy(-.24,.91)+' '+xy(lean,1)
   right='M'+xy(lean,1)+' C'+xy(.24,.92)+' '+xy(.86,.94)+' '+xy(.97,.61)+' C'+xy(1.1,.27)+' '+xy(.34,.13)+' '+xy(.1,0)
  }
  const wash=node('path',{d:left+right.slice(right.indexOf(' C'))+' Z',fill:'#fffcf6',opacity:0},layers[layer])
  const tint=node('path',{d:wash.getAttribute('d'),fill:color,opacity:0},layers[layer])
  jobs.push(t=>{const u=curve(clamp((t-tip)/(end-tip)));wash.setAttribute('opacity',u*(layer===1?.64:.90));tint.setAttribute('opacity',u*(layer===1?.052:.085))})
  draw(layer,left,color,lead?2.45:1.8,.96,first,tip,lead)
  draw(layer,right,color,lead?2.15:1.72,.97,tip,end,lead)
  let e=music.filter(q=>q[0]>first+.05&&q[0]<end-.17).map(q=>q[0])
  for(let j=0;j<5;j++){
   const k=[0,-.46,.53,-.77,.78][j],a=e[Math.floor(j*e.length/5)]??first+.14
   const d='M'+xy(.06*k,.01)+' C'+xy(k*.43,.19)+' '+xy(k*1.15-.13,.39)+' '+xy(k*.84,.57)+' Q'+xy(k*.66,.73)+' '+xy(.1*k,.945-.22*Math.abs(k))
   draw(layer,d,color,j===0?1.2:.88,j===0?.71:.46,a,Math.max(a+.17,end-.065*(4-j)))
  }
 }
 const order=[0,4,2,6,3,1,5]

 for(let i=0;i<n;i++){
  const t=st[i],b=st[i+1],span=b-t
  const notes=music.filter(q=>q[4]===i&&q[3]!=='ripple')
  const call=notes.find(q=>q[3]==='call')[0],answer=notes.find(q=>q[3]==='answer')[0]
  const h=a.tags[i],p=a.tags[(i+n-1)%n],wide=Math.max(6,n)
  const ang=a.reference?order[i]*360/7-3:((i%2?Math.ceil(wide/2):0)+Math.floor(i/2))*360/wide+(h%11-5)*.36+2*(a.tags[0]%8)
  const w=Math.min(115,735/wide),r=264+1.43*h+6*Math.sin(p+i)
  petal(i,1,ang,a.reference?[314,293,307,316,298,308,291][i]:r,a.reference?68+(i%3)*4:w,a.reference?[13,-14,23,-9,17,-20,-16][i]:w*((p+h)%13-6)/18,call,answer,b,ink[i],true)
  const t1=notes[2][0],t2=notes.find(q=>q[0]>answer+.12*scale)?.[0]??answer+.48*(b-answer)
  if(n>=6&&n<17)petal(i,2,ang+180+(!a.reference&&n%2===0?180/n:0),234+13*Math.cos(i*1.7),a.reference?54:.69*w,19*Math.sin(i+1),t,t1+(answer-t1)*.74,t2,ink[(i+3)%n])
  if(n<12)petal(i,3,ang+7,151+12*Math.sin(i),a.reference?31:.49*w,-11,answer,t2,b,ink[(i+5)%n])
  if(n<6){
   const slots=[0,3,1,4,2,5]
   for(let j=n+i;j<6;j+=n)petal(j,2,ang+(slots[j]-slots[i])*60,262+14*Math.sin(j),57,11,t,answer,b,ink[i])
   for(let j=i;j<6;j+=n)petal(j,2,ang+(slots[j]-slots[i])*60+30,196+10*Math.cos(j),39,-7,call,answer,b,ink[i])
  }
 }
 function arc(rx,ry,offset,range,col,w,opacity,t,b,lead=false){
  const pos=u=>[400+rx*Math.cos(u),400+ry*Math.sin(u)].join(' ')
  const d='M'+pos(offset)+' A'+rx+' '+ry+' 0 '+(Math.abs(range)>pi?1:0)+' '+(range>0?1:0)+' '+pos(offset+range)
  draw(0,d,col,w,opacity,t,b,lead)
 }
 for(let i=0;i<Math.min(n,7);i++){
  let t=a.starts[i],b=a.starts[i+1],k=i%2
  arc(271+i*8,94+i*25,(k?0:pi)-.52,1.05,ink[i],1.35,.57,t,b)
 }
 if(!a.reference){
  // Spread three rings out from behind the petals on actual closing notes.
  const hits=music.filter(q=>q[3]==='ripple')
  ;[0,3,6].forEach((j,i)=>{
   const ring=node('ellipse',{cx:400,cy:400,rx:0,ry:0,stroke:ink[(n-1+i)%n],'stroke-width':1.85-.22*i,opacity:0},layers[0])
   const birth=hits[j][0],finish=st[n]+(3.33+.48*i)*scale
   jobs.push(now=>{
    const u=clamp((now-birth)/(finish-birth)),v=1-(1-u)**2
    ring.setAttribute('rx',92+(263-13*i)*v)
    ring.setAttribute('ry',58+(226-12*i)*v)
    ring.setAttribute('opacity',curve(Math.min(1,u*7))*(.82-.43*v))
   })
  })
 }else{
 arc(337,264,pi*.5,pi,ink[1%n],1.85,.85,st[n]+0.0*scale,st[n]+3.55*scale,true)
 arc(337,264,pi*.5,-pi,ink[n-1],1.15,.65,st[n]+0.22*scale,st[n]+3.55*scale)
 arc(346,282,pi*.5,-pi*1.998,ink[0],1.15,.7,st[n]+0.52*scale,st[n]+4.09*scale)
 arc(322,251,pi*.5,pi*1.998,ink[n-1],1,.62,st[n]+1.34*scale,st[n]+4.33*scale)

 }
 paths.rosePen={list:[{alpha:1}],paint(t){pen.setAttribute('opacity',0);for(const j of jobs)j(t)}}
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

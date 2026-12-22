// Composer flowers use the same score, input order and playback clock as the music.
function signatureFlower(){
 if(classicRose||oldArrangement||$('pattern').value!=='music')return ''
 return ({5:'Magnolia',12:'Bird of Paradise'})[$('composerStyle').value]||''
}
function drawSignature(svg,plan,letters,paths){
 const title=signatureFlower(),ns=svg.namespaceURI
 svg.setAttribute('viewBox','0 0 800 800')
 svg.setAttribute('aria-label',title+' · '+$('composerStyle').selectedOptions[0].text)
 svg.replaceChildren()
 function node(tag,attrs,parent=svg){
  const n=document.createElementNS(ns,tag)
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v)
  parent.append(n);return n
 }
 const paper=node('g',{id:'melody','data-flower':title,fill:'none','stroke-linecap':'round'})
 const guides=node('g',{id:'roseGuide','pointer-events':'none'})
 const notes=plan.events.slice().sort((a,b)=>a.time-b.time)
 const cues=plan.performance.filter(q=>!q.answer)
 const sets=letters.map(()=>[])
 const frames=[]
 const family=(i,root,left,right,n=38,fold=.18)=>{
  const id=i%letters.length,lines=[]
  const bend=(letters[id].k-2)*.023
  for(let j=0;j<n;j++){
   const u=j/(n-1),v=u*u*(3-2*u),w=Math.sin(Math.PI*u)
   const coords=left.map((a,k)=>{
    const t=k%6<2?v:k%6<4?u:v
    const wave=(k%6<2?1:-1)*fold*w*Math.sin(2*Math.PI*u)
    return +(a+(right[k]-a)*(t+wave)+((k%6<4)?bend*w*(k%2?110:-85):0)).toFixed(2)
   })
   lines.push('M'+root.join(' ')+'C'+coords.join(' '))
  }
  sets[id].push(lines)
  frames.push([id,lines[0],lines.at(-1),lines])
 }
 if(title==='Bird of Paradise'){
  const r=[187,535]
  family(3,[130,766],[123,634,137,566,184,511,241,434,419,470,774,492],[145,576,182,604,244,561,385,604,611,509,774,492],48)
  family(4,r,[248,433,339,487,404,415,460,350,597,448,734,362],[329,532,318,454,428,433,539,422,649,403,734,362],28)
  family(0,r,[229,329,43,265,26,111,150,121,148,256,208,311,234,347,246,392,187,535],[109,389,129,148,26,111,117,171,117,308,177,345,226,403,185,435,187,535],41)
  family(2,r,[285,377,99,272,339,37],[268,343,376,321,339,37],44)
  family(1,r,[302,355,252,305,399,207,488,153,452,111,529,43],[321,481,370,323,433,254,537,164,478,157,529,43],46)
  family(5,r,[343,324,358,338,468,256,532,212,573,168,718,134],[307,439,420,456,482,342,669,263,557,194,718,134],49)
  family(0,r,[207,390,102,412,28,278],[165,429,46,496,28,278],26)
  family(2,r,[282,492,273,355,475,321],[324,516,293,414,475,321],21)
 }else{
  const r=[395,421]
  family(3,[385,721],[252,509,125,819,25,719,88,476,188,529,395,421],[236,579,100,733,25,719,149,700,260,595,395,421],39)
  family(4,[385,724],[418,569,594,714,767,507,641,597,569,478,395,421],[430,601,655,817,767,507,600,728,548,514,395,421],40)
  family(2,r,[302,303,211,102,407,51,534,22,579,241,395,421],[405,282,404,75,407,51,404,70,378,244,395,421],52)
  family(0,r,[210,357,245,80,89,145,-23,192,77,466,395,421],[371,407,114,186,89,145,56,148,338,372,395,421],48)
  family(5,r,[418,211,670,6,728,166,811,350,607,367,395,421],[439,335,682,239,728,166,724,185,480,340,395,421],47)
  for(let j=0;j<41;j++){
   const a=j*2.4,y=184+j*5.25,x=392+Math.cos(a)*(19+j*1.85)
   family(1,r,[360,y+63,x-29,y-15,x,y],[429,y+93,x+19,y+13,x,y],5,.08)
  }
  family(0,r,[299,505,200,174,91,394,5,588,349,594,395,421],[328,385,168,307,91,394,174,307,264,515,395,421],50)
  family(2,r,[486,440,593,229,724,441,801,575,462,621,395,421],[481,448,602,410,724,441,598,391,529,522,395,421],50)
  family(5,r,[216,411,191,640,366,662,534,704,637,423,395,421],[350,537,368,544,366,662,407,519,317,517,395,421],58)
 }
 // Further letters weave through the same silhouettes in their own colors.
 sets.forEach((group,i)=>{
  if(group.length)return
  const [,,,model]=frames[(i+letters[i].k)%frames.length]
  group.push(model.filter((_,k)=>k%Math.max(1,Math.floor(model.length/8))===0))
 })
 const jobs=[]
 // Jewel highlights remain on the finished contours.
 const jewels=node('g',{'pointer-events':'none'},paper)
 function bead(line,id,at){
  const pt=line.getPointAtLength(line.getTotalLength()*.43)
  const g=node('g',{transform:'translate('+pt.x+' '+pt.y+')'},jewels)
  node('circle',{r:5.1,fill:jewel(letters[id]),stroke:'#fff9ee','stroke-width':.85},g)
  node('circle',{r:1.6,cx:-1.35,cy:-1.5,fill:'white'},g)
  jobs.push(t=>g.setAttribute('opacity',clamp((t-at)/.12)))
 }
 function job(lines,id,begin,end,closing=false){
  const color=jewel(letters[id]),span=end-begin
  const group=node('g',{'data-start':begin,'data-end':end,'data-owner':id,stroke:color,'stroke-width':closing?1.45:1.06,opacity:closing?.84:.68},paper)
  const strands=lines.map(d=>node('path',{d,pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1},group))
  if(!closing&&plan.performance.some(q=>q.answer&&q.id===id&&q.time===begin))bead(strands[0],id,begin+span*.28)
  const pen=node('g',{visibility:'hidden'},guides)
  node('circle',{r:5.4,fill:color,stroke:'#fffaf1','stroke-width':1.2},pen)
  node('circle',{cx:-1.3,cy:-1.6,r:1.65,fill:'#fff'},pen)
  const clock=strokeClock(begin,end,notes,.068*plan.stretch)
  let last=-1
  jobs.push(t=>{
   const u=clock(clamp((t-begin)/span))
   if(last===u)return
   last=u
   const index=Math.floor((strands.length-1)/2)
   const portion=k=>clamp((u-.48*k/Math.max(1,strands.length-1))/.52)
   for(let k=0;k<strands.length;k++){
    const x=portion(k)
    if(strands[k].progress===x)continue
    strands[k].style.strokeDashoffset=1-x
    strands[k].style.visibility=x?'visible':'hidden'
    strands[k].progress=x
   }
   pen.setAttribute('visibility',portion(index)>0&&portion(index)<1?'visible':'hidden')
   if(portion(index)>0&&portion(index)<1){
    const line=strands[index],pt=line.getPointAtLength(portion(index)*(line.distance??=line.getTotalLength()))
    pen.setAttribute('transform','translate('+pt.x+' '+pt.y+')')
   }
  })
 }
 for(const q of cues){
  const id=q.id,lines=sets[id].flat()
  const begin=q.downbeat??q.time
  const turn=plan.performance.find(e=>e.answer&&e.id===id).time
  const end=cues.find(e=>e.v===q.v&&e.time>turn)?.downbeat??plan.resolution
  const mid=Math.min(lines.length-1,Math.max(1,Math.round(lines.length*(turn-begin)/(end-begin))))
  job(lines.slice(0,mid),id,begin,turn)
  job(lines.slice(mid),id,turn,end)
 }
 paper.append(jewels)
 const cadence=[...new Set(notes.filter(q=>q.time>=plan.resolution).map(q=>q.time))]
 const accents=cadence.filter((t,i)=>!i||t-cadence[i-1]>.09*plan.stretch)
 const count=Math.min(accents.length,frames.length,6)
 for(let i=0;i<count;i++){
  const [id,a,b]=frames[Math.floor(i*frames.length/count)]
  const at=j=>accents[Math.floor(j*accents.length/count)]??plan.end
  job([a,b],id,at(i),at(i+1),true)
 }
 paths.rosePen={list:[{alpha:1}],paint(t){for(const paint of jobs)paint(t)}}
 illuminate=followNotes(letters,[...new Set(letters.map(jewel))],plan.performance)
}

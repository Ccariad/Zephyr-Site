// Composer flowers use the same score, input order and playback clock as the music.
function signatureFlower(){
 if(classicRose||oldArrangement||$('pattern').value!=='music')return ''
 if(!oldBeethoven&&$('composerStyle').value==='0')return 'King Protea'
 return ({10:'Tulip',5:'Magnolia',12:'Bird of Paradise',9:'Sunflower',14:'Adagio'})[$('composerStyle').value]||''
}
function drawSignature(svg,plan,letters,paths){
 const title=signatureFlower(),ns=svg.namespaceURI
 if(title==='Tulip')return drawVivaldiTulip(svg,plan,letters,paths)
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
 if(title==='King Protea')return fineFlower(title,paper,guides,notes,plan,letters,paths,node)
 if(title==='Sunflower'||title==='Adagio')return scoreFlowers(title,paper,guides,notes,plan,letters,paths,node)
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

function ringTip(parent,tone,scale=1){
 const make=(tag,attrs,p)=>{
  const n=document.createElementNS(parent.namespaceURI,tag)
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v)
  p.append(n);return n
 }
 const g=make('g',{visibility:'hidden','pointer-events':'none'},parent)
 const r=scale*3.1*800/420
 make('circle',{r:r*1.52,fill:'#fffdf8',stroke:tone,'stroke-width':1.28*scale},g)
 make('circle',{r,fill:tone},g)
 return (p,opacity)=>{
  g.setAttribute('visibility',p&&opacity>0?'visible':'hidden')
  if(p)g.setAttribute('transform','translate('+p.x+' '+p.y+')')
 }
}
function penTempo(a,b,notes,stretch){
 const clock=strokeClock(a,b,notes,.095*stretch)
 // Remove the opening jump while retaining the note-driven speed changes.
 const span=b-a,attack=Math.min(.085,span*.23),jump=Math.min(.155,span*.29)
 return f=>f<=0||f>=1?f:.11*f+.89*(clock(f)-jump*Math.expm1(-span*f/attack)/Math.expm1(-span/attack))/(1-jump)
}

function scoreFlowers(title,paper,guides,notes,plan,letters,paths,node){
 const bach=title==='Sunflower'
 const cues=plan.performance.filter(q=>!q.answer),n=cues.length
 const answers=new Map(plan.performance.filter(q=>q.answer).map(q=>[q.id,q.time]))
 const hue=letters.map(e=>digitOf(e)===0?'#a0a6a9':jewel(e))
 const sequence=letters.map(e=>e.c.codePointAt(0)),jobs=[],pi=Math.PI,tau=2*pi
 const phase=(sequence.reduce((h,k)=>(h*31+k)%991,7)/991-.5)*.5
 const layer=()=>node('g',{},paper)
 const back=layer(),body=layer(),detail=layer(),pollen=layer()
 const xy=p=>p.map(k=>+k.toFixed(2)).join(' ')
 const radial=(a,r)=>[400+Math.sin(a)*r,400-Math.cos(a)*r]
 const local=(x,y,a,s=1,w=1)=>(u,v)=>[x+s*(w*u*Math.cos(a)-v*Math.sin(a)),y+s*(w*u*Math.sin(a)+v*Math.cos(a))]
 const map=(pt,d)=>d.replace(/(-?[0-9.]+),(-?[0-9.]+)/g,(_,x,y)=>xy(pt(+x,+y)))
 const attacks=[...new Set(notes.map(q=>q.time))]
 const nearest=t=>attacks.reduce((a,b)=>Math.abs(a-t)<=Math.abs(b-t)?a:b)
 const first=attacks[0],last=plan.end,resolve=plan.resolution
 const late=u=>nearest(resolve+(last-resolve)*u)
 const dark=c=>shadeNote(c,.69)
 function bead(pt,color,at,size){
  const e=node('circle',{cx:pt[0],cy:pt[1],r:size,fill:color,stroke:'#fffcf6','stroke-width':.85},pollen)
  jobs.push(t=>e.setAttribute('opacity',clamp((t-at)/(.17*plan.stretch))))
 }
 function trace(parent,d,c,start,end,width,letter=-1,role='accent',band=0,opacity=1,showTip=true){
  end=Math.max(start+.03,Math.min(last,end))
  const path=node('path',{d,stroke:c,'stroke-width':width,opacity,'stroke-linejoin':'round','data-start':start,'data-end':end,'data-letter':letter,'data-role':role},parent)
  const len=path.getTotalLength(),clock=penTempo(start,end,notes,plan.stretch),pen=showTip?ringTip(guides,dark(c),bach?.72:.9):null,tails=[]
  path.setAttribute('stroke-dasharray',len+' '+(len+2))
  const point=(u,r=0)=>{
   const p=path.getPointAtLength(u*len)
   if(!r)return [p.x,p.y]
   const b=path.getPointAtLength(Math.min(len,u*len+1)),a=path.getPointAtLength(Math.max(0,u*len-1))
   const theta=Math.atan2(b.y-a.y,b.x-a.x)
   return [p.x-r*Math.sin(theta),p.y+r*Math.cos(theta)]
  }
  // Draw a tapered filament by advancing both edges along the traced path.
  if(band){
   const m=62
   for(const [low,high,alpha] of [[0,1,.18],[0,.62,.32],[.04,.32,.62],[.38,.43,.98],[.84,.89,.59]]){
    const edge=v=>Array.from({length:m+1},(_,j)=>{
     const u=j/m
     return xy(point(u,band*v*Math.sin(pi*u)**1.45*(.83+.17*Math.sin(3*pi*u))))
    })
    const a=edge(low),b=edge(high),r=node('path',{fill:c,opacity:alpha},parent)
    let prev=-1
    tails.push(u=>{
     const j=Math.floor(u*m)
     if(prev!==j){prev=j;r.setAttribute('d',j?'M'+a.slice(0,j+1).join(' ')+' '+b.slice(0,j+1).reverse().join(' ')+'Z':'')}
    })
   }
  }
  function branch(d,f,duration,weight,color,alpha){
   const e=node('path',{d,stroke:color,'stroke-width':weight,opacity:alpha,pathLength:1,'stroke-dasharray':'1 1'},parent)
   tails.push(u=>{
    const x=clamp((u-f)/duration)
    e.setAttribute('visibility',x?'visible':'hidden')
    e.setAttribute('stroke-dashoffset',1-x)
   })
  }
  let prev=-1
  jobs.push(t=>{
   const f=clamp((t-start)/(end-start)),u=.72*clock(f)+.28*(1-(1-f)**2)
   if(prev===u)return
   prev=u
   path.setAttribute('visibility',u?'visible':'hidden')
   path.setAttribute('stroke-dashoffset',len*(1-u))
   pen?.(u>0&&u<1?path.getPointAtLength(len*u):null,u>0&&u<1?1:0)
   for(const fn of tails)fn(u)
  })
  return {point,branch}
 }
 function veins(stem,c,side,count,extent){
  for(let k=0;k<count;k++){
   const f=.15+.58*k/count,dist=side*extent*Math.sin(pi*f)
   const p=stem.point
   const b='M'+xy(p(f))+' Q'+xy(p(f+.065,dist*.84))+' '+xy(p(f+.17,dist))
   stem.branch(b,f,.18,1.25,dark(c),.86)
   if(k%2===0)stem.branch('M'+xy(p(f))+' Q'+xy(p(f+.044,dist*.61))+' '+xy(p(f+.067,dist*.83)),f,.14,.89,c,.85)
  }
 }
 const slots=Array.from({length:n},(_,i)=>Math.floor(i/2)+(i%2?Math.ceil(n/2):0))
 const score=cues.map((q,i)=>{
  const id=q.id,start=q.time,reply=answers.get(id),color=hue[id]
  const next=cues.slice(i+1).find(x=>x.time>reply)?.time??resolve,span=next-start
  const code=sequence[id],neighbor=sequence[(id+1)%sequence.length]
  const bend=((code*13+neighbor*7+letters[id].k*11+i*3)%23-11)/11
  return {id,i,start,reply,next,span,color,bend,slot:slots[i],code}
 })
 if(bach){
  // Two families of interlacing spiral ribs grow from the seed head.
  const rays=Math.max(1,Math.ceil(17/n))
  const count=n*rays
  // Each ray has two edges and a vein. Preserve both edge pens and
  // distribute the reduction over the narrow interior veins alone.
  const totalTips=3*count+2*n
  const unmarked=Math.round(.1*totalTips)
  // Skip another 5% of the remaining tips without restoring any omitted ones.
  const extra=Math.round(.05*(totalTips-unmarked))
  const visibleBefore=k=>k-Math.round(k*unmarked/count)
  const keepBefore=k=>k-Math.round(k*extra/(count-unmarked))
  for(const {id,i,start,reply,next,span,color,bend,slot,code} of score){
   const sector=slot*tau/n+phase
   for(let j=0;j<rays;j++){
    const index=slot+j*n,theta=sector+j*tau/count+(bend*.09-j*.012)*Math.min(1,10/n)
    const h=1+.07*bend+.075*Math.sin(2.4*index+phase)-(j%2?.12:0)
    const pt=local(...radial(theta,107),theta+.11*bend,h,Math.min(1.2,18/count))
    const a=j?nearest(start+span*j/(2*rays)):start
    const b=j?nearest(reply+(next-reply)*j/rays):reply
    const finish=next+span*(.34+.23*j/rays)
    const left=map(pt,'M0,0 C-12,-54 -61,-77 -36,-129 C-22,-160 7,-160 12,-218')
    const right=map(pt,'M12,-218 C34,-167 53,-127 29,-86 C10,-57 17,-28 0,0')
    trace(body,left,color,a,finish,2.25,id,j?'ray':'call',28)
    trace(body,right,color,b,finish,2.05,id,j?'ray':'answer',15)
    const marked=keepBefore(visibleBefore(index+1))>keepBefore(visibleBefore(index))
    const rib=trace(detail,map(pt,'M0,0 Q-16,-81 9,-174'),dark(color),b,finish+.28*span,1.14,id,'vein',0,.83,marked)
    veins(rib,color,index%2?1:-1,4,15)
   }
   for(const dir of [-1,1]){
    const seed=Array.from({length:41},(_,k)=>radial(sector+dir*(1-k/40)*1.92,9+112*(k/40)**.82))
    if(dir===1)seed.reverse()
    const a=dir===1?late(.46*i/n):nearest(start+.76*span)
    const end=dir===1?last:next+.73*span
    trace(detail,'M'+seed.map(xy).join(' '),dir===1?dark(color):color,a,end,1.5,id,'spiral',dir*10)
    for(let j=3;j<=38;j+=4)bead(seed[j],dark(color),a+(end-a)*j/40,1.65+j*.039)
   }
  }
 }
 if(!bach){
  // Each letter is an independent strand of the adagio. The paired
  // pitches travel in opposite directions across the same interval.
  const centre=[400,383],theta=phase*.72
  for(const {id,i,start,reply,next,span,color,bend,code} of score){
   const interval=letters[id].k
   const a=tau*i/n+theta+.57+.085*bend
   const h=Math.min(1.035,.85+.041*interval+.04*bend)
   const hand=i%2?-1:1
   const pt=local(...centre,a,h,Math.min(1.2,4.5/n))
   const curve=d=>map(pt,d),join=next+.34*span
   const x=18+21*bend,y=-338+18*bend
   const apex=xy(pt(x,y))
   const left=curve('M0,0 C-8,-71 -163,-67 -123,-184 C-102,-246 -36,-232 ')+apex
   const right='M'+apex+curve(' C-9,-238 121,-183 91,-110 C76,-74 29,-68 0,0')
   trace(body,left,color,start,join,2.45,id,'call',29)
   trace(body,right,color,reply,join,2.25,id,'answer',17)
   const rib=trace(detail,curve('M0,0 C-7,-93 -96,-118 -42,-206 Q-24,-235 ')+apex,dark(color),nearest(start+.31*span),next+.56*span,1.55,id,'rib',6)
   veins(rib,color,1,8,31)
   veins(rib,color,-1,7,19)
   const twist=curve('M-123,-184 C-114,-79 13,-199 91,-110 Q118,-71 73,-33')
   const bridge=trace(detail,twist,color,nearest(start+.74*span),next+.67*span,1.7,id,'crossing',-10)
   bead(bridge.point(1),dark(color),next+.67*span,3.15)
   const orbit=local(...centre,a+pi/n,h,Math.min(1,5/n))
   const entry=nearest((cues[i].downbeat??start))
   trace(back,map(orbit,'M-161,-277 C-95,-322 64,-304 105,-187 C139,-91 45,-35 0,0'),dark(color),entry,next+.85*span,1.45,id,'suspension',-5,.83)
   const tip=map(orbit,'M0,0 C49,-92 -53,-119 7,-208 C-12,-110 100,-97 0,0')
   trace(back,tip,color,nearest(reply+.18*span),next+.93*span,1.8,id,'counterline',-12)
   const small=local(...centre,a+.17,1,hand)
   const t=late(.42*i/n)
   const close=trace(pollen,map(small,'M0,-117 C38,-74 -36,-41 0,0 Q23,25 1,47'),dark(color),t,last,1.9,id,'resolution',-8)
   bead(close.point(1),color,last-.18,3.1)
  }
  const accent=hue.at(-1)
  const desc=trace(back,'M400 383 C302 478 553 549 440 674 Q407 710 402 749',accent,late(0),last,2.45,-1,'descent',16)
  trace(back,'M402 749 C385 651 307 616 365 507 Q410 435 400 383',dark(hue[0]),late(.21),last,1.84,-1,'descent',9)
  veins(desc,accent,1,7,19)
 }
 paths.rosePen={list:[{alpha:1}],paint(t){for(const f of jobs)f(t)}}
 illuminate=followNotes(letters,[...new Set(hue)],plan.performance)
}

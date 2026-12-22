// Fine outlines follow each letter's paired notes. Audio is managed by the player.
const fineFlower=(()=>{
const pianoPulses=(events,scale)=>{
 const attacks=[]
 for(const {time,level} of [...events].sort((a,b)=>a.time-b.time)){
  let a=attacks.at(-1)
  if(!a||time-a.t>.045*scale){ a={t:time,weight:0,centroid:0};attacks.push(a) }
  a.weight+=level*level
  a.centroid+=time*level*level
 }
 for(const [i,a] of attacks.entries()){
  const nearby=Math.min(a.t-(attacks[i-1]?.t??-1),(attacks[i+1]?.t??99)-a.t)
  a.sigma=Math.max(.030*scale,Math.min(.075*scale,.25*nearby+.008*scale))
  a.center=a.weight?a.centroid/a.weight:a.t
  a.force=Math.min(2.2,.30+1.16*Math.sqrt(a.weight))
 }
 return attacks
}
function musicClock(from,to,beats){
 // The integrated velocity profile keeps the contour continuous between notes.
 const span=to-from, count=Math.ceil(span*300)
 const sum=new Float64Array(count+1)
 const taps=beats.filter(a=>a.center>=from-.30&&a.center<=to+.30)
 for(let i=0;i<count;i++){
  const t=from+span*(i+.5)/count
  let speed=.50
  for(const a of taps){
   const z=(t-a.center)/a.sigma
   if(Math.abs(z)<4)speed+=a.force*Math.exp(-.5*z*z)
  }
  sum[i+1]=sum[i]+speed
 }
 return t=>{
  if(t<=from)return 0
  if(t>=to)return 1
  const w=(t-from)/span*count,i=Math.min(count-1,Math.floor(w))
  return (sum[i]+(sum[i+1]-sum[i])*(w-i))/sum[count]
 }
}
// Onset, apex and close of each inner contour, keyed to the score.
const crownAccents=[
 [19.670000,20.396945,21.120000],
 [20.148829,20.879629,21.539606],
 [20.632554,21.324364,21.943827],
 [21.120000,21.685058,22.340000],
 [21.539606,22.182271,22.891668],
 [21.943827,22.607884,23.154939],
 [22.340000,22.891668,23.45]
]
function followPiano(from,to,apex,beats,turn){
 const out=musicClock(from,apex??to,beats)
 if(apex==null)return out
 const back=musicClock(apex,to,beats)
 return t=>t<apex?turn*out(t):turn+(1-turn)*back(t)
}

function fineFlower(title,paper,guides,notes,plan,letters,paths,node){
 const protea=title==='King Protea'
 const cues=plan.performance.filter(q=>!q.answer),n=7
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
 const last=plan.end,resolve=plan.resolution
 const dark=c=>shadeNote(c,.69)
 const benchmark=protea&&beethoven243.matches(letters)
 const scale=benchmark?resolve/19.67:Math.min(1.7,plan.stretch*.9)
 const piano=protea?pianoPulses(notes,scale):null
 // Other names have their own scores. Locate the rolled chord in their coda.
 const ending=protea?notes.slice(-6):[]
 const finishTime=benchmark?23.45*scale:protea?
  Math.min(last,Math.max(resolve+.12,(ending[0].time+ending.at(-1).time)*.5)):last
 const closing=protea?piano.map(q=>q.t).filter(t=>t>=resolve&&t<finishTime):[]
 const strike=f=>{
  const goal=resolve+f*(finishTime-resolve)
  if(f===1)return finishTime
  return closing.reduce((a,b)=>Math.abs(a-goal)<=Math.abs(b-goal)?a:b,resolve)
 }
 function crown(i){
  if(benchmark)return crownAccents[i].map(t=>t*scale)
  const [a,m,b]=crownAccents[i].map(t=>(t-19.67)/(23.45-19.67))
  const from=strike(a),peak=strike(m),to=strike(b)
  if(from<peak&&peak<to)return [from,peak,to]
  return [a,m,b].map(u=>resolve+u*(finishTime-resolve))
 }
 const snap=t=>piano.reduce((x,q)=>Math.abs(q.t-t)<Math.abs(x-t)?q.t:x,piano[0].t)
 function trace(parent,d,c,start,end,width,letter=-1,role='accent',band=0,opacity=1,showTip=true,slot=-1){
  let apex=null
  if(piano){
   if(role==='resolution'){
    ;[start,apex,end]=crown(slot)
   }else{
    if(benchmark||role!=='call'&&role!=='answer')start=snap(start)
    end=slot===6&&(role==='fold'||role==='suspension')?finishTime:snap(end)
   }
  }
  start=Math.max(0,Math.min(start,finishTime-.03))
  end=Math.min(finishTime,Math.max(start+.03,end))
  const path=node('path',{d,stroke:c,'stroke-width':width,opacity,'stroke-linejoin':'round','data-start':start,'data-end':end,'data-letter':letter,'data-role':role},parent)
  const len=path.getTotalLength(),clock=piano?null:penTempo(start,end,notes,plan.stretch),pen=showTip?ringTip(guides,dark(c),.63):null,tails=[]
  let turn=.5
  if(apex!==null){
   const edge=path.cloneNode(false)
   edge.setAttribute('d',d.slice(0,d.lastIndexOf('Q')))
   parent.append(edge)
   turn=edge.getTotalLength()/len
   edge.remove()
  }
  const cursor=piano?followPiano(start,end,apex,piano,turn):null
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
   // Reuse the same samples for all five fine edges.
   const points=Array.from({length:m+1},(_,j)=>{
    const u=j/m,p=path.getPointAtLength(u*len)
    const b=path.getPointAtLength(Math.min(len,u*len+1)),a=path.getPointAtLength(Math.max(0,u*len-1))
    const theta=Math.atan2(b.y-a.y,b.x-a.x)
    return {p,u,sin:Math.sin(theta),cos:Math.cos(theta)}
   })
   for(const [low,high,alpha] of [[0,1,.18],[0,.62,.32],[.04,.32,.62],[.38,.43,.98],[.84,.89,.59]]){
    const edge=v=>points.map(({p,u,sin,cos})=>{
     const r=band*v*Math.sin(pi*u)**1.45*(.83+.17*Math.sin(3*pi*u))
     return xy([p.x-r*sin,p.y+r*cos])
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
   const f=clamp((t-start)/(end-start))
   const u=cursor?cursor(t):.72*clock(f)+.28*(1-(1-f)**2)
   if(prev===u)return
   prev=u
   path.setAttribute('visibility',u?'visible':'hidden')
   path.setAttribute('stroke-dashoffset',len*(1-u))
   pen?.(u>0&&u<1?path.getPointAtLength(len*u):null,u>0&&u<1?1:0)
   for(const fn of tails)fn(u)
  })
  return {point,branch}
 }
 // Seven contour pairs keep the drawing open even for long names.
 // Interpolate the onset grid for short names. Longer names supply grouped cues.
 const grid=cues.flatMap(q=>[q.time,answers.get(q.id)]).concat(resolve)
 const at=j=>{
  if(j===2*n)return resolve
  const x=j*cues.length/n,k=Math.floor(x)
  return grid[k]+(x-k)*(grid[k+1]-grid[k])
 }
 const score=Array.from({length:n},(_,i)=>{
  const id=cues[Math.round(i*(cues.length-1)/(n-1))].id,color=hue[id]
  const start=at(2*i),reply=at(2*i+1),next=at(2*i+2),span=next-start
  const code=sequence[id],neighbor=sequence[(id+1)%sequence.length]
  const bend=((code*13+neighbor*7+letters[id].k*11+i*3)%23-11)/11
  return {id,i,start,reply,next,span,color,bend}
 })
 // Single fine ink edge and a narrow, tapered highlight. Only the main
 // outlines carry a ring. Keep branches and folds on their parent.
 function line(parent,d,c,a,b,owner,role,weight,band,withPen=true,alpha=1,slot=-1){
  return trace(parent,d,c,a,b,weight,owner,role,band,alpha,withPen,slot)
 }
 function rib(d,color,start,stop,id,side,extent=17){
  const r=line(detail,d,shadeNote(color,.75),start,stop,id,'rib',1.35,side*1.5,false,.91)
  for(const [f,k] of [[.24,1],[.40,-.7],[.54,.86]]){
   const p=r.point,dx=side*k*extent
   r.branch('M'+xy(p(f))+' Q'+xy(p(f+.10,dx*.24))+' '+xy(p(f+.235,dx)),f,.24,1.03,shadeNote(color,.76),.89)
  }
 }
 if(title==='King Protea'){
  // Seven broad points and seven recessed points. Each fold grows
  // straight out of a bract without free-ended stems or dotted filaments.
  for(const {id,i,start,reply,next,span,color,bend} of score){
   const sector=[0,4,1,5,3,6,2][i]
   const theta=tau*sector/n+phase+.08+.027*bend
   const hand=sector%2?-1:1
   const pt=local(...radial(theta,82),theta,1+.036*bend,hand)
   const curve=d=>map(pt,d)
   const end=next+.29*span
   const ax=7+12*bend,ay=-238+6*bend
   const tip=xy(pt(ax,ay))
   const left=curve('M-13,0 C-33,-26 -73,-61 -59,-117 C-47,-161 -15,-185 ')+tip
   const right='M'+tip+curve(' C21,-179 70,-148 63,-93 Q57,-45 14,0')
   line(body,left,color,start,end,id,'call',2.14,5.1*hand)
   line(body,right,color,reply,end,id,'answer',1.94,3.95*hand)
   rib(curve('M-3,-1 C-14,-71 10,-133 ')+xy(pt(ax,-211)),color,nearest(start+.34*span),next+.57*span,id,hand,23)
   const theta2=theta+pi/n
   const small=local(...radial(theta2,83),theta2,1-.043*bend,1)
   const wing=d=>map(small,d)
   const ink=shadeNote(color,.82)
   const returnEdge=wing('M0,0 Q37,-31 43,-57 C55,-93 11,-151 -2,-184')
   line(back,returnEdge,ink,nearest(start),next+.65*span,id,'suspension',1.61,3.8,true,.95,i)
   line(back,wing('M-2,-184 C-25,-112 -81,-64 0,0'),color,nearest(reply+.13*span),next+.81*span,id,'fold',1.8,4.1,false,1,i)
   const crease=wing('M-14,-1 Q16,-53 -2,-158')
   line(detail,crease,ink,nearest(reply+.24*span),next+.64*span,id,'crease',1.22,1.44,false)
   // The last chord completes the short, folded crown.
   const root=local(...radial(theta,82),theta,1+.04*bend,hand)
   const close=map(root,'M-28,5 Q-9,-17 1,-66 Q10,-19 28,5')
   line(pollen,close,ink,resolve,finishTime,id,'resolution',1.68,3.3*hand,true,1,i)

  }
 }
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  // Seek, pause and replay always use the media clock, including the dial.
  if(!orbit){
   orbit=paper.ownerSVGElement.querySelector('.dialOrbit')
   if(orbit)orbit.style.animation='none'
  }
  const travel=clamp(t/finishTime)*last
  if(orbit)orbit.setAttribute('transform','rotate('+(45+travel*5)+')')
  for(const draw of jobs)draw(Math.min(t,finishTime))
 }}
 illuminate=followNotes(letters,[...new Set(hue)],plan.performance)
}

return fineFlower
})()

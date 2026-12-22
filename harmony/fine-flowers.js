// Fine outlines follow each letter's paired notes. Audio is managed by the player.
const fineFlower=(()=>{
function fineFlower(title,paper,guides,notes,plan,letters,paths,node){
 const cues=plan.performance.filter(q=>!q.answer),n=7
 const answers=new Map(plan.performance.filter(q=>q.answer).map(q=>[q.id,q.time]))
 const hue=balancePetals(letters.map(e=>digitOf(e)===0?'#a0a6a9':jewel(e)))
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
 const late=u=>nearest(resolve+(last-resolve)*u)
 const dark=c=>shadeNote(c,.69)
 function trace(parent,d,c,start,end,width,letter=-1,role='accent',band=0,opacity=1,showTip=true){
  start=Math.max(0,Math.min(start,last-.03))
  end=Math.min(last,Math.max(start+.03,end))
  const path=node('path',{d,stroke:c,'stroke-width':width,opacity,'stroke-linejoin':'round','data-start':start,'data-end':end,'data-letter':letter,'data-role':role},parent)
  const len=path.getTotalLength(),clock=penTempo(start,end,notes,plan.stretch),pen=showTip?ringTip(guides,dark(c),.63):null,tails=[]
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
 function line(parent,d,c,a,b,owner,role,weight,band,withPen=true,alpha=1){
  return trace(parent,d,c,a,b,weight,owner,role,band,alpha,withPen)
 }
 function rib(d,color,start,stop,id,side,extent=17){
  const r=line(detail,d,shadeNote(color,.75),start,stop,id,'rib',1.35,side*1.5,false,.91)
  for(const [f,k] of [[.24,1],[.40,-.7],[.54,.86]]){
   const p=r.point,dx=side*k*extent
   r.branch('M'+xy(p(f))+' Q'+xy(p(f+.10,dx*.24))+' '+xy(p(f+.235,dx)),f,.24,1.03,shadeNote(color,.76),.89)
  }
 }
 if(title==='Tulip'){
  // Draw the two sides of the cup, the three upper petals and two leaves.
  const forms=[
   ['M339 463 C228 432 193 339 211 241 Q225 182 194 153',
    'M194 153 C252 204 311 178 374 270 Q408 321 455 355',
    'M323 414 C237 359 289 262 223 193'],
   ['M461 466 C561 433 605 345 584 233 Q569 172 600 148',
    'M600 148 C541 201 482 176 431 253 Q401 307 332 364',
    'M476 422 C572 350 517 261 573 187'],
   ['M342.06 144.24 C366 119 391 119 404 83',
    'M404 83 C414 118 441 122 460.46 148.02',
    'M402 183 Q414 151 404 104'],
   ['M258 188 C261 144 295 134 289 101',
    'M289 101 C327 148 398 151 419 269',
    'M369 263 C352 200 343 173 302 127'],
   ['M540 183 C538 144 510 122 512 103',
    'M512 103 C484 152 395 158 369 263',
    'M419 269 C439 202 471 158 499 130'],
   ['M407 664 C270 634 171 582 99 362',
    'M99 362 C147 433 242 423 301 519 Q348 609 407 664',
    'M407 664 C288 580 272 494 134 413'],
   ['M408 626 C457 493 612 508 705 339',
    'M705 339 C665 522 598 601 408 626',
    'M409 625 C504 557 602 545 677 399']
  ]
  for(const {id,i,start,reply,next,span,color} of score){
   const [a,b,c]=forms[i],hand=i===1||i===4||i===6?-1:1
   const join=next+.27*span,left=i<2||i>4
   line(body,a,color,start,join,id,'call',left?2.14:1.94,hand*(left?5.1:4.2))
   line(body,b,color,reply,join,id,'answer',1.94,hand*3.95)
   if(i===2){
    line(detail,c,shadeNote(color,.70),nearest(start+.40*span),next+.48*span,id,'rib',1.34,1.3,false)
   }else rib(c,color,nearest(start+.35*span),next+.48*span,id,hand,left?21:13)
  }
  line(back,'M389 494 C366 557 442 595 394 721',score[6].color,late(0),last-.18,-1,'stem',2.1,4.6)
  line(back,'M394 721 C474 579 387 559 414 495',dark(score[6].color),late(.21),last,-1,'return',1.62,2)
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
   line(back,returnEdge,ink,nearest(start),next+.65*span,id,'suspension',1.61,3.8,true,.95)
   line(back,wing('M-2,-184 C-25,-112 -81,-64 0,0'),color,nearest(reply+.13*span),next+.81*span,id,'fold',1.8,4.1,false)
   const crease=wing('M-14,-1 Q16,-53 -2,-158')
   line(detail,crease,ink,nearest(reply+.24*span),next+.64*span,id,'crease',1.22,1.44,false)
   // The last chord completes the short, folded crown.
   const root=local(...radial(theta,82),theta,1+.04*bend,hand)
   const close=map(root,'M-28,5 Q-9,-17 1,-66 Q10,-19 28,5')
   line(pollen,close,ink,late(.54*i/n),last,id,'resolution',1.68,3.3*hand,true)

  }
 }
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  // Seek, pause and replay always use the media clock, including the dial.
  if(!orbit){
   orbit=paper.ownerSVGElement.querySelector('.dialOrbit')
   if(orbit)orbit.style.animation='none'
  }
  const travel=Math.max(0,Math.min(t,last))
  if(orbit)orbit.setAttribute('transform','rotate('+(45+travel*5)+')')
  for(const draw of jobs)draw(travel)
 }}
 illuminate=followNotes(letters,[...new Set(hue)],plan.performance)
}

return fineFlower
})()

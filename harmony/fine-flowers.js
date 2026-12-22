// Fine outlines follow each letter's paired notes. Audio is managed by the player.
const fineFlower=(()=>{
function fineFlower(title,paper,guides,notes,plan,letters,paths,node){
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
 if(title==='Tulip'&&plan.vivaldiMichaelMaster){
  const accents=[[0.151,431,1],[0.51,432,0.63],[0.882,161,0.73],[1.244,385,0.89],[1.61,385,0.67],[1.794,365,0.8],[2.34,324,1],[2.649,324,0.65],[2.983,215,0.66],[3.095,161,0.64],[3.841,161,0.61],[4.203,215,0.61],[4.537,576,1],[5.083,288,0.61],[5.261,288,0.68],[5.413,288,0.61],[5.632,324,0.8],[5.993,246,0.76],[6.178,365,0.79],[6.727,385,1],[7.453,288,0.67],[7.855,288,0.57],[8.734,322,0.6],[8.919,431,1],[9.073,432,0.7],[9.255,432,0.52],[9.649,161,0.73],[10.007,385,0.92],[10.381,257,0.67],[10.561,365,0.82],[11.104,324,1],[11.503,324,0.69],[11.846,161,0.64],[12.565,365,0.89],[12.72,365,0.63],[13.299,385,1],[13.597,385,0.59],[13.933,285,0.62],[14.038,431,0.68],[14.39,365,0.91],[14.754,248,0.79],[14.94,324,0.8],[15.158,324,0.65],[15.484,289,1],[15.683,288,0.69],[16.054,288,0.6],[16.353,288,0.64],[16.888,288,0.54],[17.248,192,0.53],[17.583,190,0.89],[17.681,431,1],[18.052,432,0.56],[18.408,218,0.72],[18.77,385,0.99],[19.317,365,0.84],[19.663,365,0.67],[19.861,219,1],[20.017,215,0.7],[20.273,217,0.61],[20.507,214,0.61],[20.591,432,0.66],[20.881,432,0.61],[21.325,249,0.99],[21.551,246,0.56],[22.058,324,1],[22.448,324,0.77],[22.784,324,0.89],[23.517,385,0.67],[23.676,161,0.7],[24.244,291,1],[24.534,288,0.74],[24.885,288,0.78],[24.992,246,0.68],[25.758,161,0.63],[26.111,163,0.68],[26.442,431,1],[26.811,432,0.48],[27.173,161,0.73],[27.318,161,0.63],[27.533,385,0.89],[27.896,161,0.67],[28.08,365,0.82],[28.226,365,0.63],[28.527,256,0.75],[28.631,324,1],[29.361,161,0.66],[29.751,161,0.59],[30.631,324,0.66],[30.841,324,1],[32.099,365,0.98],[32.766,385,1],[33.156,384,0.58],[33.619,215,0.72],[33.724,217,0.75],[33.832,161,0.84],[33.944,431,1]]
  notes=accents.map(([time,pitch,level])=>({time,pitch,level}))
 }
 const attacks=[...new Set(notes.map(q=>q.time))]
 const nearest=t=>attacks.reduce((a,b)=>Math.abs(a-t)<=Math.abs(b-t)?a:b)
 const last=plan.end,resolve=plan.resolution
 const late=u=>nearest(resolve+(last-resolve)*u)
 const dark=c=>shadeNote(c,.69)
 const duet=title==='Tulip'&&plan.vivaldiMichaelMaster
 const motions=new Map()
 function trace(parent,d,c,start,end,width,letter=-1,role='accent',band=0,opacity=1,showTip=true){
  start=Math.max(0,Math.min(start,last-.03))
  end=Math.min(last,Math.max(start+.03,end))
  const path=node('path',{d,stroke:c,'stroke-width':width,opacity,'stroke-linejoin':'round','data-start':start,'data-end':end,'data-letter':letter,'data-role':role},parent)
  const len=path.getTotalLength(),clock=duet?null:penTempo(start,end,notes,plan.stretch)
  const pen=showTip&&!duet?ringTip(guides,dark(c),.63):null,tails=[]
  const motion={}
  if(duet)motions.set(path,motion)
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
   const f=clamp((t-start)/(end-start)),u=duet?motion.position(t):.72*clock(f)+.28*(1-(1-f)**2)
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
  if(plan.vivaldiMichaelMaster){
   // Source seconds. Follow the media clock at any tempo. A chord can launch
   // several lines, and the sustained part continues underneath the replies.
   // Reverse the path itself when the phrase answers from the far end.
   function reverseCurve(d){
    const a=d.match(/[MCQ][^MCQ]+/g).map(x=>[x[0],x.slice(1).trim().split(/\s+/).map(Number)])
    let out='M'+a.at(-1)[1].slice(-2).join(' ')
    for(let j=a.length-1;j>0;j--){
     const [tag,pts]=a[j],start=a[j-1][1].slice(-2)
     out+=' '+tag+(tag==='Q'?pts.slice(0,2):pts.slice(2,4).concat(pts.slice(0,2))).concat(start).join(' ')
    }
    return out
   }
   const melody=notes
   const beat=i=>melody[i].time, land=39.12
   const used=new Set(),ribs=[]
   const play=(i,hit,until,d,role,width,band=0,alpha=1,shade=1)=>{
    const {id,color}=score[i]
    const group=role==='call'||role==='answer'?body:role==='stem'||role==='return'?back:detail
    used.add(hit)
    return line(group,d,shade===1?color:shadeNote(color,shade),beat(hit),until,id,role,width,band,true,alpha)
   }
   // Start at several different bearings. Each main stroke returns from its
   // exact endpoint, while the other hands continue through the phrase.
   const arcs=[
    [0,6,19,1,12], [0,12,23,3,19], [30,39,56,36,50],
    [19,29,43,23,40], [23,35,50,30,45],
    [2,16,30,6,23], [5,23,35,12,28]
   ]
   for(const [i,[a,b,c,r,s]] of arcs.entries()){
    const [up,down,vein]=forms[i],hand=[1,-1,1,1,-1,1,-1][i],long=i<2||i>4
    play(i,a,beat(b),up,'call',long?2.14:1.94,hand*(long?5.1:4.2))
    play(i,b,beat(c),down,'answer',1.94,hand*3.95)
    const stroke=play(i,r,beat(s),vein,'rib',1.35,1.5*hand,.94,.75)
    ribs.push({i,r,s,stroke})
   }
   play(6,0,beat(11),'M389 494 C366 557 442 595 394 721','stem',2.1,4.6)
   play(6,11,beat(24),'M394 721 C474 579 387 559 414 495','return',1.62,2,1,.69)
   // Alternating long folds and tighter turns inside the existing contours.
   // Deeper lines take the long arcs. The high voice crosses to the crown.
   const folds=[
    [0,4,10,'M305 445 C226 384 209 323 221 246 Q224 211 211 191'],
    [1,7,17,'M482 454 C562 397 593 335 577 244 Q570 198 590 175'],
    [5,8,18,'M402 651 Q199 594 120 417'],
    [6,10,21,'M411 615 C501 489 612 521 688 386'],
    [1,13,20,'M601 148 C571 189 498 204 472 245 Q435 298 423 315'],
    [0,14,23,'M195 154 C235 199 302 205 333 253 Q363 296 373 309'],
    [6,17,26,'M682 413 Q634 563 438 614'],
    [5,19,27,'M100 363 C159 456 230 434 286 531 C315 582 342 625 385 650'],
    [0,22,32,'M317 393 C258 341 276 280 248 224 Q291 241 303 284'],
    [1,25,35,'M475 405 C550 330 517 291 554 221 Q504 243 489 284'],
    [3,27,36,'M260 181 C284 159 291 134 289 101'],
    [5,28,39,'M398 657 C321 590 223 586 160 468 Q187 498 245 515'],
    [4,31,42,'M539 178 C519 162 511 135 512 103'],
    [6,33,44,'M411 621 C499 542 555 590 643 442 Q599 481 555 493'],
    [2,35,43,'M350 147 C361 138 397 123 404 83'],
    [0,37,47,'M341 349 C310 330 319 267 270 227 C320 241 359 307 361 333'],
    [1,39,51,'M454 352 C489 317 480 264 535 227 C481 243 443 308 439 331'],
    [2,43,52,'M404 83 C413 122 441 133 454 150'],
    [3,45,55,'M289 101 C315 155 385 166 403 242 Q412 264 415 292'],
    [4,47,57,'M512 103 C483 156 416 164 392 246 Q385 263 382 293'],
    [5,50,62,'M131 421 Q191 458 237 534 C257 574 315 593 346 612'],
    [1,52,61,'M541 399 Q581 330 564 269 Q553 298 547 339'],
    [0,53,63,'M251 392 Q218 327 233 263 Q249 306 251 338'],
    [6,56,66,'M678 396 Q612 455 576 521 Q547 559 478 579'],
    [2,58,65,'M377 172 Q402 148 404 102 Q406 148 431 170'],
    [4,61,69,'M501 134 C480 179 440 178 424 221 Q430 189 463 166'],
    [3,63,71,'M303 133 C321 177 370 177 380 221 Q365 187 336 166'],
    [0,66,75,'M322 431 C273 404 234 352 239 307 Q253 355 291 380'],
    [6,69,77,'M669 432 C649 524 534 605 448 611 Q523 585 558 549'],
    [1,71,81,'M482 442 C539 405 569 352 559 306 Q552 350 519 378'],
    [5,73,83,'M143 455 C210 547 302 609 364 642 Q288 615 253 572'],
    [3,75,84,'M304 128 Q291 154 286 194 Q306 185 312 160'],
    [4,77,87,'M500 131 Q513 155 518 192 Q502 183 492 158'],
    [2,80,89,'M389 206 Q400 174 403 146 Q407 177 418 201'],
    [5,84,90,'M362 627 C319 603 292 526 232 490 C264 528 272 560 304 571'],
    [6,86,92,'M446 591 C501 542 554 531 600 470 C555 499 542 521 513 532'],
    [1,88,93,'M462 344 C523 289 489 276 506 258 Q465 277 449 330'],
    [0,89,94,'M343 344 C282 289 313 276 298 255 Q339 279 353 333'],
    [3,90,95,'M325 218 C306 193 333 171 362 231'],
    [4,91,95,'M478 212 C490 189 471 174 440 230']
   ]
   folds.forEach(([i,h,k,d],idx)=>{
    const hand=[1,-1,1,1,-1,1,-1][i]
    const inward=melody[h].pitch<melody[h-1].pitch||melody[h].pitch===melody[h-1].pitch&&idx%2===1
    play(i,h,beat(k),inward?reverseCurve(d):d,'fold',1.23+.23*melody[h].level,hand*1.1,.76,idx%3===0?.78:.95)
   })
   // Let the four notes of the roll fan out around the dial. Complete the
   // long closing contours as the chord dies away, then hold still.
   play(5,92,36.97,'M344 618 C280 620 190 537 155 476 Q224 572 323 594','cadence',1.35,1.1,.78,.90)
   play(6,93,37.65,'M482 591 C559 590 635 517 662 446 Q607 538 522 558','cadence',1.35,-1.1,.78,.90)
   play(0,94,38.72,'M316 410 C269 378 266 310 256 267 C288 277 290 340 329 364','cadence',1.56,1.5,.92,.90)
   play(1,95,land,'M479 410 C533 373 531 314 546 262 C514 278 507 342 474 368','cadence',1.56,-1.5,.92,.90)
   // The moving ribs pass the melody from one side to the other.
   // Each remaining onset gets its own independent curved response.
   const counts=Array(7).fill(0)
   let prev=-1,older=-1
   const turns=[.09,.29,.48,.17,.59,.39,.66,.24,.54,.13,.44,.34,.69]
   for(let h=0;h<melody.length;h++){
    if(used.has(h))continue
    const {time:t,level,pitch}=melody[h],rise=pitch>=melody[Math.max(0,h-1)].pitch
    const space=beat(h+1)-t
    const rank=({i,r,s})=>{
     const high=i>=2&&i<=4, low=i>=5
     const answer=(pitch>350?high:pitch<250?low:!high&&!low)
     return (i===prev?9:0)+(i===older?.82:0)+counts[i]/[9,9,3,5,5,8,8][i]*4
      +(answer?-.8:0)+((i*3+h*7)%11)*.044+(t<beat(s)?.6:0)
    }
    const pool=ribs.filter(q=>t>beat(q.r)+.25)
    pool.sort((a,b)=>rank(a)-rank(b))
    const {i,stroke,r,s}=pool[0]
    older=prev;prev=i
    const j=counts[i]++
    const f=Math.min(turns[j%turns.length],.76*(t-beat(r))/(beat(s)-beat(r)))
    const hand=[1,-1,1,1,-1,1,-1][i]*(j%2?-1:1)
    const w=hand*[27,27,9,14,14,24,23][i]*(.70+.28*level)
    const L=Math.min(1-f-.025,(i===2?.30:.17)+Math.min(.23,space*.39))
    const p=(a,b)=>xy(stroke.point(f+L*a,w*b))
    const d='M'+p(0,0)+' C'+p(.32,.12)+' '+p(.72,1.02)+' '+p(1,.83)
    const time=Math.min(.99,Math.max(.46,space*1.8))*(i===2?.8:1)
    play(i,h,t+time,rise?d:reverseCurve(d),'answerVein',1.07+.22*level,0,.77,rise?.84:.71)
   }
  }else{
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
 if(duet){
  // Score times stay in the original recording, so changing the playback rate
  // carries the drawing, the pauses and the replies together.
  const T=notes.map(n=>n.time).concat([34.62,35.38,36.24,37.11,38.12,39.12])
  // Each row gives the stroke, entry, landing and any rests within the line.
  // A rest suspends the hand at its current point. It never resets its path.
  const lead=[
   [2,0,5,2,3], [3,5,12,8,10],
   [0,12,16], [1,16,19], [24,19,23,20,21],
   [14,23,30,25,26], [15,30,35,31,32],
   [8,35,37], [9,37,41,38,39], [20,41,43],
   [6,43,45], [7,45,47], [18,47,50],
   [21,50,54,51,52], [25,54,58], [29,58,62,59,60], [26,62,64],
   [28,64,66], [31,66,68], [38,69,71], [41,71,73], [49,73,75],
   [46,75,78], [44,78,81], [52,81,84], [51,84,86], [58,86,88],
   [60,88,89], [63,89,95,91,92], [65,95,101]
  ]
  const reply=[
   [4,0,6,1,2,4,5], [5,6,12,7,8,10,11],
   [16,12,16,14,15], [17,16,19,17,18], [23,19,23,21,22],
   [12,23,29,24,25,27,28], [13,29,35,32,33],
   [10,36,39], [11,39,43,40,41], [19,43,46], [37,46,48], [40,48,50],
   [22,50,55,53,54], [36,55,59], [34,59,62], [30,62,64],
   [27,64,67,65,66], [32,67,69], [39,69,71], [42,71,73], [48,74,75],
   [43,75,79,76,77], [45,79,81], [50,81,84], [53,84,86], [57,86,88],
   [59,88,89], [64,90,95], [66,95,101]
  ]
  // Unmarked, lighter details answer in short phrases. Leave the opening clear.
  const details=[
   [68,16,17],[70,18,19],[71,19,20],[78,20,21],[79,21,22],[80,22,23],
   [89,26,27],[91,27,28],[92,29,30],[95,30,31],[105,33,34],
   [33,37,39],[35,39,40],[74,41,42],[75,42,43],
   [76,45,46],[84,47,48],[100,49,50],
   [67,52,53],[69,54,55],[72,56,58],[73,58,60],[82,60,62],[77,62,63],
   [54,64,65],[55,65,66],[47,66,67],[81,67,68],[83,68,69],
   [56,69,70],[85,70,71],[86,71,72],[93,72,73],[98,73,74],[102,74,75],
   [87,75,76],[88,76,78],[90,78,80],[94,80,82],[96,82,84],
   [97,84,85],[99,85,86],[104,86,87],
   [101,88,89],[103,89,90],[61,90,92],[62,92,95]
  ]
  const all=[...paper.querySelectorAll('path[data-start]')]
  // Integrate the hand's speed along a single curve. An accent gives the
  // active hand a push; between attacks it keeps moving, except at a rest.
  const ramp=x=>clamp(x)**2*(3-2*clamp(x))
  function phrasing(a,b,rests,side){
   const start=T[a],end=T[b],duration=end-start
   const taps=notes.slice(a,b)
   const steps=Math.max(72,Math.ceil(200*duration)),step=duration/steps
   const edge=Math.min(.10,duration*.17)
   const integral=new Float64Array(steps+1)
   for(let j=0;j<steps;j++){
    const time=start+(j+.5)*step
    let pressure=.79
    for(const tone of taps){
     const offset=time-tone.time
     if(offset<-.055||offset>.38)continue
     const previous=notes[Math.max(0,notes.indexOf(tone)-1)]
     const lift=side===1?tone.pitch<previous.pitch:tone.pitch>=previous.pitch
     const width=Math.min(.125,duration*.29)
     const z=offset/width-.44
     pressure+=(lift?1.46:.79)*tone.level*Math.exp(-1.38*z*z)
    }
    if(a===95)pressure*=.23+1.38*(1-(time-start)/duration)**1.65
    let flow=ramp((time-start)/edge)*ramp((end-time)/edge)
    for(let i=0;i<rests.length;i+=2){
     const out=T[rests[i]],back=T[rests[i+1]]
     const brake=Math.min(.14,(out-start)*.32),push=Math.min(.095,(end-back)*.25)
     flow*=time<=out?ramp((out-time)/brake):ramp((time-back)/push)
    }
    integral[j+1]=integral[j]+flow*pressure
   }
   return t=>{
    if(t<=start)return 0
    if(t>=end)return 1
    const x=(t-start)/step,j=Math.min(steps-1,Math.floor(x))
    return (integral[j]+(x-j)*(integral[j+1]-integral[j]))/integral[steps]
   }
  }
  const solo=[]
  for(const [side,part] of [lead,reply,details].entries()){
   for(const [id,a,b,...rests] of part){
    const path=all[id],at=phrasing(a,b,rests,side)
    path.dataset.start=T[a]
    path.dataset.end=T[b]
    path.dataset.hand=['lead','reply','vein'][side]
    motions.get(path).position=at
    if(side===0)solo.push({path,at,a:T[a],b:T[b],len:path.getTotalLength()})
   }
  }
  // Reuse one unfilled ring on the lead stroke. Keep it on the pen for
  // continuous turns. Lift it between unconnected paths, never through space.
  const ring=node('circle',{r:3.3,fill:'none','stroke-width':1.25,visibility:'hidden'},guides)
  const joined=(x,y)=>{
   if(!x||!y||x.b!==y.a)return false
   const p=x.path.getPointAtLength(x.len),q=y.path.getPointAtLength(0)
   return Math.hypot(p.x-q.x,p.y-q.y)<.25
  }
  solo.forEach((s,i)=>{
   s.pickup=!joined(solo[i-1],s)
   s.lift=!joined(s,solo[i+1])
  })
  jobs.push(t=>{
   const s=solo.find(x=>x.a<=t&&t<x.b)
   if(!s){ring.setAttribute('visibility','hidden');return}
   const f=s.at(t)
   const fade=Math.min(.096,(s.b-s.a)*.23)
   const opacity=(s.pickup?ramp((t-s.a)/fade):1)*(s.lift?ramp((s.b-t)/fade):1)
   const p=s.path.getPointAtLength(s.len*f)
   ring.setAttribute('cx',p.x);ring.setAttribute('cy',p.y)
   ring.setAttribute('stroke',shadeNote(s.path.getAttribute('stroke'),.71))
   ring.setAttribute('opacity',opacity)
   ring.setAttribute('visibility',opacity>.01?'visible':'hidden')
  })
 }
 let orbit
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  // Seek, pause and replay always use the media clock, including the dial.
  if(!orbit){
   orbit=paper.ownerSVGElement.querySelector('.dialOrbit')
   if(orbit)orbit.style.animation='none'
  }
  const travel=Math.max(0,Math.min(t,plan.vivaldiMichaelMaster?39.12:last))
  if(orbit)orbit.setAttribute('transform','rotate('+(45+travel*5)+')')
  for(const draw of jobs)draw(travel)
 }}
 illuminate=followNotes(letters,[...new Set(hue)],plan.performance)
}

return fineFlower
})()

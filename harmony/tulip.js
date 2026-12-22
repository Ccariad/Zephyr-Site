function drawVivaldiTulip(svg,plan,letters,paths){
 const NS=svg.namespaceURI,END=41.7778125,factor=plan.end/END,pi=Math.PI,jobs=[];
 const reference=!!plan.vivaldiMichaelMaster&&letters.map(e=>e.c).join('')==='MICHAEL'&&letters.length===7&&letters.every(e=>!e.v);
 svg.setAttribute('viewBox','0 0 800 800');svg.setAttribute('aria-label','Tulip · Vivaldi');svg.replaceChildren();
 const packed=[176,10000,552,2390,696,2368,904,5619,1264,7282,1632,4825,1808,5936,2360,9503,2456,3101,2648,2831,2808,2773,3096,3799,3616,2411,3856,2346,4224,3121,4560,10000,5128,2464,5280,3566,5440,3518,5648,5445,6008,6521,6192,5882,6736,9189,7200,2629,7472,3938,7880,3086,8936,10000,9664,5824,10024,7469,10384,3614,10576,5809,10960,2686,11120,9389,11216,3393,11408,2908,11512,3378,11768,2781,11864,3242,12312,2737,12576,6491,12752,2189,13320,10000,13664,2750,14048,3977,14400,8080,14768,5826,14952,5519,15368,2903,15496,10000,15960,3204,16232,3334,16392,3462,16616,2492,16976,2751,17296,2571,17592,4195,17696,10000,18056,2632,18424,6421,18528,3252,18784,7649,19144,3006,19336,6566,19544,2308,19744,2423,19880,10000,20304,3237,20616,3293,20968,3187,21344,9950,21560,3513,22080,10000,22480,3371,22800,7558,23536,3863,24264,10000,24608,3131,25000,4997,25216,3009,25808,2441,26136,2281,26464,10000,27040,2613,27192,4307,27544,7247,27696,2530,27920,4570,28096,6182,28248,3015,28640,9446,28784,3016,28984,3634,29176,3051,29384,4619,29776,2574,30648,2770,30856,10000,30984,3377,31784,3116,32120,8779,32784,9248,33208,3171,33632,3777,33736,3957,33840,7480,33960,10000,34256,2459,34760,3415,34912,3004,35176,2751,35352,3004,35520,3281,35712,3100,35912,3011,36112,3121,36352,2812,36560,2553,36752,3050,37112,2547,37560,2191];const measured=Array.from({length:packed.length/2},(_,i)=>({time:packed[2*i]/1000,level:packed[2*i+1]/10000}));
 const NOTES=plan.vivaldiMichaelMaster?measured:plan.events.map(e=>({time:e.time/factor,level:e.level||.25})).filter(e=>Number.isFinite(e.time)&&e.time>=0&&e.time<END).sort((a,b)=>a.time-b.time);
 if(!NOTES.length)NOTES.push({time:0,level:1});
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

function strokeClock(start,end,accents,decay){
 const span=end-start,ticks=128,dist=new Float64Array(ticks+1)
 const taps=accents.filter(p=>p.time>start&&p.time<end)
 const width=Math.min(decay,span*.22)
 for(let j=1;j<=ticks;j++){
  const u=(j-.5)/ticks,t=start+u*span
  let speed=.76+.24*Math.sin(Math.PI*u)
  for(const a of taps){
   const age=(t-a.time)/width
   speed+=Math.min(1.5,a.level*3.7)*Math.exp(-((age-.18)**2))
  }
  dist[j]=dist[j-1]+speed
 }
 const attack=Math.min(.085,span*.23)
 const jump=Math.min(.155,span*.29)
 return u=>{
  if(u<=0||u>=1)return u
  const i=Math.floor(u*ticks),x=u*ticks-i
  const p=(dist[i]*(1-x)+dist[i+1]*x)/dist[ticks]
  return (1-jump)*p+jump*Math.expm1(-span*u/attack)/Math.expm1(-span/attack)
 }
}
function penTempo(a,b,notes,stretch){
 const clock=strokeClock(a,b,notes,.095*stretch)
 const span=b-a,attack=Math.min(.085,span*.23),jump=Math.min(.155,span*.29)
 return f=>f<=0||f>=1?f:.11*f+.89*(clock(f)-jump*Math.expm1(-span*f/attack)/Math.expm1(-span/attack))/(1-jump)
}


const node=(tag,attrs,parent=svg)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e;};
const host=node('g',{id:'melody','data-flower':'Tulip',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}),paper=node('g',{},host),guides=node('g',{id:'roseGuide','pointer-events':'none'});
const layer=()=>node('g',{},paper),back=layer(),body=layer(),detail=layer();
const dark=c=>shadeNote(c,.55), ink='#28343b';
const scratch=node('path',{visibility:'hidden',fill:'none'}),xy=p=>p.map(n=>n.toFixed(3)).join(' ');
const near=(t,lo=0,hi=END)=>{if(!Number.isFinite(t))t=lo;if(hi<lo)return Math.max(0,Math.min(END,hi));const q=NOTES.filter(n=>n.time>=lo&&n.time<=hi);return q.length?q.reduce((a,b)=>Math.abs(a.time-t)<=Math.abs(b.time-t)?a:b).time:Math.max(lo,Math.min(hi,t));};
const finish=Math.min(END-.18,Math.max(NOTES.at(-1).time+.48,END-.65));
function sample(d){scratch.setAttribute('d',d);const len=scratch.getTotalLength();const n=Math.max(20,Math.ceil(len/1.6));return Array.from({length:n+1},(_,i)=>{const p=scratch.getPointAtLength(len*i/n);return [p.x,p.y]});}
function pathD(p){return p.map((q,i)=>(i?'L':'M')+xy(q)).join(' ')}
function makeJob(parent,points,c,start,end,w,alpha,tip,role,owner){
 end=Math.min(finish,Math.max(start+.12,end));if(!(end>start))return null;
 const d=pathD(points),path=node('path',{d,stroke:c,'stroke-width':w,'stroke-opacity':alpha,pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,visibility:'hidden'},parent);
 const clock=penTempo(start,end,NOTES,Math.max(.75,Math.min(2.7,(end-start)/2.6)));
 const progress=f=>f<=0?0:f>=1?1:.82*clock(f)+.18*f;
 const pen=tip?ringTip(guides,dark(c),.52):null;
 const o={points,c,start,end,w,alpha,tip,role,owner,progress,path,pen};jobs.push(o);return o;
}
function pos(p,u,off=0){const j=Math.max(0,Math.min(p.length-1,u*(p.length-1))),i=Math.min(p.length-2,Math.floor(j)),v=j-i,a=p[i],b=p[i+1],x=a[0]+v*(b[0]-a[0]),y=a[1]+v*(b[1]-a[1]);let dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;return [x-off*dy/n,y+off*dx/n]}
function curve(parent,d,c,a,b,w,alpha,tip,role,owner,reverse=false){const p=sample(d);if(reverse)p.reverse();return makeJob(parent,p,c,a,b,w,alpha,tip,role,owner);}
function timeAt(o,u){let a=0,b=1;for(let i=0;i<22;i++){const m=(a+b)/2;if(o.progress(m)<u)a=m;else b=m;}return o.start+(o.end-o.start)*b;}
function offsetEdge(o,band,count){
 const p=o.points;for(let k=1;k<=count;k++){
  const frac=k/(count+1),a=near(o.start+.10+.62*frac,o.start,Math.min(o.end-.28,o.start+1.05)),b=Math.min(finish,o.end+.22*frac);
  const pts=p.map((_,i)=>{const u=i/(p.length-1),v=band*frac*Math.sin(pi*u)**1.4*(.83+.17*Math.sin(3*pi*u));return pos(p,u,v);});
  makeJob(body,pts,o.c,a,b,.68+(k%3===0?.24:0),.30+.36*(1-frac),false,'edge filament',o.owner);
 }
}
function branch(o,c,side,n,extent){
 for(let k=0;k<n;k++){
  const u=.13+.62*k/n,dist=side*extent*Math.sin(pi*u),p=o.points;
  const d='M'+xy(pos(p,u))+' Q'+xy(pos(p,u+.075,dist*.72))+' '+xy(pos(p,u+.18,dist));
  const ready=timeAt(o,u),a=near(ready+.16,ready,Math.min(finish-.16,ready+.5));
  const b=Math.min(finish,a+.62+.55*(k%3)/2);
  if(b>a+.10)curve(detail,d,k%4===0?ink:dark(c),a,b,k%4===0?1.18:1.05,.84,false,'vein',o.owner);
  if(k%2===0){const d2='M'+xy(pos(p,u))+' Q'+xy(pos(p,u+.047,dist*.42))+' '+xy(pos(p,u+.09,dist*.72));let a2=near(a+.25,a,Math.min(finish-.12,a+.55));if(a2+.14<finish)curve(detail,d2,c,a2,Math.min(finish,a2+.52),.78,.83,false,'fine vein',o.owner);}
 }
}
const templates=[
 ['M398 459 C320 385 218 270 285 185 C329 128 291 93 365 61','M365 61 C425 125 456 192 437 266 C420 353 417 415 398 459','M398 459 C375 352 316 269 337 184 Q364 120 365 61','M285 185 C320 288 403 241 437 266','M365 61 C343 99 429 163 399 225 Q379 272 398 313'],
 ['M398 459 C281 438 176 359 150 246 C134 184 90 154 64 194','M64 194 C92 126 195 133 235 198 C309 247 312 350 398 459','M398 459 C282 348 245 261 171 204 Q110 154 64 194','M150 246 C162 329 266 306 314 374','M64 194 C106 220 186 174 203 248 Q214 306 260 333'],
 ['M398 459 C413 372 490 283 461 195 C443 141 458 111 507 81','M507 81 C559 154 612 198 569 278 C543 352 470 421 398 459','M398 459 C481 362 528 282 512 203 Q502 142 507 81','M461 195 C472 249 544 222 569 278','M507 81 C475 154 584 176 551 239 Q529 276 503 305'],
 ['M398 459 C266 495 154 457 88 388 C43 345 64 291 112 313','M112 313 C172 279 250 308 278 356 C322 405 351 437 398 459','M398 459 C258 439 177 393 112 313','M88 388 C166 429 232 350 278 356','M112 313 C100 357 212 360 234 401 Q268 438 332 441'],
 ['M398 459 C518 500 637 464 713 374 C743 342 746 315 725 296','M725 296 C653 258 573 276 537 326 C484 381 442 434 398 459','M398 459 C532 448 623 377 725 296','M713 374 C631 417 596 341 537 326','M725 296 C712 344 627 324 601 383 Q557 421 492 444'],
 ['M398 459 C344 354 385 287 433 223 C451 195 466 167 449 146','M449 146 C507 177 533 244 503 307 C475 363 432 413 398 459','M398 459 C403 361 458 306 462 242 Q468 196 449 146','M433 223 C448 278 501 259 503 307','M449 146 C427 197 507 213 481 268 Q465 307 443 324'],
 ['M398 459 C500 425 563 337 586 254 C608 191 650 165 685 134','M685 134 C741 221 702 305 655 353 C583 433 489 473 398 459','M398 459 C526 429 606 340 637 255 Q662 191 685 134','M586 254 C598 323 647 290 655 353','M685 134 C649 182 706 237 670 291 Q642 325 619 347']
];

const n=Math.max(7,letters.length),owner=i=>reference?i:Math.min(letters.length-1,Math.floor(i*letters.length/n));
const eventHue=letters.map(e=>digitOf(e)===0?'#a0a6a9':jewel(e));
const hue=Array.from({length:n},(_,i)=>eventHue[owner(i)]);
const forms=Array.from({length:n},(_,i)=>{
 if(reference)return templates[i];
 const e=letters[owner(i)],k=e.k||0,code=e.c.charCodeAt(0)||0,base=templates[Math.floor(i*7/n)%7],spread=n>7?Math.max(.48,7/n):1;
 const angle=.035*((code+i*3)%7-3)+.1*((i*7/n)%1-.5),scale=.91+.025*((code+3*k+i)%7);
 return base.map(d=>d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,(_,x,y)=>{const a=(+x-398)*spread*scale,b=(+y-459)*scale;return (398+a*Math.cos(angle)-b*Math.sin(angle)).toFixed(2)+' '+(459+a*Math.sin(angle)+b*Math.cos(angle)).toFixed(2)}));
});
const stem='M366 738 C309 671 394 568 398 459';
const stemReturn='M398 459 C426 547 349 653 366 738';
const leafL=['M366 687 C244 698 120 612 145 518','M145 518 C219 559 301 575 366 687','M366 687 C293 621 210 598 145 518'];
const leafR=['M377 636 C490 638 631 556 727 510','M727 510 C643 482 522 501 466 548 Q415 592 377 636','M377 636 C505 588 602 526 727 510'];
const first=NOTES[0].time;
const starts=reference?[first,near(3.4,1.4,5.4),near(7.9,5.5,10.0),near(13.3,10.2,15.3),near(19.0,16,21.2),near(24.2,21.5,26.6),near(29.3,27,31.5)]:Array.from({length:n},(_,i)=>{const e=letters[owner(i)],a=plan.performance.find(q=>q.id===e.id&&!q.answer)?.time/factor,b=plan.performance.find(q=>q.id===e.id&&q.answer)?.time/factor;return Math.min(finish-3,near(Number.isFinite(a)?a+((i*letters.length/n)%1)*Math.max(.2,(b-a)||1):i*30/n,0,finish-3))});
curve(back,stem,hue[n-1],first,near(8.5),1.7,.95,true,'stem',n-1);
curve(back,leafR[1],hue[n-1],first,near(6.5),1.9,.92,true,'leaf outline',n-1);
curve(back,'M82 382 C89 235 216 164 337 184 Q445 189 466 286',hue[1],near(first+.1),near(8.0),1.3,.74,false,'suspension',1);
for(let i=0;i<n;i++){
 const [left,right,mid,cross,turn]=forms[i],c=hue[i],a=starts[i],next=starts[i+1]??near(35),b=near(Math.min(finish-1.4,a+7.0),a+3.5,Math.min(finish-1.25,a+8.0));
 const ans=near(a+1.65,a+.7,Math.min(b-.6,a+3));
 const main=curve(body,left,c,a,b,2.5,.99,true,'long contour',i,i%2===1||i===0);
 const reply=curve(body,right,c,ans,Math.min(finish-.8,b+1.2),2.2,.97,true,'answer contour',i,i%2===1||i===0);
 offsetEdge(main,i%2?-25:25,n>14?4:12);offsetEdge(reply,i%2?16:-16,n>14?3:8);
 const r=near(a+1.15,a+.55,Math.min(b-.3,a+2.5));
 const rib=curve(detail,mid,ink,r,Math.min(finish-.45,b+2.2),1.45,.81,false,'rib',i);
 curve(detail,mid,dark(c),r,Math.min(finish-.45,b+2.2),.83,.87,false,'colored rib',i);
 branch(rib,c,1,n>14?3:8,42);branch(rib,c,-1,n>14?3:7,32);
 const at=near(a+3.1,a+1.9,Math.min(finish-.5,a+4.7));
 curve(detail,cross,dark(c),at,Math.min(finish,at+2.7),1.42,.89,false,'short answering line',i,i%2===0);
 const at2=near(a+4.25,a+3.0,Math.min(finish-.4,a+5.9));
 curve(back,turn,c,at2,Math.min(finish,at2+3.5),1.25,.78,false,'return line',i,i%2===1);
}
for(const [j,set,id] of [[0,leafL,2],[1,leafR,n-1]]){
 const c=hue[id],a=near(j?30.7:7.8),b=j?finish:near(17.8);
 const edge=curve(body,set[0],c,a,b,2.25,.98,true,'leaf contour',id,j===0);offsetEdge(edge,j?-16:16,8);
 if(j===0){const q=curve(body,set[1],c,near(a+1.4),b+1.1,2.0,.93,true,'leaf reply',id,true);offsetEdge(q,-10,6);}
 const rib=curve(detail,set[2],ink,near(a+.5),Math.min(finish-.3,b+1.4),1.35,.8,false,'leaf rib',id);
 branch(rib,c,1,6,24);branch(rib,c,-1,5,22);
}
curve(body,stemReturn,ink,near(34.8),finish,1.8,.9,true,'final stem',n-1);
const oldOrder=jobs.map(o=>({start:o.start,end:o.end,points:o.points.slice()}));
const lengthOf=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
const frac=(n)=>((Math.sin(n*91.731+17.47)*43758.5453)%1+1)%1;
const snap=(t,lo,hi)=>{if(hi<lo)return lo;return near(Math.max(lo,Math.min(hi,t)),lo,hi)};
const endLimit=finish;
function resetJob(o,a,b,reverse=false){
 a=Math.max(0,Math.min(endLimit-.16,a));b=Math.min(endLimit,Math.max(a+.15,b));
 if(reverse){o.points=o.points.slice().reverse();o.path.setAttribute('d',pathD(o.points));}
 o.start=a;o.end=b;
 const duration=b-a;
 const clock=penTempo(a,b,NOTES,Math.max(.90,Math.min(3.15,duration/2.3)));
 const blend=duration>2.2?.72:.58;
 o.progress=f=>f<=0?0:f>=1?1:clamp(blend*clock(f)+(1-blend)*f);
}
function atPoint(o,point){let n=0,err=Infinity;for(let k=0;k<o.points.length;k++){const d=(o.points[k][0]-point[0])**2+(o.points[k][1]-point[1])**2;if(d<err){err=d;n=k;}}return n/(o.points.length-1);}
let edge=null,rib=null,edgeIndex=0,veinIndex=0,previousVein=null;
for(let i=0;i<jobs.length;i++){
 const o=jobs[i],before=oldOrder[i],r=o.role,id=o.owner,L=lengthOf(o.points),rnd=frac(i+1),rnd2=frac(i+51);
 if(r==='long contour'||r==='answer contour'){
  const reply=r==='answer contour';
  const a=reply?snap(starts[id]+[.95,2.55,.62,2.35,1.15,2.1,1.65][id%7],starts[id]+.28,Math.min(endLimit-2,starts[id]+3.2)):starts[id];
  const d=(reply?[5.0,7.85,5.1,8.25,4.95,7.25,5.9]:[8.25,4.85,8.9,5.45,8.35,5.65,7.6])[id%7];
  const b=snap(a+d,a+Math.min(2.9,d*.58),Math.min(endLimit-.52,a+d+.65));
  const rev=[false,true,false,true,true,false,false][id%7];
  resetJob(o,a,b,rev);edge=o;edgeIndex=0;
 }else if(r==='stem'||r==='leaf outline'||r==='leaf contour'||r==='leaf reply'||r==='final stem'){
  let a=before.start,b=before.end,rev=false;
  if(r==='stem'){a=snap(.55,.38,1.0);b=snap(10.2,8.5,11.2);rev=true;}
  else if(r==='leaf outline'){a=snap(.9,.55,1.4);b=snap(5.65,4.2,6.5);rev=true;}
  else if(r==='leaf contour'&&id===2){a=snap(6.9,6.2,8.1);b=snap(15.96,14.5,16.8);rev=true;}
  else if(r==='leaf reply'){a=snap(10.05,8.9,11.6);b=snap(18.8,17.3,19.6);}
  else if(r==='leaf contour'){a=snap(30.85,29.4,31.8);b=endLimit-.96;}
  else{a=snap(35.35,34.7,36.3);b=endLimit;}
  resetJob(o,a,b,rev);edge=o;edgeIndex=0;
 }else if(r==='edge filament'){
  const k=edgeIndex++;
  const a=snap(edge.start+.25+2.55*rnd,edge.start+.12,Math.min(endLimit-.55,edge.start+3.5));
  const d=Math.max(.9,Math.min(8.4,(L/Math.max(1,lengthOf(edge.points)))*(edge.end-edge.start)*(.63+.62*rnd2)));
  const b=Math.min(endLimit-.06,a+d);
  resetJob(o,a,b,(k%4===1||k%7===4));
 }else if(r==='rib'||r==='leaf rib'){
  const home=r==='rib'?starts[id]:before.start;
  const a=snap(home+.7+1.15*rnd,Math.max(0,home+.25),Math.min(endLimit-2.4,home+2.5));
  const b=Math.min(endLimit-.75,a+(r==='leaf rib'?7.2:5.5+2.1*rnd2));
  resetJob(o,a,b,id%3===1);rib=o;veinIndex=0;previousVein=null;
 }else if(r==='colored rib'){
  const flip=Math.hypot(o.points[0][0]-rib.points[0][0],o.points[0][1]-rib.points[0][1])>1;
  resetJob(o,rib.start,rib.end,flip);o.progress=rib.progress;
 }else if(r==='vein'||r==='fine vein'){
  const u=atPoint(rib,o.points[0]),ready=timeAt(rib,u),delay=.04+.40*rnd;
  const lo=Math.min(endLimit-.20,ready),hi=Math.min(endLimit-.17,lo+.58);
  const a=snap(ready+delay,lo,hi);
  const duration=(r==='fine vein'?.33:.51)+Math.min(1.25,L/98)*(.65+.78*rnd2);
  resetJob(o,a,Math.min(endLimit-.04,a+duration));
  veinIndex++;
 }else{
  const a=snap(before.start+.9*(rnd-.42),Math.max(0,before.start-.6),Math.min(endLimit-.4,before.start+1.35));
  const d=Math.max(.75,Math.min(5.8,(before.end-before.start)*(.60+.72*rnd2)));
  resetJob(o,a,Math.min(endLimit,a+d),rnd>.5);
 }
}
const maxR=Math.max(...jobs.map(o=>Math.max(...o.points.map(p=>Math.hypot(p[0]-400,p[1]-400)))));
const fit=Math.min(1,332/maxR),transform='translate(400 400) scale('+fit+') translate(-400 -400)';
paper.setAttribute('transform',transform);guides.setAttribute('transform',transform);
scratch.remove();host.dataset.tulipCenter=(400-2*fit)+' '+(400+59*fit);
 paths.rosePen={list:[{alpha:1}],paint(t){const clock=t/factor;for(const o of jobs){const f=clamp((clock-o.start)/(o.end-o.start)),u=o.progress(f);o.path.setAttribute('visibility',u?'visible':'hidden');o.path.setAttribute('stroke-dashoffset',1-u);o.pen?.(u>0&&u<1?o.path.getPointAtLength(o.path.getTotalLength()*u):null,u>0&&u<1?1:0)}}};
 illuminate=followNotes(letters,[...new Set(eventHue)],plan.performance);
 host.dataset.tulipPaths=String(jobs.length);host.dataset.tulipRadius=String(fit*maxR);host.dataset.tulipEnd=String(Math.max(...jobs.map(o=>o.end))*factor);
}

// Three pendant Brugmansia blooms, drawn on the performed piano timeline.
function drawChopinTrumpets(paper,guides,notes,plan,letters,paths,node){
 const colors=letters.map(jewel), n=letters.length, jobs=[];
 const times=[...new Set(notes.map(e=>e.time))], last=times.length-1;
 const decay=.085*plan.nocturne.factor;
 const move=(v,dt)=>.14*dt+v*decay*(1-Math.exp(-dt/decay));
 // Integrate each hand once. Replaying and seeking use exactly the same curves.
 const hands=[false,true].map(left=>{
  const v=new Float64Array(last+1),d=new Float64Array(last+1);
  let i=0;
  for(const e of notes){
   if(times[i]<e.time)i++;
   v[i]+=(left===e.left?1:.27)*(e.velocity/70)**1.55;
  }
  for(i=1;i<=last;i++){
   const dt=times[i]-times[i-1];
   d[i]=d[i-1]+move(v[i-1],dt);
   v[i]=Math.min(4,v[i]+v[i-1]*Math.exp(-dt/decay));
  }
  return {d,v,now:0};
 });
 const coda=Math.max(1,times.findIndex(t=>t>=plan.coda));
 const beat=x=>Math.min(last,Math.round(x<=1?x*coda:coda+(x-1)*(last-coda)));
 const seed=letters.reduce((s,e)=>Math.imul(s^(e.c?.codePointAt(0)||e.k),16777619)>>>0,243);
 function line(d,id,start,end,width,opacity=1,lead=false,bass=false){
  id%=n;
  const a=Math.min(last-1,beat(start)),b=Math.max(a+1,beat(end)),h=hands[+bass];
  const col=colors[id], edge=inkFor(letters[id]);
  const stroke=width>=2?edge:width>=1.35||digitOf(letters[id])===0?jewelEdge(letters[id]):col;
  const path=node('path',{d,fill:'none',stroke,'stroke-width':width,opacity,'data-letter':id,'data-start':times[a],'data-end':times[b]},paper);
  const length=path.getTotalLength(),tip=lead?ringTip(guides,edge,.48):null;
  path.setAttribute('stroke-dasharray',length+' '+(length+2));
  let prev=-1;
  jobs.push(()=>{
   const f=Math.max(0,Math.min(1,(h.now-h.d[a])/(h.d[b]-h.d[a])));
   if(f===prev)return;
   prev=f;
   path.setAttribute('visibility',f?'visible':'hidden');
   path.setAttribute('stroke-dashoffset',length*(1-f));
   if(tip)tip(f>0&&f<1?path.getPointAtLength(length*f):null,f>0&&f<1?1:0);
  });
 }
 // Arched stalk, three pedicels and two folded leaves.
 line('M559 145 C472 113 383 139 321 214',0,0,.24,3,1,true,true);
 line('M559 145 C454 126 392 169 395 252',1,.04,.34,2.3,1,true);
 line('M555 145 Q502 142 492 196',2,.08,.27,2.4);
 line('M423 150 Q345 172 321 214 M420 177 Q386 201 395 252 M525 151 Q490 159 492 196',0,.14,.38,1.2);
 function leaf(x,y,cx,cy,ex,ey,w,id,start){
  for(let j=-5;j<=5;j++){
   const u=j/5, edge=Math.abs(j)===5;
   line('M'+x+' '+y+' Q'+(cx+w*u*.2)+' '+(cy+w*u)+' '+ex+' '+ey,id,start+.012*Math.abs(j),start+.24,edge?2:j? .83:1.6,j&&!edge?.64:1,!j,true);
  }
 }
 leaf(375,165,273,146,205,253,47,1,.19);
 leaf(492,190,587,184,638,280,41,2,.27);
 function bloom(k,x,y,s,tilt){
  const i=k%n,[lo,hi]=heard(letters[i]);
  const bend=12*Math.sin((seed%997)+k*5)+8*Math.tanh(Math.log2(hi/lo));
  const angle=tilt+.036*Math.sin(seed%101+k),c=s*Math.cos(angle),r=s*Math.sin(angle);
  const map=d=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>{
   a=+a+bend*Math.sin(Math.PI*b/340);
   return (x+c*a-r*b).toFixed(2)+' '+(y+r*a+c*b).toFixed(2);
  });
  const draw=(d,...args)=>line(map(d),...args);
  const t=[0,.09,.17][k], j=(k+3)%n;
  // Each bell unfolds from the calyx into sweeping, recurved points.
  draw('M0,0 C-31,48 -10,141 -49,222 C-70,266 -94,271 -119,258 C-134,250 -132,233 -117,235',i,0,.36+t,2.9,1,true,true);
  draw('M0,0 C23,36 9,142 56,211 C78,245 122,252 125,218 C126,204 115,199 108,208',i,.04+t,.45+t,2.6,1,true);
  draw('M-119,258 C-99,289 -62,261 -54,312 C-51,333 -68,337 -76,325 C-48,340 -46,281 4,298 C46,312 49,359 77,336 C89,325 80,315 73,321 C56,335 52,288 88,274 Q126,259 125,218',j,.23+t,.57+t,3,1,true,true);
  draw('M-119,258 C-89,259 -99,320 -40,315 M-47,313 Q11,361 66,330 M66,330 Q106,321 100,269 M101,269 Q129,250 125,218',i,.43+t,.68+t,1.8,.93,true);
  draw('M-6,15 Q-25,43 -11,96 L-3,63 Q6,80 12,88 Q19,31 0,0 M-3,63 Q-6,38 0,0',i,.1+t,.32+t,2.1);
  // Twisted flutes fan out from the narrow tube. Vary their sweep by pitch pair.
  // Taper the calyx into the folds and hatch the rolled lip.
  for(let m=0;m<9;m++){
   const u=m/8, f=2*u-1;
   draw('M0,0 Q'+(f*14)+',36 '+(f*10)+','+(69+15*Math.abs(f)),i,.09+t+.015*m,.32+t+.015*m,.92,.74);
   draw('M'+(-114+u*51)+','+(263+u*24)+' Q'+(-101+u*44)+','+(289+u*15)+' '+(-72+u*26)+','+(305+u*10),j,.54+t+.013*m,.76+t+.013*m,.84,.68);
   draw('M'+(69+u*32)+','+(302-u*34)+' Q'+(94+u*8)+','+(289-u*12)+' '+(99+u*6)+','+(271-u*6),i,.6+t+.012*m,.86+t+.012*m,.8,.69);
  }
  const stops=[[-110,266],[-85,273],[-55,306],[-33,302],[3,298],[34,319],[58,332],[69,290],[101,264],[119,242]];
  stops.forEach(([a,b],m)=>{
   const u=m/9, f=2*u-1, id=(k+3*Math.floor(m/3))%n;
   const track=(dx,dy)=>'M'+(f*10)+',69 C'+(f*17+dx*.18)+',158 '+(a*.36-22+dx)+','+(b-34+dy)+' '+a+','+b;
   const rib=m===2||m===6||m===8;
   draw(track(0,0),id,.14+t+.047*m,.46+t+.044*m,rib?2.1:1.26,.96,rib,m%2===0);
   for(let z=1;z<=3;z++)draw(track(5*z,-5*z),id,.21+t+.049*m+.014*z,.51+t+.045*m+.02*z,.68,z===1?.84:.58);
  });
  for(let m=0;m<12;m++){
   const u=m/11;
   draw('M'+(-39+u*82)+','+(306+u*13)+' Q'+(-14+u*55)+','+(327+u*13)+' '+(3+u*44)+','+(335-u*2),j,.59+.017*m,.83+.014*m,.77,.65);
  }
  draw('M-14,303 C-5,319 -6,359 14,367 C24,371 25,357 17,358 M9,305 Q34,332 28,349 Q24,355 22,348',j,.72+t,1.26+t,1.85,1,true);
  draw('M-117,235 C-118,269 -78,250 -53,218 C-11,158 -29,48 0,0 C20,66 13,175 71,228 Q111,262 125,218',i,1+k*.12,2,1.42,.98,true,k!==1);
 }
 bloom(1,321,214,.76,.40);
 bloom(2,492,196,.78,-.43);
 bloom(0,395,252,1.11,-.025);
 // Each input adds a separate fine strand at its actual piano cue.
 letters.forEach((e,id)=>{
  const a=Math.max(0,times.findIndex(t=>t>=e.time)),u=(id+.5)/n;
  line('M559 145 Q'+(443+u*37)+' '+(98+u*53)+' 374 165',id,a/coda,Math.min(1.4,a/coda+.22),.89,.8,true);
 });
 let orbit;
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  let lo=0,hi=last;
  while(lo<hi){const m=(lo+hi+1)>>1;if(times[m]<=t)lo=m;else hi=m-1}
  for(const h of hands)h.now=h.d[lo]+move(h.v[lo],Math.max(0,t-times[lo]));
  if(!orbit){orbit=paper.ownerSVGElement.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+plan.end*5*Math.min(1,hands[0].now/hands[0].d[last]))+')');
  for(const paint of jobs)paint();
 }};
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance);
 paths.rosePen.paint(-1);
}

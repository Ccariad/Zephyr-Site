// Five cascading wisteria clusters on the performed piano timeline.
function drawChopinWisteria(paper,guides,notes,plan,letters,paths,node){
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
 function line(d,id,start,end,width,opacity=1,lead=false,bass=false,wash=0){
  id%=n;
  const a=Math.min(last-1,beat(start)),b=Math.max(a+1,beat(end)),h=hands[+bass];
  const col=colors[id], edge=inkFor(letters[id]);
  const stroke=width>=2?edge:width>=1.35||digitOf(letters[id])===0?jewelEdge(letters[id]):col;
  const backing=wash?node('path',{d,fill:'#fafcff',stroke:'none',visibility:'hidden'},paper):null;
  const path=node('path',{d,fill:wash?col:'none','fill-opacity':0,stroke,'stroke-width':width,opacity,'data-letter':id,'data-start':times[a],'data-end':times[b]},paper);
  const length=path.getTotalLength(),tip=lead?ringTip(guides,edge,.48):null;
  path.setAttribute('stroke-dasharray',length+' '+(length+2));
  let prev=-1;
  jobs.push(()=>{
   const f=Math.max(0,Math.min(1,(h.now-h.d[a])/(h.d[b]-h.d[a])));
   if(f===prev)return;
   prev=f;
   if(wash){
    const u=Math.max(0,(f-.55)/.45);
    backing.setAttribute('visibility',u?'visible':'hidden');
    backing.setAttribute('opacity',u*.95);
    path.setAttribute('fill-opacity',u*wash);
   }
   path.setAttribute('visibility',f?'visible':'hidden');
   path.setAttribute('stroke-dashoffset',length*(1-f));
   if(tip)tip(f>0&&f<1?path.getPointAtLength(length*f):null,f>0&&f<1?1:0);
  });
 }
 // The hanging stems share an arch, but each has its own pitch-shaped curve.
 const pi=Math.PI,sin=Math.sin,cos=Math.cos;
 const pt=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 const branch=u=>[164+461*u,254-394*u+364*u*u];
 const pair=letters.map(e=>{const [a,b]=heard(e);return Math.tanh(Math.log2(b/a))});
 const wave=i=>sin(seed%997+i*2.39996);
 line('M164 254 Q394.5 57 625 224',0,0,.27,3.6,1,true,true);
 line('M625 224 Q402 45 164 254',1,0,.31,1.8,.95,true);
 function leaf(x,y,X,Y,w,id,start){
  const dx=X-x,dy=Y-y,l=Math.hypot(dx,dy);
  const p=(u,v)=>pt(x+u*dx-v*w*dy/l,y+u*dy+v*w*dx/l);
  line('M'+p(0,0)+' C'+p(.18,-1)+' '+p(.61,-1.08)+' '+p(1,0)+' Q'+p(.48,1.42)+' '+p(0,0)+'Z',id,start,start+.19,1.8,.96,false,true,.15);
  line('M'+p(0,0)+' Q'+p(.52,-.24)+' '+p(1,0),id,start+.03,start+.17,1.2);
  for(const side of [-1,1]){
   let d='';
   for(let m=0;m<4;m++){
    const u=.13+m*.145;
    d+='M'+p(u,-.09)+' Q'+p(u+.12,side*.12)+' '+p(u+.22,side*.63*sin(pi*(u+.22)));
   }
   line(d,id,start+.08,start+.23,.83,.82);
  }
 }
 // Pinnate sprays of leaflets above and between the racemes.
 function spray(u,X,Y,id,t){
  const [x,y]=branch(u),dx=X-x,dy=Y-y;
  line('M'+pt(x,y)+' Q'+pt(x+.42*dx,y+.35*dy-16)+' '+pt(X,Y),id,t,t+.22,1.9,.94,true,true);
  for(let j=0;j<3;j++){
   const v=.15+.245*j,xx=x+dx*(.84*v+.16*v*v),yy=y+dy*(.7*v+.3*v*v)-32*v*(1-v);
   for(const side of [-1,1]){
    const angle=Math.atan2(dy,dx)+side*(.93-j*.12),l=61-j*4+wave(id+j)*5;
    leaf(xx,yy,xx+l*cos(angle),yy+l*sin(angle)+9,17-j,id+j,t+.034*j);
   }
  }
  leaf(X,Y,X+dx*.33,Y+dy*.31+13,14,id+3,t+.1);
 }
 spray(.39,199,194,0,.045);
 spray(.57,570,164,2,.11);
 spray(.53,331,227,1,.19);
 spray(.76,650,263,3,.22);
 // Draw a pea flower as a curled standard, two wings and a folded keel.
 function blossom(x,y,size,angle,id,start,lead,bud){
  const C=size*cos(angle),S=size*sin(angle);
  const map=d=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>pt(x+a*C-b*S,y+a*S+b*C));
  const finish=Math.min(2,start+.15);
  if(bud){
   line(map('M0,0 C-15,5 -12,23 -1,32 C13,19 12,4 0,0Z'),id,start,finish,1.65,1,lead,false,.27);
   line(map('M0,0 Q-5,10 1,26 M-7,7 Q0,16 8,6'),id,start+.02,finish,.98);
   return;
  }
  line(map('M0,2 C-6,-9 -28,-6 -27,8 C-26,16 -17,18 -12,23 Q0,31 13,21 C22,17 33,6 23,-2 Q13,-10 0,2Z'),id,start,finish,1.85,1,lead,false,.18);
  line(map('M0,15 Q-10,-4 -23,4 M0,15 Q-4,-2 -14,-2 M-2,16 Q-16,4 -23,10 M0,15 Q7,-2 18,-2 M1,16 Q10,2 25,5 M3,16 Q16,6 22,12'),id,start+.025,finish,.94,.83);
  line(map('M0,14 C-13,5 -25,14 -16,24 Q-11,29 -1,31 C7,34 22,24 18,15 Q15,8 0,14Z'),id,start+.035,finish+.015,1.48,1,false,true,.32);
  line(map('M-13,16 Q-4,16 0,26 Q4,15 14,15 M-7,20 Q-8,32 2,35 Q9,26 6,19 M-3,11 Q0,14 4,11'),id,start+.052,finish+.03,1.26,.96);
 }
 const rows=[10,14,17,13,10],ends=[496,605,687,626,507];
 for(const k of [0,4,1,3,2]){
  const [x,y]=branch(.07+.215*k),pitch=pair[k%n],swing=wave(k)*12+pitch*13;
  const length=ends[k]+wave(k+10)*13-y, neck=68+(k===2?39:0)+wave(k+3)*11;
  const count=rows[k],delay=[.085,.04,0,.072,.13][k];
  const axis=v=>[x+swing*v+14*sin(5*v+k)*v+9*sin(8*v)*pitch,y+length*v];
  let stem='M'+pt(x,y);
  for(let m=1;m<=48;m++)stem+=' L'+pt(...axis(m/48));
  line(stem,k,0,.93+delay,2.1,.94,true,true);
  for(let j=0;j<count;j++){
   const u=j/count,v=(neck+(length-neck)*u)/length;
   const [sx,sy]=axis(v), size=(.91-.46*u**1.8)*(1+.105*wave(j+9*k));
   const a=delay+.05+.89*u+.34*u**6;
   for(const side of [-1,1]){
    const id=(k+5*Math.floor(j/3)+(side===1&&j%3===2?1:0))%n;
    const angle=-side*(.88-.56*u+.17*wave(j+k*8+side));
    const xx=sx+side*size*(23+5*wave(j+side)),yy=sy+size*(side===1?13:4);
    const t=a+(side===1?.026:0);
    line('M'+pt(sx,sy-9)+' Q'+pt(xx,sy-5)+' '+pt(xx,yy),id,t,t+.1,1.42,.97);
    blossom(xx,yy,size,angle,id,t+.03,j%3===0&&side===(k%2?1:-1),u>.87);
   }
   if(j%2===0&&u<.84)blossom(sx,sy+12,size*.84,wave(j+k)*.24,(k+5*Math.floor(j/3)+1)%n,a+.087,false,false);
  }
  const [tx,ty]=axis(1);
  blossom(tx,ty,.52,.2*wave(k),k+count,1.34+k*.092,true,true);
  // The final piano run travels back through the fine stem detail.
  let d='M'+pt(tx,ty);
  for(let m=47;m>=0;m--){const [ax,ay]=axis(m/48);d+=' L'+pt(ax+2*sin(pi*m/48),ay)}
  line(d,k+1,1.09+k*.13,2,1.26,.9,true);
 }
 // Give every letter, including those in long phrases, a vein at its own onset.
 letters.forEach((e,id)=>{
  const a=Math.max(0,times.findIndex(t=>t>=e.time)),u=id/n;
  const p=branch(u),q=branch(Math.min(1,u+.22)),m=branch(Math.min(1,u+.1));
  line('M'+pt(...p)+' Q'+pt(m[0],m[1]-9-6*wave(id))+' '+pt(...q),id,a/coda,Math.min(1.9,a/coda+.16),1.16,.87);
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

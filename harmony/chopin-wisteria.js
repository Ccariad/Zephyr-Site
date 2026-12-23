// Wisteria drawn on the two hands of the performed Chopin score.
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
 const seed=letters.reduce((s,e)=>Math.imul(s^(e.c?.codePointAt(0)||e.k),16777619)>>>0,243);
 function line(d,id,start,end,width,opacity=1,lead=false,bass=false,wash=0){
  id%=n;
  const a=Math.min(last-1,start),b=Math.max(a+1,Math.min(last,end)),h=hands[+bass];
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
 const pitch=letters.map(e=>{const [a,b]=heard(e);return Math.tanh(Math.log2(b/a))});
 const wave=i=>Math.sin(seed%7919+i*2.399963+pitch[Math.floor(i)%n]*1.7);
 const count=3+seed%5,dir=seed&256?1:-1,span=[0,0,0,392,450,494,520,530][count];
 paper.dataset.clusters=count;
 const pt=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 const index=new Map(times.map((t,i)=>[t,i]));
 const attacks=left=>[...new Set(notes.filter(e=>!!e.left===left).map(e=>index.get(e.time)))];
 const right=attacks(false),left=attacks(true);
 const at=(hand,x)=>hand.find(i=>i>=x&&i<last)??Math.min(last-1,Math.round(x));
 const bass=x=>at(left,x*coda);
 // A bent vine and a fine returning edge. Attach every spray to the actual curve.
 const tilt=32*wave(7),crown=53+19*wave(3);
 const branch=u=>[400+dir*span*(u-.5),246+tilt*(2*u-1)+2*u*(1-u)*(crown-246)];
 const root=pt(...branch(0)),end=pt(...branch(1));
 line('M'+root+' Q400 '+crown+' '+end,0,0,bass(.21),4,1,true,true);
 line('M'+root+' Q400 '+(crown-12)+' '+end,1,bass(.03),bass(.25),1.55,.92,false,true);
 for(let k=0;k<8;k++){
  const u=.12+.105*k+.015*wave(k),[x,y]=branch(u);
  const dx=dir*(u<.5?-1:1)*(49+22*wave(k+4)),dy=-Math.min(y-62,49+27*wave(k+10));
  const a=bass(.30*u),b=bass(.30*u+.12),w=17+6*wave(k+22);
  const P=(s,t)=>pt(x+s*dx+t*w,y+s*dy-t*w*dx/Math.abs(dy));
  line('M'+P(0,0)+' C'+P(.43,.28)+' '+P(.53,1)+' '+P(1,0)+' Q'+P(.43,-1.1)+' '+P(0,0)+'Z',k,a,b,2.1,.93,false,true,.14);
  line('M'+P(0,0)+' Q'+P(.6,.17)+' '+P(1,0),k,a,b,1.2,.9,false,true);
 }
 const flowers=[],tips=[];
 for(let j=0;j<count;j++){
  const u=j/(count-1),[x,y]=branch(u),edge=2*u-1;
  const bend=24*wave(20+j)-edge*dir*16,drift=23*wave(42+j);
  const bottom=400+Math.sqrt(338**2-(x-400)**2)-22-52*(1+wave(12+j))+18*pitch[j%n];
  const stem=t=>[x+bend*t+drift*3*t*(1-t)*(1-2*t),y+(bottom-y)*t];
  const C=(t,d)=>pt(x+t*bend+d*drift,y+t*(bottom-y));
  const delay=.19*u;
  line('M'+C(0,0)+' C'+C(1/3,1)+' '+C(2/3,-1)+' '+C(1,0),j,bass(delay),bass(.54+.19*u),2.65,1,true,true);
  const rows=Math.round(31/count+.6+wave(55+j));
  for(let r=0;r<rows;r++)for(const side of [-1,1]){
   const t=(r+(side===1?.59:.18)+.12*wave(98+j+r)) / rows;
   const depth=.048+.742*t, id=flowers.length, z=100+id*9;
   const [X,Y]=stem(depth);
   const size=Math.min(1.4,6/count)*(1.12-.51*t)*(.97+.12*wave(z));
   flowers.push({X,Y,side,size,z,id,order:delay+.045+(.91-delay)*t+.016*wave(z+1)});
  }
  for(let r=0;r<3;r++)tips.push({j,r,stem,order:r+.44*wave(78+j)+.16*u,bottom});
 }
 // Each successive melody attack turns a banner petal, then unfolds its keel.
 const melody=right.filter(i=>i<coda);
 flowers.sort((a,b)=>a.order-b.order);
 flowers.forEach(({X,Y,side,size,z,id},i)=>{
  const a=melody[Math.floor((.07+.88*flowers[i].order)*melody.length)];
  const b=right[right.indexOf(a)+1]??a+1;
  const turn=.33*wave(z+2),reach=14+4*wave(z+3),drop=13+5*wave(z+4);
  const P=(x,y)=>pt(X+side*size*(reach+x-turn*y),Y+size*(drop+y+turn*x));
  const curl=6*wave(z+5),lip=6*wave(z+6),fold=5*wave(z+7);
  line('M'+pt(X,Y)+' Q'+P(-7,-12)+' '+P(0,0),id,Math.max(0,a-2),a,1.62,.99);
  line('M'+P(0,0)+' C'+P(-8,-12)+' '+P(9,-24+curl)+' '+P(20,-12+lip)+
   ' C'+P(38,-24+fold)+' '+P(46+curl,5)+' '+P(29,11+lip)+
   ' Q'+P(11,18+fold)+' '+P(0,0)+'Z',id,a,b+3,2.25+.24*wave(z),1,i%4===0,false,.24);
  line('M'+P(0,0)+' C'+P(9,10+curl)+' '+P(20,4+lip)+' '+P(23+fold,22)+
   ' C'+P(10,29+lip)+' '+P(-8,18)+' '+P(0,0)+'Z',id,b,b+4,1.8,1,false,false,.35);
  line('M'+P(1,0)+' Q'+P(11,-8+fold)+' '+P(23+curl,-5+lip),id,a,b+2,1.23);
  line('M'+P(1,1)+' Q'+P(8,3+curl)+' '+P(13,14+fold),id,b,b+3,1.12);
 });
 // The last ornaments descend beyond the open flowers, ending at the last attack.
 const close=right.filter(i=>i>=coda&&i<last);
 tips.sort((a,b)=>a.order-b.order||a.bottom-b.bottom);
 tips.forEach(({j,r,stem},i)=>{
  const [x,y]=stem(.82+.075*r),s=(j+r)%2?1:-1;
  const P=(u,v)=>pt(x+s*(u+v*(.45-.16*r+.23*wave(i+80))),y+v*(1-.14*r));
  const a=close[Math.floor(i*close.length/tips.length)]??Math.min(last-1,coda+i);
  const b=i===tips.length-1?last:Math.min(last,a+4);
  line('M'+P(0,0)+' C'+P(-12,15)+' '+P(-4,28)+' '+P(2,29+3*wave(i))+
   ' C'+P(15,23)+' '+P(10,11)+' '+P(0,0)+'Z',j+r,a,b,1.95,1,true,false,.36);
  line('M'+P(0,0)+' Q'+P(6,13)+' '+P(1,22),j+r,a,b,1.13);
 });
 // Fit the finished drawing once. Keep both pen tips and ink in that same frame.
 let radius=0;
 for(const path of paper.querySelectorAll('path[data-start]')){
  const {x,y,width,height}=path.getBBox();
  if(height>200||width>300)continue;
  radius=Math.max(radius,Math.hypot(Math.max(Math.abs(x-400),Math.abs(x+width-400)),
   Math.max(Math.abs(y-400),Math.abs(y+height-400))));
 }
 const fit=Math.min(1,363/radius);
 for(const layer of [paper,guides])layer.setAttribute('transform','translate(400 400) scale('+fit+') translate(-400 -400)');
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

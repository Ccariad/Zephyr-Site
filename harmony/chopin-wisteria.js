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
 const pitch=letters.map(e=>{const [a,b]=heard(e);return Math.tanh(Math.log2(b/a))});
 const wave=i=>Math.sin(seed%7919+i*2.399963+pitch[Math.floor(i)%n]*1.7);
 const count=3+seed%5,dir=seed&256?1:-1;
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
 const pt=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 const index=new Map(times.map((t,i)=>[t,i]));
 const attacks=left=>[...new Set(notes.filter(e=>!!e.left===left).map(e=>index.get(e.time)))];
 const right=attacks(false),left=attacks(true);
 const bass=x=>left.find(i=>i>=x*coda&&i<last)??Math.min(last-1,Math.round(x*coda));
 const melody=right.filter(i=>i<coda),close=right.filter(i=>i>=coda&&i<last);
 const finish=times[last],motion=[],sprays=[],flowers=[],tips=[];
 paper.dataset.clusters=count;
 // The same name pigments in all three planes. A pale lip catches the light
 // and the folded underside of each petal receives the strongest color.
 const defs=node('defs',{},paper),paints=new Map();
 colors.forEach((color,i)=>{
  if(paints.has(color))return;
  const id='chopin-wash-'+i;
  const g=node('linearGradient',{id,x1:'18%',y1:'0%',x2:'72%',y2:'100%'},defs);
  for(const [offset,tone,opacity] of [[0,color,.35],[.3,color,.16],[.83,color,.95],[1,inkFor(letters[i]),1]])
   node('stop',{offset,'stop-color':tone,'stop-opacity':opacity},g);
  paints.set(color,'url(#'+id+')');
 });
 const layer=(parent,attrs={})=>node('g',attrs,parent);
 const planes=['far','middle','near'].map(depth=>layer(paper,{'data-plane':depth}));
 const back=layer(planes[0]),front=layer(paper);
 let ink=planes[1],pens=guides;
 function line(d,id,start,end,width,opacity=1,lead=false,bass=false,wash=0){
  id%=n;
  const a=Math.min(last-1,start),b=Math.max(a+1,Math.min(last,end)),h=hands[+bass];
  const col=colors[id], edge=inkFor(letters[id]);
  const stroke=width>=2?edge:width>=1.35||digitOf(letters[id])===0?jewelEdge(letters[id]):col;
  const backing=wash?node('path',{d,fill:'#fafcff',stroke:'none',visibility:'hidden'},ink):null;
  const path=node('path',{d,fill:wash?paints.get(col):'none','fill-opacity':0,stroke,'stroke-width':width,opacity,'data-letter':id,'data-start':times[a],'data-end':times[b]},ink);
  const length=path.getTotalLength(),tip=lead?ringTip(pens,edge,.48):null;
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
 // An off-centre arch with a high shoulder. Work downwind in local coordinates.
 const span=365+24*count, root=400-dir*(span*.5+26);
 const control=[[root,281+25*wave(5)],[root+dir*span*.17,77+16*wave(17)],
  [root+dir*span*.68,190+42*wave(6)],[root+dir*span,150+22*wave(7)]];
 function cubic(points,t){
  const v=1-t;
  return [0,1].map(k=>v**3*points[0][k]+3*t*v*v*points[1][k]+3*t*t*v*points[2][k]+t**3*points[3][k]);
 }
 function curve(points){return 'M'+pt(...points[0])+' C'+points.slice(1).map(p=>pt(...p)).join(' ')}
 line(curve(control),0,0,bass(.21),4.4,1,true,true);
 line(curve(control.map(([x,y],i)=>[x,y-[0,16,-7,0][i]])),1,bass(.02),bass(.25),1.75,.93,false,true);
 for(let k=0;k<12;k++){
  const u=.09+.078*k+.014*wave(k),[x,y]=cubic(control,u);
  const dx=dir*((u<.53?-1:1)*(46+26*wave(k+4))+12);
  const dy=-Math.min(y-70,58+29*wave(k+10)),len=Math.hypot(dx,dy);
  const a=bass(.22*u),b=bass(.22*u+.12),w=18+7*wave(k+22);
  const P=(s,t)=>pt(x+s*dx-t*w*dy/len,y+s*dy+t*w*dx/len);
  line('M'+P(0,0)+' C'+P(.29,.38)+' '+P(.49,1.39)+' '+P(1,0)+' Q'+P(.34,-1.02)+' '+P(0,0)+'Z',k,a,b,2.1,.97,false,true,.35);
  line('M'+P(0,0)+' Q'+P(.6,.26)+' '+P(1,0),k,a,b,1.2,.98,false,true);
 }
 // The bases stay attached. A travelling gust reaches the lightest tips last.
 // Angle is evaluated from the score clock, so seeking never accumulates drift.
 const angle=(s,t,beat)=>{
  const settle=clamp(t-finish+1);
  const phase=(t-settle**3/3)*1.37+beat*.015-s.u*2.5+s.phase;
  return dir*s.range*(.68*Math.sin(phase)+.32*Math.sin(1.82*phase+.73));
 };
 const rotate=(x,y,ox,oy,a)=>[ox+(x-ox)*Math.cos(a)-(y-oy)*Math.sin(a),
   oy+(y-oy)*Math.cos(a)+(x-ox)*Math.sin(a)];
 const depths=[.53,.85,1];
 for(let j=0;j<count;j++){
  const u=j/(count-1),[x,y]=cubic(control,u);
  const plane=(j+seed%3)%3;
  const extent=400+Math.sqrt(315**2-(x-400)**2);
  const reach=dir*((126+45*wave(18+j))*(1-u)+u*(37+29*wave(28+j)));
  const endX=x+reach,lower=400+Math.sqrt(310**2-(endX-400)**2);
  const bottom=Math.min(extent+56,lower)-[135,67,9][plane]+31*wave(12+j)+16*pitch[j%n];
  const length=bottom-y,curl=dir*(51+35*wave(23+j));
  const points=[[x,y],[x-curl*.67,y+.29*length],[endX+curl,y+.61*length],[endX,bottom]];
  const stem=t=>cubic(points,t),delay=.19*u;
  ink=layer(planes[plane],{'data-spray':j,opacity:depths[plane]});
  pens=layer(guides);
  const s={ink,pens,j,u,x,y,plane,stem,phase:.54*wave(27+j),range:.074+.012*plane+.022*wave(62+j)};
  sprays.push(s);
  const start=bass(delay),stop=bass(.54+delay);
  line(curve(points),j,start,stop,1.62+.61*plane,1,true,true);
  // Place blossoms around a spiral with varied intervals instead of paired rows.
  const total=Math.round(92/count+1+wave(55+j)*1.6+plane-1);
  for(let r=0;r<total;r++){
   const t=(r+.45+.31*wave(113+j+r))/total,depth=.052+.764*t;
   const id=flowers.length,z=100+id*9,[X,Y]=stem(depth);
   const az=r*2.39996+wave(86+j)*3,side=Math.sin(az)>0?1:-1;
   const size=(.89+.09*(7-count))*(1.13-.52*t)*(.97+.15*wave(z))*(.75+.19*plane);
   flowers.push({s,X,Y,side,size,z,id,az,t,order:delay+.05+(.92-delay)*t+.017*wave(z+1)});
  }
  for(let r=0;r<4;r++)tips.push({s,r,order:r+.44*wave(78+j)+.16*u,bottom});
  motion.push((t,beat)=>{
   const a=angle(s,t,beat)*180/Math.PI;
   const tr='rotate('+a.toFixed(4)+' '+pt(x,y)+')';
   inkTransform(s,tr);
  });
 }
 function inkTransform(s,tr){
  s.ink.setAttribute('transform',tr);
  s.pens.setAttribute('transform',tr);
 }
 // Side views, open standards and narrow folded buds expose different faces.
 flowers.sort((a,b)=>a.order-b.order);
 flowers.forEach((f,i)=>{
  const {s,X,Y,side,size,z,id,az,t,order}=f;
  const a=melody[Math.floor((.07+.88*order)*melody.length)];
  const b=right[right.indexOf(a)+1]??a+1;
  const tilt=.27+.61*wave(z+2)+.35*t-.19*dir*side;
  const reach=(13+6*wave(z+3))*(.56+.68*Math.abs(Math.sin(az))),drop=11+6*wave(z+4);
  const open=Math.cos(az)*.46+.52,wide=.67+.48*open;
  const P=(x,y)=>pt(X+side*size*(reach+x*wide*Math.cos(tilt)-y*Math.sin(tilt)),
   Y+size*(drop+y*Math.cos(tilt)+x*wide*Math.sin(tilt)));
  const curl=7*wave(z+5),lip=6*wave(z+6),fold=6*wave(z+7);
  const weight=1.47+.44*s.plane+.16*wave(z);
  const wash=.34+.18*s.plane+.11*open;
  ink=layer(s.ink,{'data-bloom':id});pens=s.pens;
  // Light side petals respond after the main stem, hinged at the flower stalk.
  if(open>.45){
   const g=ink,pg=i%5===0?layer(s.pens):null;
   if(pg)pens=pg;
   f.hinge=(time,beat)=>{
    const q=clamp(time-finish+1);
    return (.045+.084*t)*Math.sin((time-q**3/3)*2.03+beat*.012+az-s.u*3);
   };
   motion.push((time,beat)=>{
    const a=f.hinge(time,beat)*180/Math.PI;
    const tr='rotate('+a.toFixed(4)+' '+pt(X,Y)+')';
    g.setAttribute('transform',tr);
    if(pg)pg.setAttribute('transform',tr);
   });
  }
  line('M'+pt(X,Y)+' Q'+P(-6,-10)+' '+P(0,0),id,Math.max(0,a-2),a,1.41,.97);
  let banner;
  if(open<.29){
   banner='C'+P(5,-16)+' '+P(32+curl,-11)+' '+P(39,4+lip)+' Q'+P(21,24+fold)+' '+P(0,0);
  }else if(open<.73){
   banner='C'+P(-4,-16)+' '+P(12,-23+curl)+' '+P(19,-14+lip)+
    ' C'+P(30,-23+fold)+' '+P(48+curl,3)+' '+P(31,10+lip)+' Q'+P(11,16+fold)+' '+P(0,0);
  }else{
   banner='C'+P(-14,-22)+' '+P(6,-34+curl)+' '+P(19,-21+lip)+
    ' C'+P(44,-37+fold)+' '+P(50+curl,-5)+' '+P(36,1)+
    ' C'+P(36,15+lip)+' '+P(12,17+fold)+' '+P(0,0);
  }
  line('M'+P(0,0)+' '+banner+'Z',id,a,b+3,weight,1,i%5===0,false,wash);
  line('M'+P(0,0)+' C'+P(10,9+curl)+' '+P(22,5+lip)+' '+P(24+fold,22)+
   ' C'+P(6,26+lip)+' '+P(-7,16)+' '+P(0,0)+'Z',id,b,b+3,weight*.89,1,false,false,wash+.15);
  line('M'+P(0,1)+' Q'+P(11,-6+fold)+' '+P(26+curl,-2+lip-6*open),id,a,b+2,1.21);
  if(open>.42)line('M'+P(1,0)+' Q'+P(10,3+curl)+' '+P(14,15+fold),id,b,b+3,1.04);
  if(open>.74)line('M'+P(0,0)+' Q'+P(4,-7)+' '+P(6,-15+fold),id,a,b+3,1.12);
  f.ready=Math.min(last,b+3);f.anchor=P(12,6).split(' ').map(Number);
 });
 tips.sort((a,b)=>a.order-b.order||a.bottom-b.bottom);
 tips.forEach(({s,r},i)=>{
  const [x,y]=s.stem(.824+.055*r),side=(s.j+r)%2?1:-1;
  const P=(u,v)=>pt(x+side*(u+v*(.42-.10*r+.3*wave(i+80)))+dir*.21*v,y+v*(1-.12*r));
  const a=close[Math.floor(i*close.length/tips.length)]??Math.min(last-1,coda+i);
  const b=i===tips.length-1?last:Math.min(last,a+4);
  ink=s.ink;pens=s.pens;
  line('M'+P(0,0)+' C'+P(-12,15)+' '+P(-4,28)+' '+P(2,29+3*wave(i))+
   ' C'+P(15,23)+' '+P(10,11)+' '+P(0,0)+'Z',s.j+r,a,b,1.95,1,i%3===0,false,.57);
  line('M'+P(0,0)+' Q'+P(6,13)+' '+P(1,22),s.j+r,a,b,1.13);
 });
 // Fit the sweep of the ink, including both extremes of the gust. Bound short
 // shapes by their boxes and long curves by points along their arc.
 let radius=0;
 for(const path of paper.querySelectorAll('path[data-start]')){
  const group=path.closest('[data-spray]'),s=group?sprays[+group.dataset.spray]:null;
  const {x,y,width,height}=path.getBBox();
  const bound=(px,py)=>{
   const measure=(a,b)=>Math.hypot(a-400,b-400);
   radius=Math.max(radius,measure(px,py));
   if(s)for(const sign of [-1,1])radius=Math.max(radius,measure(...rotate(px,py,s.x,s.y,sign*s.range)));
  };
  if(width>160||height>160){
   const length=path.getTotalLength();
   for(let i=0;i<=32;i++){const p=path.getPointAtLength(i*length/32);bound(p.x,p.y)}
  }else for(const dx of [0,width])for(const dy of [0,height])bound(x+dx,y+dy);
 }
 const fit=Math.min(1,354/radius);
 for(const g of [paper,guides])g.setAttribute('transform','translate(400 400) scale('+fit+') translate(-400 -400)');
 // Loose petals leave open flowers on melody notes. Depth changes their
 // parallax, projected width, turning speed and the time they spend aloft.
 const launches=right.filter(i=>times[i]>finish*.16&&times[i]<finish-1.65);
 const total=Math.min(launches.length,Math.round(1.8*finish+count));
 const picked=new Set();
 for(let i=0;i<total;i++){
  const launch=launches[Math.floor((i+.45+.31*wave(513+i))*launches.length/total)];
  const start=times[launch],z=930+i*13;
  const ready=flowers.filter(f=>f.ready<=launch&&!picked.has(f)&&f.t<.85);
  if(!ready.length)continue;
  const f=ready[Math.floor((.5+.499*wave(z))*ready.length)],{s,id}=f;
  picked.add(f);
  const beat=hands[0].d[launch];
  const at=f.hinge?rotate(...f.anchor,f.X,f.Y,f.hinge(start,beat)):f.anchor;
  const [x0,y0]=rotate(...at,s.x,s.y,angle(s,start,beat));
  const depth=i%3,scale=(.59+.42*depth)*(1+.22*wave(z+1));
  const life=Math.min(finish-start,4.9-.56*depth+.79*wave(z+2));
  const land=start+life,hold=land>finish-.75;
  const color=colors[id%n],edge=inkFor(letters[id%n]);
  const petal=layer(depth===0?back:front,{'data-flight':i,'data-launch':start,'data-depth':depth,visibility:'hidden'});
  const edgeY=5*wave(z+3),lip=4*wave(z+4);
  const d=i%3===0?'M-12 1 Q-2 -13 14 '+lip+' Q3 13 -12 1Z':
   i%3===1?'M-12 1 C-5 -14 4 -8 6 -4 Q19 -6 12 4 Q3 11 -12 1Z':
   'M-13 1 C-9 -9 8 -12 14 '+edgeY+' C6 4 1 12 -13 1Z';
  node('path',{d,fill:'#fafcff',stroke:'none'},petal);
  node('path',{d,fill:paints.get(color),'fill-opacity':.77,stroke:edge,'stroke-width':1.38},petal);
  node('path',{d:'M-11 1 Q0 '+edgeY+' 8 0',fill:'none',stroke:color,'stroke-width':1.13},petal);
  const phase=wave(z+5)*Math.PI,drift=(112+depth*41+48*wave(z+6));
  const fall=117+depth*32+70*wave(z+7),sweep=29+12*depth+14*wave(z+8);
  const twist=wave(z+9)*140,turns=1.25+.46*wave(z+10);
  let visible=false;
  motion.push(t=>{
   const active=t>=start&&(hold||t<land);
   if(active!==visible){
    petal.setAttribute('visibility',active?'visible':'hidden');visible=active;
    if(!visible){petal.removeAttribute('transform');petal.removeAttribute('opacity')}
   }
   if(!visible)return;
   const u=clamp((t-start)/life),v=hold?ease(u):u;
   const q=v*Math.PI*2,flutter=q*turns+phase,arc=Math.sin(v*Math.PI);
   let x=x0+dir*(drift*v+sweep*arc*Math.sin(q+phase));
   let y=y0+fall*(.33*v+.67*v*v)+arc*(30*Math.cos(flutter)-21);
   // Wind curls along the inside of the orbit near the rim.
   const r=Math.hypot(x-400,y-400),limit=361/fit-19*scale;
   if(r>limit-50){
    const k=(limit-50+50*Math.tanh((r-limit+50)/50))/r;
    x=400+(x-400)*k;y=400+(y-400)*k;
   }
   const roll=phase*57+twist*v+57*Math.sin(flutter),yaw=.13+.87*Math.abs(Math.cos(flutter*.93));
   petal.setAttribute('transform','translate('+pt(x,y)+') rotate('+roll.toFixed(2)+') scale('+pt(scale,scale*yaw)+')');
   petal.setAttribute('opacity',depths[depth]*ease(clamp(u/.11))*(hold?1:ease(clamp((1-u)/.21))));
  });
 }
 let orbit;
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  let lo=0,hi=last;
  while(lo<hi){const m=(lo+hi+1)>>1;if(times[m]<=t)lo=m;else hi=m-1}
  for(const h of hands)h.now=h.d[lo]+move(h.v[lo],Math.max(0,t-times[lo]));
  if(!orbit){orbit=paper.ownerSVGElement.querySelector('.dialOrbit');if(orbit)orbit.style.animation='none'}
  if(orbit)orbit.setAttribute('transform','rotate('+(45+plan.end*5*Math.min(1,hands[0].now/hands[0].d[last]))+')');
  for(const paint of jobs)paint();
  const now=Math.max(0,Math.min(finish,t));
  for(const animate of motion)animate(now,Math.min(hands[0].d[last],hands[0].now));
 }};
 illuminate=followNotes(letters,[...new Set(colors)],plan.performance);
 paths.rosePen.paint(-1);
}

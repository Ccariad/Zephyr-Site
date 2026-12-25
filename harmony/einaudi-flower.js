// Einaudi draws the ten-petal flower. Half its lines flow with the music, half follow each melody note.
window.einaudiFlower=(()=>{
 const el=id=>document.getElementById(id), W=1080, O=540, NAVY=[2,2,158]
 let dial=[],disc,dg,dialDone=false,data=null,loading=null,cv=null,g,under,over,ug,og,shown=false,timing=null,baked=new Set(),last=[0,0]
 const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'
 const ease=x=>1-(1-Math.min(1,Math.max(0,x)))**2
 const wanted=()=>el('composerStyle').value==='3'&&el('pattern').value==='music'&&!window.film243?.active
 const load=()=>loading??=fetch('/harmony/einaudi-flower.json?v=1').then(r=>r.json()).then(d=>data=prepare(d)).catch(()=>loading=null)
 const layer=()=>{const c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d');x.lineCap=x.lineJoin='round';return [c,x]}
 const mix=(c,to,k)=>c.map((v,i)=>Math.round(v+(to[i]-v)*k)), INK=[20,0,46], WHITE=[255,255,255]
 function prepare(d){
  const navy=c=>c[0]===2&&c[1]===2
  const onDial=s=>{const r=s.p.map(q=>Math.hypot(q[0]-O,q[1]-O)),lo=Math.min(...r),hi=Math.max(...r);return (lo>=430&&hi<=505)||(navy(s.c)&&!s.b&&lo>=512&&hi<=526)}
  dial=d.under.filter(onDial);d.under=d.under.filter(s=>!onDial(s))
  // inside the shaded petals: deep edges, pale veins
  for(const s of d.under){if(navy(s.c))continue;const r=Math.hypot(s.p[s.p.length>>1][0]-O,s.p[s.p.length>>1][1]-O)
   if(r<135)continue
   s.c=s.w>=4.5?mix(s.c,INK,.28):mix(s.c,WHITE,s.w>=2?.55:.3)}
  // the spirals unfurl slowly through the second half, broad at the petals and fine at the heart
  d.over.forEach((s,i)=>{s.t=d.end*(.42+.008*i);s.d=d.end-s.t-.15;s.g=0;s.l=0;s.spiral=1;s.w=s.w>2?9:4.5;s.b=s.w>5?6:4})
  return d
 }
 function turn(T,time){
  const t=Math.max(T[0],T[1])
  if(t<2.5){dg.clearRect(0,0,W,W);dialDone=false;for(const s of dial)if(t>=s.t)stroke(dg,s,ease((t-s.t)/s.d))}
  else if(!dialDone){dg.clearRect(0,0,W,W);for(const s of dial)stroke(dg,s,1);dialDone=true}
  g.save();g.translate(O,O);g.rotate(-time*2*Math.PI/40);g.drawImage(disc,-O,-O);g.restore()
 }
 function setup(){
  ;[cv,g]=layer();[disc,dg]=layer();[under,ug]=layer();[over,og]=layer()
  cv.setAttribute('role','img');cv.setAttribute('aria-label','A ten petal flower drawn to your music');cv.style.cssText='position:absolute;z-index:3;cursor:pointer'
  cv.onclick=e=>{e.stopPropagation();el('play').click()}
 }
 const parts=()=>[el('drawing'),document.querySelector('#stage .plateField')].filter(Boolean)
 function place(){
  const d=el('drawing').getBoundingClientRect(),s=el('stage').getBoundingClientRect(),side=Math.min(d.width,d.height)
  Object.assign(cv.style,{left:(d.left-s.left+(d.width-side)/2)+'px',top:(d.top-s.top+(d.height-side)/2)+'px',width:side+'px',height:side+'px'})
 }
 function show(){
  if(!cv)setup()
  if(!shown){const stage=el('stage');if(getComputedStyle(stage).position==='static')stage.style.position='relative';stage.appendChild(cv);shown=true}
  for(const n of parts())n.style.visibility='hidden'
  place()
 }
 function hide(){ if(!shown)return; cv.remove();shown=false;timing=null;for(const n of parts())n.style.visibility='' }
 // progress of the two sets of lines at every hundredth of the piece
 function plan(){
  // the site plays the piece twice, so the flower grows across both times
  const rounds=player?.roundsLeft||1, once=[...new Set(box.cues.map(c=>c.time))].sort((a,b)=>a-b)
  const on=Array.from({length:rounds},(_,r)=>once.map(t=>t+r*finish)).flat(), end=Math.max(on.at(-1)+2.5,rounds*finish*.96), R=50, n=Math.ceil(end*R)+1
  const speed=new Float64Array(n)
  for(let i=0;i<n;i++){const t=i/R;let v=.25,j=on.length-1;while(j>=0&&on[j]>t)j--;if(j>=0)v+=Math.exp(-(t-on[j])/.55)*2;speed[i]=v}
  const sm=new Float64Array(n),h=8;for(let i=0;i<n;i++){let s=0,w=0;for(let k=-h;k<=h;k++){const q=speed[i+k];if(q===undefined)continue;const m=h+1-Math.abs(k);s+=q*m;w+=m}sm[i]=s/w}
  let sum=0;const cum=sm.map(v=>sum+=v)
  return {box,end,on,R,cum,total:sum,rounds}
 }
 function progress(t){
  const u=Math.min(1,Math.max(0,t/timing.end)), flow=u
  const follow=u>=1?1:timing.cum[Math.min(timing.cum.length-1,Math.floor(t*timing.R))]/timing.total
  return [flow*data.end,follow*data.end]
 }
 const path=(x,p,n)=>{x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<n;i++)x.lineTo(p[i][0],p[i][1])}
 function stroke(x,s,u){
  if(s.spiral){const N=s.p.length-1,h=u*N,taper=i=>s.w*(1-.82*i/N)
   let tip=s.p[0]
   for(const [wide,al] of [[2.6,.13],[1,1]])for(let i=0;i<Math.ceil(h);i++){const f=Math.min(1,h-i),a=s.p[i],b=s.p[i+1];tip=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
    x.strokeStyle=al<1?rgba(s.c,al*.45):rgba(mix(s.c,INK,.25*(1-i/N)),1);x.lineWidth=taper(i)*wide;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(tip[0],tip[1]);x.stroke()}
   return tip}
  const n=Math.max(2,Math.floor(u*(s.p.length-1))+1);x.strokeStyle=rgba(s.c,s.a);x.lineWidth=s.w;path(x,s.p,n);x.stroke();return s.p[n-1]}
 function ball(x,p,c,r){
  const dot=(px,py,rad,f)=>{x.fillStyle=f;x.beginPath();x.arc(px,py,rad,0,7);x.fill()}
  dot(p[0],p[1],r*1.9,rgba(c,.14));dot(p[0],p[1],r,rgba(c,1));dot(p[0]-r*.3,p[1]-r*.3,r*.28,'rgba(255,255,255,.55)')
 }
 function shade(T){
  const pol=(r,a)=>[O+r*Math.cos(a),O+r*Math.sin(a)]
  for(const f of data.fills){
   const t=T[f.g];if(t<f.t)continue
   const u=ease((t-f.t)/(f.d*1.25))
   const deep=mix(f.c,INK,.62),mid=mix(f.c,INK,.22),pale=mix(f.c,WHITE,.62)
   const along=stops=>{const q=g.createLinearGradient(...pol(118,f.th),...pol(f.L,f.th));for(const [o,c,a] of stops)q.addColorStop(o,rgba(c,a));return q}
   const poly=(p,q)=>{path(g,p,p.length);for(let i=q.length-1;i>=0;i--)g.lineTo(q[i][0],q[i][1]);g.closePath()}
   g.save();g.beginPath();g.arc(O,O,118+(f.L-110)*u,0,7);g.clip()
   // shadow cast below the petal
   g.save();g.shadowColor='rgba(20,0,46,.38)';g.shadowBlur=26;g.shadowOffsetX=9;g.shadowOffsetY=14;poly(f.a,f.b);g.fillStyle=rgba(mid,1);g.fill();g.restore()
   // lit half and shadowed half, folded along the middle vein
   const lit=Math.sin(f.th-Math.PI*1.25)>0?[f.a,f.b]:[f.b,f.a]
   poly(lit[0],f.m);g.fillStyle=along([[0,mid,1],[.45,f.c,1],[1,pale,1]]);g.fill()
   poly(lit[1],f.m);g.fillStyle=along([[0,deep,1],[.5,mid,1],[1,f.c,1]]);g.fill()
   // curve each side: darker rims, a soft highlight on the lit side
   g.save();poly(f.a,f.b);g.clip()
   g.filter='blur(12px)';g.lineWidth=26;g.strokeStyle=rgba(deep,.6);poly(f.a,f.b);g.stroke()
   g.lineWidth=15;g.strokeStyle=rgba(WHITE,.5);g.beginPath();for(let i=14;i<48;i++){const x=(lit[0][i][0]*.45+f.m[i][0]*.55),y=(lit[0][i][1]*.45+f.m[i][1]*.55);i===14?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()
   g.lineWidth=9;g.strokeStyle=rgba(deep,.55);path(g,f.m,f.m.length);g.stroke()
   g.restore();g.restore()
  }
 }
 function paint(time){
  const T=progress(time)
  if(T[0]<last[0]||T[1]<last[1]){baked=new Set();ug.clearRect(0,0,W,W);og.clearRect(0,0,W,W)}
  last=T
  for(const [list,x,tag] of [[data.under,ug,'u'],[data.over,og,'o']])list.forEach((s,i)=>{if(!baked.has(tag+i)&&T[s.g]>=s.t+s.d){stroke(x,s,1);baked.add(tag+i)}})
  g.fillStyle='rgb(251,252,255)';g.fillRect(0,0,W,W);turn(T,Math.min(time,timing.end));shade(T);g.drawImage(under,0,0)
  const beat=timing.on.reduce((k,a)=>time>=a&&time-a<.8?Math.max(k,Math.exp(-(time-a)/.2)):k,0), done=time>=timing.end
  const run=(list,tag)=>{const balls=[];list.forEach((s,i)=>{
    const t=T[s.g];if(t<s.t)return
    const finished=baked.has(tag+i),age=(t-s.t),u=Math.min(1,age/s.d)
    const p=finished?s.p[s.p.length-1]:stroke(g,s,s.spiral?u*u*(3-2*u):s.l?u:ease(u))
    if(s.b&&!finished)balls.push([p,s.c,s.b*(1+.7*Math.exp(-age/.15))]);else if(s.b&&s.k)balls.push([p,s.c,s.b*.62*(1+(done?0:.5*beat))])
   });return balls}
  const lower=run(data.under,'u')
  if(beat>.02&&!done)for(const f of data.fills){
   const t=T[f.g];if(t<f.t)continue
   const u=ease((t-f.t)/f.d)
   for(const q of [f.a,f.b]){const n=Math.max(2,Math.floor(u*(q.length-1))+1)
    for(const [wd,al] of [[5+14*beat,.14*beat],[5+4*beat,.3*beat]]){g.strokeStyle=rgba(f.c,al);g.lineWidth=wd;path(g,q,n);g.stroke()}}
  }
  for(const b of lower)ball(g,...b)
  g.drawImage(over,0,0)
  for(const b of run(data.over,'o'))ball(g,...b)
  ball(g,[O,O],NAVY,9+(done?0:1.2*beat))
 }
 function frameLoop(){
  requestAnimationFrame(frameLoop)
  if(!wanted()){hide();return}
  const live=(playing||paused)&&box?.cues?.length
  if(!live&&!shown)return
  if(!data){load();return}
  if(live&&timing?.box!==box){timing=plan();last=[Infinity,Infinity]}
  if(!timing)return
  show();paint(live?scoreTime()+Math.max(0,timing.rounds-(player?.roundsLeft??timing.rounds))*finish:timing.end)
 }
 el('entry').addEventListener('input',hide,true)
 el('composerStyle').addEventListener('change',()=>{if(wanted())load();else hide()})
 requestAnimationFrame(frameLoop)
 return {hide,get active(){return shown}}
})()

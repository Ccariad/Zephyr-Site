// "Zimmer": an original orchestral piece that draws the Liszt flower, one stroke for each note.
window.zimmer243=(()=>{
const END=97.1
let data,audio,paint=null
// The thirteen filled-in letters are not your name, so their letter-by-letter text stays out of sight.
const hide=on=>{for(const id of ['pairs','letterMath','endTitle','endFacts','firstLook','reading']){const e=document.getElementById(id);if(!e)continue
 if(on)e.style.setProperty('display','none','important');else e.style.removeProperty('display')}}
const get=async(url,kind)=>{const r=await fetch(url);if(!r.ok)throw Error('The music could not load. Tap Play to retry.');return r[kind]()}
function clear(){
 paint=null
 hide(false)
 document.getElementById('zimmerDots')?.remove();document.getElementById('zimmerHeart')?.remove()
 const m=document.getElementById('melody');if(!m)return;m.style.filter='';if(m.dataset.zimmer){m.removeAttribute('transform');delete m.dataset.zimmer}
}
function build(){
const {ev,sections,hits,turn}=data
const svg=document.getElementById('drawing'),m=document.getElementById('melody'),NS=svg.namespaceURI;document.getElementById('phrasePearl')?.remove();
const els=[...m.querySelectorAll('path,circle,ellipse')].filter(e=>!e.closest('defs'));
const top=document.createElementNS(NS,'g');top.id='zimmerDots';m.append(top);
const items=els.map(e=>{e.style.visibility='hidden';const s=e.getAttribute('stroke'),it={e,role:e.dataset.role,p:+e.dataset.letter,w:+e.getAttribute('stroke-width')||1,op:+e.getAttribute('opacity')||1,line:e.tagName==='path'&&!!s&&s!=='none'};
 if(it.line){it.L=e.getTotalLength();if(it.L<1)it.line=false}
 if(it.line){const c=document.createElementNS(NS,'circle');it.r=Math.max(1.4,Math.min(3,it.w*1.2));c.setAttribute('fill',s.startsWith('url')?'#570c29':s);c.style.visibility='hidden';top.append(c);it.c=c}
 return it});
const darker=c=>{const x=c.match(/[0-9a-f]{2}/gi);return x&&c[0]==='#'?'#'+x.map(h=>Math.round(parseInt(h,16)*.55).toString(16).padStart(2,'0')).join(''):'#3a0d20'};
const mk=(parent,d,color,w,role,p)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('fill','none');e.setAttribute('stroke',color);e.setAttribute('stroke-linecap','round');parent.append(e);e.style.visibility='hidden';
 const c=document.createElementNS(NS,'circle');c.setAttribute('fill',color);c.style.visibility='hidden';top.append(c);
 const it={e,c,role,p,w,op:1,line:true,L:e.getTotalLength(),r:role==='heart'?1.6:1.1};items.push(it);return it};
for(const p of [...new Set(items.filter(i=>i.p>=0).map(i=>i.p))]){
 const get=r=>items.find(i=>i.p===p&&i.role===r),rib=get('rib'),call=get('call'),ans=get('answer');if(!rib||!call||!ans)continue;
 const at=(it,u)=>it.e.getPointAtLength(it.L*u),O=at(rib,0),
  side=it=>{const a=at(it,0),b=at(it,1),flip=Math.hypot(a.x-O.x,a.y-O.y)>Math.hypot(b.x-O.x,b.y-O.y);return u=>at(it,flip?1-u:u)},
  R=side(rib),C=side(call),A=side(ans),col=darker(call.e.getAttribute('stroke')),g=rib.e.parentNode,f=v=>v.x.toFixed(2)+' '+v.y.toFixed(2),
  mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});
 mk(g,'M'+Array.from({length:30},(_,k)=>f(R(k/29*.92))).join('L'),col,1.1,'anat',p);             // central vein
 for(let k=1;k<=9;k++){const u=k*.085;for(const E of [C,A]){                                     // branching side veins
   const from=R(u),to=mix(from,E(Math.min(.96,u+.13)),.9),ctrl=mix(mix(from,to,.45),R(Math.min(.95,u+.12)),.45);
   mk(g,'M'+f(from)+'Q'+f(ctrl)+' '+f(to),col,.65,'anat',p);
   const m1=mix(mix(from,ctrl,.6),mix(ctrl,to,.6),.6),tw=mix(from,E(Math.min(.97,u+.2)),.72);
   mk(g,'M'+f(m1)+'Q'+f(mix(m1,tw,.3))+' '+f(tw),col,.4,'anat',p)}}
 for(let k=0;k<16;k++){const u=.1+k*.017,a=mix(R(u),C(u+.02),.75),b=mix(R(u+.07),A(u+.09),.75);    // fine shading
   mk(g,'M'+f(mix(R(u),a,k%2?.9:.2))+'L'+f(mix(R(u+.04),b,k%2?.2:.9)),col,.3,'anat',p)}}
const heart=document.createElementNS(NS,'g');heart.id='zimmerHeart';m.insertBefore(heart,top);
for(let j=0;j<81;j++){const a=j*2.399963,len=38+92*Math.sqrt((j+1)/81),P=(r,t)=>(400+r*Math.cos(t)).toFixed(2)+' '+(397+r*Math.sin(t)).toFixed(2);
 mk(heart,'M'+P(3,a)+'C'+P(len*.45,a+.55)+' '+P(len*.85,a+.45)+' '+P(len,a+.05),j%3===0?'#5a0c29':j%3===1?'#a86f00':'#d99400',1.25,'heart',-1)}
const ids=[...new Set(items.filter(i=>i.role!=='resolution'&&i.role!=='heart').map(i=>i.p))];
const size=p=>Math.max(...items.filter(i=>i.p===p&&i.role==='call').map(i=>i.L||0));
const bySize=[...ids].sort((a,b)=>size(b)-size(a)),slow=bySize.slice(0,6),quick=bySize.slice(6);
const moments=(a,b,who)=>{const g=[];for(const e of ev){if(e[0]<a||e[0]>=b||(who&&!who.includes(e[4])))continue;if(!g.length||e[0]-g.at(-1)[0]>.045)g.push(e)}return g};
const lead=['cello','oboe','violins','horn','flute','brass'];let sn=0,q=0;const order=[];
// every note moves the pen: a line advances one step on each note it is given
const sew=(lines,notes)=>{const n=lines.length,N=notes.length;if(!N)return;
 const step=j=>{const t=notes[j][0],next=notes[j+1]?.[0]??t+.45;return {t,d:Math.min(.6,Math.max(.12,next-t)),v:notes[j][2]}};
 lines.forEach((it,i)=>{it.steps=[];
  if(N>=n)for(let j=Math.floor(i*N/n);j<Math.floor((i+1)*N/n);j++)it.steps.push(step(j));
  else it.steps.push(step(Math.floor(i*N/n)))})};
sections.forEach(([a,b,kind])=>{const p=kind==='S'?slow[sn++]:quick[q++];order.push(p);
 const of=roles=>items.filter(i=>i.p===p&&roles.includes(i.role));
 const tune=moments(a,b+.05,lead),fan=of(['contour','vein','rib','anat']);
 // the two heavy outlines follow the melody, a stretch of line for every melody note
 for(const it of of(['call','answer','flourish'])){it.steps=tune.map((g,j)=>({t:g[0],d:Math.min(1.1,Math.max(.16,(tune[j+1]?.[0]??g[0]+g[1])-g[0])),v:g[2]}))}
 // the fine lines follow the running notes
 sew(fan,moments(a+.02,b+.05,kind==='S'?['piano']:null));
 const f=of(['fold'])[0];if(f){const all=fan.flatMap(i=>i.steps||[]);f.steps=all.sort((x,y)=>x.t-y.t)}});
items.filter(i=>i.role==='resolution').forEach((it,j)=>{it.steps=[{t:hits[j%hits.length],d:.5,v:110}]});
items.filter(i=>i.role==='heart').forEach((it,j)=>{it.steps=[{t:hits[Math.floor(j/81*hits.length)]+(j%20)*.018,d:.8,v:100}]});
for(const it of items)it.t=it.steps?.[0]?.t;
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),2);
// where each line sits inside the turning flower, measured once
const inverse=m.getScreenCTM().inverse()
for(const it of items)if(it.line){it.c.style.opacity=1;it.to=inverse.multiply(it.e.getScreenCTM())}
const progress=(it,t)=>{let u=0,last=null;for(const s of it.steps){if(t<s.t)break;u+=ease((t-s.t)/s.d);last=s}return [u/it.steps.length,last]}
const put=(it,key,el,name,value)=>{if(it[key]!==value){it[key]=value;el.style[name]=value}}
return t=>{
 t=Math.max(0,Math.min(t,END))
 let flash=0;for(const h of hits)if(t>=h)flash=Math.max(flash,Math.exp(-(t-h)/.35))
 if(flash<.01)flash=0
 const i0=Math.min(turn.length-1,Math.round(t*30))
 m.setAttribute('transform','rotate('+(turn[i0]+2*flash).toFixed(3)+' 400 400) translate(400 400) scale('+(1+.022*flash).toFixed(4)+') translate(-400 -400)')
 const filter='saturate('+(1.3+.45*flash).toFixed(2)+')';if(m.style.filter!==filter)m.style.filter=filter
 for(const it of items){
  const {e,c}=it,[u,s]=progress(it,t)
  if(!s){put(it,'v',e,'visibility','hidden');if(c)put(it,'cv',c,'visibility','hidden');continue}
  put(it,'v',e,'visibility','visible')
  if(it.role==='fold'){put(it,'o',e,'opacity',String(Math.min(1,.35+1.6*u)));continue}
  if(!it.line){put(it,'o',e,'opacity',String(u));continue}
  const age=t-s.t,moving=age<s.d,beat=Math.exp(-age/.14)
  put(it,'da',e,'strokeDasharray',it.L+' '+(it.L+2));put(it,'do',e,'strokeDashoffset',(it.L*(1-u)).toFixed(2))
  put(it,'o',e,'opacity','1');put(it,'sw',e,'strokeWidth',(it.w*(1.3+(moving?.9*beat:0)+.7*flash)).toFixed(2))
  const keep=['call','answer','flourish','resolution','heart'].includes(it.role),fade=keep||u<.999?1:Math.max(0,1-Math.max(0,age-s.d)/.8)
  if(fade<=0){put(it,'cv',c,'visibility','hidden');continue}
  if(it.at!==u){it.at=u;const q=e.getPointAtLength(it.L*u),r=new DOMPoint(q.x,q.y).matrixTransform(it.to);c.setAttribute('cx',r.x.toFixed(2));c.setAttribute('cy',r.y.toFixed(2))}
  const radius=((it.role==='heart'?1.5:1)*it.r*(u<.999?1.4+1.4*beat:fade)*(1+flash)).toFixed(2)
  if(it.rad!==radius){it.rad=radius;c.setAttribute('r',radius)}
  put(it,'cv',c,'visibility','visible')
 }
}
}
return {
 end:END,clear,
 wanted:()=>document.getElementById('composerStyle').selectedOptions[0]?.dataset.piece==='zimmer',
 async load(){
  data||=await get('/harmony/zimmer-243-v1.json','json')
  audio||=new Blob([await get('/harmony/zimmer-243-v1.m4a','arrayBuffer')],{type:'audio/mp4'})
  // the player releases its address when it stops, so each play gets a new one
  return URL.createObjectURL(audio)
 },
 // the Liszt flower needs thirteen letters for its thirteen petals
 letters(name){let out=name.trim()||'LOVE';const word=out;while(out.replace(/[^\p{L}\p{N}]/gu,'').length<13)out+=word;return out.slice(0,[...out].findIndex((c,i)=>out.slice(0,i+1).replace(/[^\p{L}\p{N}]/gu,'').length===13)+1)},
 begin(){hide(true);document.getElementById('melody').dataset.zimmer='1';paint=build();paint(0)},
 get active(){return !!paint},
 paint:t=>paint(t)
}
})()

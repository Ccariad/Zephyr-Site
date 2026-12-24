// Move whole drawing assignments only. Note order, legend and score stay intact.
function balancePetals(items, hue=x=>x, position=(_,i)=>i){
 const n=items.length
 if(n<4)return items.slice()
 const order=items.map((_,i)=>i).sort((a,b)=>position(items[a],a)-position(items[b],b))
 const chips=order.map(i=>hue(items[i]))
 const rgb=chips.map(s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)))
 const warm=rgb.map(([r,g,b])=>r>g*1.2&&r>b*.95)
 const cost=rgb.map((p,i)=>rgb.map((q,j)=>{
  const distance=Math.hypot(...p.map((x,k)=>x-q[k]))
  return distance===0?1000:distance<90?45:warm[i]&&warm[j]?10:0
 }))
 const idx=order.map((_,i)=>i)
 function score(){
  let sum=0
  for(let i=0;i<n;i++){
   const a=idx[i],b=idx[(i+1)%n]
   sum+=cost[a][b]+(a===i?0:1)
   if(n>=6&&chips[a]===chips[idx[(i+2)%n]])sum+=4
  }
  return sum
 }
 function swap(i,j){const a=idx[i];idx[i]=idx[j];idx[j]=a}
 let best=score()
 for(let pass=0;pass<Math.min(n,16)&&best>0;pass++){
  let chosen
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   if(chips[idx[i]]===chips[idx[j]])continue
   swap(i,j)
   const value=score()
   if(value<best){chosen=[i,j];best=value}
   swap(i,j)
  }
  if(!chosen)break
  swap(...chosen)
 }
 // A pair swap can get stuck in two alternating runs. Interleave groups
 // across even and odd seats to reach the minimum possible repeat count.
 const groups=new Map()
 chips.forEach((c,i)=>{if(!groups.has(c))groups.set(c,[]);groups.get(c).push(i)})
 const runs=[...groups.values()].sort((a,b)=>b.length-a.length)
 const minimum=Math.max(0,2*runs[0].length-n)
 function repeats(){return idx.filter((a,i)=>chips[a]===chips[idx[(i+1)%n]]).length}
 if(repeats()>minimum){
  const seats=idx.map((_,i)=>i).sort((a,b)=>a%2-b%2||a-b)
  const flat=runs.flat()
  let candidate=idx.slice(),fewest=repeats()
  for(let offset=0;offset<n;offset++){
   seats.forEach((v,i)=>idx[(v+offset)%n]=flat[i])
   const r=repeats(),value=score()
   if(r<fewest||r===fewest&&value<best){candidate=idx.slice();fewest=r;best=value}
  }
  idx.splice(0,n,...candidate)
 }
 const result=items.slice()
 order.forEach((slot,i)=>result[slot]=items[order[idx[i]]])
 return result
}

function shadedSpirals(svg,plan,letters,paths){
 const {cos,sin,exp,PI:pi}=Math,tau=pi*2
 const pair=plan.performance.filter(e=>!e.answer),n=pair.length
 const replies=new Map(plan.performance.filter(e=>e.answer).map(e=>[e.id,e]))
 const notes=plan.events.filter(e=>!e.k).sort((a,b)=>a.time-b.time)
 const last=notes.at(-1)?.time||plan.end
 const mix=(x,y,u)=>x+(y-x)*u
 const node=(parent,tag,atts)=>{
  const el=document.createElementNS(svg.namespaceURI,tag)
  for(const [key,v] of Object.entries(atts))el.setAttribute(key,v)
  parent.append(el);return el
 }
 const g=$('melody')
 g.replaceChildren()
 g.setAttribute('transform','translate(540 210) scale(.375)')
 g.setAttribute('data-flower','Shaded spirals')
 const defs=node(g,'defs',{})
 const all=[]
 // Give each letter a prominent turn before repeating large coils.
 const owners=Array.from({length:Math.max(20,n)},(_,i)=>Math.ceil((i+1)*n/Math.max(n,20))-1)
 const major=new Set(owners.map((_,i)=>i).filter(i=>n<=20?i%2===0:Math.floor((i+1)*10/n)>Math.floor(i*10/n)))
 const toneAt=i=>legacyJewel(pair[owners[i]])
 if(n<=10)for(const id of [...major]){
  const same=[...major].filter(i=>toneAt(i)===toneAt(id))
  if(same.length<=5||same.at(-1)!==id)continue
  const other=owners.findIndex((_,i)=>!major.has(i)&&toneAt(i)!==toneAt(id)&&[...major].filter(j=>toneAt(j)===toneAt(i)).length<5)
  if(other>=0){major.delete(id);major.add(other)}
 }
 // Project the ordered letter keys and their signed intervals onto a circle.
 // Keep ten prominent petals, the shared center, timing and original colors.
 const angles=pair.map((q,i)=>{
  const letter=letters[q.id]??q
  const [a,b]=heard(letter)
  return tau*((letter.source+1)/26+i/(n+1)) + Math.log2(b/a)*pi/2
 })
 const contour=angles.reduce((sum,a,i)=>sum+sin(a+(i+1)*2.399963),0)/Math.sqrt(n)
 const phase=.30*Math.tanh(contour)
 let large=0,small=0
 for(let i=0;i<n;i++){
  const e=pair[i],b=replies.get(e.id),k=e.k,l=b?.k??k,v=k-l,D=Math.abs(v)
  const col=jewel(e),edge=jewelEdge(e)
  const total=Math.max(20,n),start=Math.floor(total*i/n),count=Math.floor(total*(i+1)/n)-start
  for(let j=0;j<count;j++){
   const id=start+j,big=major.has(id)
   const sector=big?large++:small++
   const hand=(Math.sign(v)||1)*(j===2?-1:1)
   const q=pair[(i+1)%n].k
   const arc=angles[i]+j*2.399963
   const bend=sin(arc+angles[(i+1)%n]*.5+phase)
   const spread=cos(arc+phase)
   const height=big?Math.min(277,161+24*D+13*q+24*cos(sector*2.41)):66+10*l+10*sin(sector*2.41)
   const length=Math.min(big?277:129,height*(1+.17*bend))
   const breadth=big?94+10*l+6*k+16*sin(sector*2.41):32+4*k
   const width=Math.min(big?156:60,breadth*(1+.14*spread))
   const root=201,lean=(big?.16:.085)*bend+(big?.14:.05)*sin(sector*2.41+v*.73)
   const slot=big||(total===20)?sector*3%10:sector*10/(total-10)
   const angle=phase+.035*spread+tau*(slot+(big?.5:0))/10-(big?.05*hand:0)+.022*(v-1)+.032*sin(sector*2.41)
   function coil(side){
    return Array.from({length:181},(_,z)=>{
     const u=z/180,theta=tau*(1.98+.058*D+.22*spread)*u
     const thick=.154*Math.pow(Math.max(0,sin(pi*u)),.44)*(1-.47*u)
     const r=(exp(-1.24*u)-.26)/.74+side*thick*(1-.36*u)
     const dy=length*.54*(1-r*cos(theta)),x=hand*width*r*sin(theta)*(.85-.15*cos(theta))
     const rad=root+dy,ang=angle+lean*dy/length
     return [rad*sin(ang)+x*cos(ang),-rad*cos(ang)+x*sin(ang)]
    })
   }
   const grad=node(defs,'radialGradient',{id:'coil'+id,gradientUnits:'userSpaceOnUse',cx:0,cy:0,r:root+length*.946})
   const tones=digitOf(e)===0?['#888888','#dddddd','#ffffff','#eeeeee','#dddddd','#777777']:[shadeNote(col,.61),col,'#fafcff',col,col,shadeNote(col,.65)]
   tones.forEach((color,m)=>node(grad,'stop',{offset:[0,.51,.635,.698,.89,1][m],'stop-color':color}))
   const beat=e.downbeat??e.time,unit=(b?.time-beat||1.32)/3
   const t=beat+j*unit*Math.min(2,6/count)
   let end=Math.min(last,t+unit*(big?8:5))
   if(id===total-2)end=Math.max(end,last-1.66)
   if(id===total-1)end=last
   const begin=id===total-1?Math.max(t,last-3.19):t
   const mid=Math.min(begin+unit*(big?3:2),begin+(end-begin)*.56)
   all.push({id,big,slot,col,edge,layoutColor:legacyJewel(e),out:coil(1),back:coil(-1),t:begin,mid,end})
  }
 }
 function rotate(s,a,scale=1){
  for(const p of [s.out,s.back])for(const z of p){
   const [x,y]=z,f=scale+(1-scale)*201/Math.hypot(x,y)
   z[0]=f*(x*cos(a)-y*sin(a));z[1]=f*(y*cos(a)+x*sin(a))
  }
 }
 for(const size of [true,false]){
  const group=all.filter(s=>s.big===size)
  const arranged=balancePetals(group,s=>s.layoutColor,s=>s.slot)
  arranged.forEach((s,i)=>rotate(s,(group[i].slot-s.slot)*tau/10))
 }
 // Fit small replies in the gaps after redistributing the main spirals.
 const near=all.filter(s=>s.big).flatMap(s=>s.out.concat(s.back).filter((p,i)=>i%4===0&&Math.hypot(...p)<330))
 for(const s of all.filter(s=>!s.big)){
  let best=-Infinity,da=0,sz=1
  for(const f of [1,.79,.63])for(let m=-8;m<=8;m++){
   let a=m*.031,min=1e9
   for(let j=0;j<180;j+=12){
    const [x,y]=s.out[j],r=f+(1-f)*201/Math.hypot(x,y),X=r*(x*cos(a)-y*sin(a)),Y=r*(y*cos(a)+x*sin(a))
    for(const pt of near)min=Math.min(min,(pt[0]-X)**2+(pt[1]-Y)**2)
   }
   const score=Math.min(19,Math.sqrt(min))-Math.abs(m)-12*(1-f)
   if(score>best){best=score;da=a;sz=f}
  }
  rotate(s,da,sz)
 }
 // The pen follows the attacks heard in the recording: each one pushes it on
 // within about a tenth of a second, over a very slight steady glide.
 function sweep(p,start,end,heard){
  const len=[0],hits=heard.filter(e=>e.time>=start-.02&&e.time<end-.06)
  for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
  const rise=u=>u<=0?0:1-(1+u/.055)*exp(-u/.055)
  const pushed=t=>hits.reduce((sum,e)=>sum+(.35+e.level)*rise(t-e.time),0)
  const whole=pushed(end)
  return t=>{
   if(t>=end)return 180
   if(t<=start)return 0
   const steady=(t-start)/(end-start)
   const l=(whole?.3*steady+.7*pushed(t)/whole:steady)*len[180]
   let j=1
   while(j<180&&len[j]<l)j++
   return j-1+(l-len[j-1])/(len[j]-len[j-1])
  }
 }
 const xy=p=>p.map(v=>v.toFixed(2)).join(' ')
 const path=(p,x)=>{
  const j=Math.floor(x),tip=j>=180?p[180]:p[j].map((v,k)=>mix(v,p[j+1][k],x-j))
  return {d:'M'+p.slice(0,j+1).map(xy).join('L')+'L'+xy(tip),tip}
 }
 // Once the sound is ready, start, turn and finish every spiral on a heard attack.
 let timed
 function follow(){
  const heard=plan.onsets||notes
  if(timed===heard)return
  timed=heard
  const near=t=>heard.reduce((best,e)=>Math.abs(e.time-t)<Math.abs(best-t)?e.time:best,heard[0]?.time??t)
  for(const s of all){
   s.t=near(s.plan.t);s.end=Math.max(near(s.plan.end),s.t+.5);s.mid=near(s.plan.mid)
   if(!(s.mid>s.t+.2&&s.mid<s.end-.2))s.mid=s.t+(s.end-s.t)*.56
   s.go=sweep(s.out,s.t,s.mid,heard);s.ret=sweep(s.back,s.mid,s.end,heard)
   s.state=undefined
  }
 }
 for(const s of all){
  s.back.reverse()
  s.plan={t:s.t,mid:s.mid,end:s.end}
  const group=node(g,'g',{'data-coil':s.id,'data-tone':s.col,'data-major':s.big,stroke:s.edge,'stroke-width':1.9,'stroke-linejoin':'round',fill:'none'})
  s.front=node(group,'path',{});s.strip=node(group,'path',{fill:'url(#coil'+s.id+')','fill-opacity':.94})
  s.detail=coilDetail(s,group.namespaceURI,group);s.detail(0)
 }
 const marker=node(g,'circle',{r:6,fill:'#fafcff','stroke-width':2.2})
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  follow()
  let pen
  for(const s of all){
   const state=t<s.t?-1:t>=s.end?1:0
   if(state&&state===s.state)continue
   s.state=state
   if(state<0){s.front.removeAttribute('d');s.strip.removeAttribute('d');s.detail(0);continue}
   const front=path(s.out,s.go(t)),u=s.ret(t),rev=path(s.back,u)
   s.front.setAttribute('d',front.d)
   s.detail((s.go(t)+u)/360)
   s.strip.setAttribute('d',u>0?'M'+s.out.slice(Math.floor(180-u)).map(xy).join('L')+'L'+rev.d.slice(1)+'Z':'')
   if(!state&&(s.big||!pen||s.id===all.length-1))pen={pt:t<s.mid?front.tip:rev.tip,edge:s.edge}
  }
  marker.setAttribute('visibility',pen?'visible':'hidden')
  if(pen){marker.setAttribute('stroke',pen.edge);marker.setAttribute('cx',pen.pt[0]);marker.setAttribute('cy',pen.pt[1])}
 }}
}

// Fine threads, woven lace, echo lines and small curling shoots for each spiral.
// Each follows its own spiral's pen: u runs 0 to 1 as the outline goes out and back.
function coilDetail(s,ns,parent){
 const A=s.out,B=s.back.slice().reverse(),h=A.length,pts=A.concat(s.back)
 const hue=s.col,ink=s.edge
 const width=A.map((a,i)=>Math.hypot(a[0]-B[i][0],a[1]-B[i][1])),wmax=Math.max(...width),big=wmax>12
 const group=document.createElementNS(ns,'g'),parts=[]
 group.setAttribute('pointer-events','none')
 const line=q=>'M'+q.map(v=>v[0].toFixed(2)+' '+v[1].toFixed(2)).join('L')
 const mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
 // from and span are fractions of this spiral's own drawing time.
 const add=(d,attrs,from,span,trace=true)=>{
  const e=document.createElementNS(ns,'path')
  e.setAttribute('d',d)
  for(const x in attrs)e.setAttribute(x,attrs[x])
  if(trace){e.setAttribute('pathLength',1);e.setAttribute('stroke-dasharray','1 1')}
  group.appendChild(e);parts.push({e,from,span,trace})
 }
 for(const f of big?[.18,.3,.42,.54,.66,.78]:[.3,.55])
  add(line(A.map((a,i)=>mix(a,B[i],f+.07*Math.sin(i*.16+f*9))).reverse()),{fill:'none',stroke:'#fff','stroke-width':.75,opacity:.85},.5,.5)
 if(big)for(const dir of [1,-1]){
  let d=''
  for(let i=4;i<h-12;i+=3){const j=Math.max(0,Math.min(h-1,i+dir*7));d+=line([mix(A[i],B[i],.08),mix(A[j],B[j],.92)])}
  add(d,{fill:'none',stroke:'#fff','stroke-width':.45},.6,.4,false)
 }
 const off=(E,O,gap,i)=>{const dx=E[i][0]-O[i][0],dy=E[i][1]-O[i][1],n=Math.hypot(dx,dy)||1,t=Math.min(1,width[i]/7);return [E[i][0]+dx/n*gap*t,E[i][1]+dy/n*gap*t]}
 for(const [E,O,back] of [[A,B,false],[B,A,true]])for(const [gap,w,o] of big?[[5,1.3,1],[10.5,.8,.8],[15.5,.55,.55]]:[[4,.8,.8]]){
  const q=E.map((_,i)=>off(E,O,gap,i))
  add(line(back?q.reverse():q),{fill:'none',stroke:hue,'stroke-width':w,opacity:o},back?.5:0,.5)
 }
 if(big){
  const mid=pts.reduce((s,q)=>[s[0]+q[0]/pts.length,s[1]+q[1]/pts.length],[0,0])
  const reach=(Q,i)=>Math.hypot(Q[i][0]-mid[0],Q[i][1]-mid[1])
  const outA=A.reduce((s,q,i)=>s+reach(A,i)-reach(B,i),0)>0,E=outA?A:B,O=outA?B:A
  for(const [f,size,turn] of [[.08,1,1],[.19,.95,-1],[.30,.86,1],[.41,.74,-1],[.52,.62,1],[.63,.5,-1]]){
   const i=Math.floor(h*f),start=off(E,O,5,i),q=E[Math.min(h-1,i+5)]
   for(const [dir,shrink] of [[turn,1],[-turn,1],[turn,.7],[-turn,.7],[turn,.48],[-turn,.48]]){
    const R=Math.min(30,wmax*1.05)*size*shrink,spine=[start]
    let [x,y]=start,th=Math.atan2(q[1]-E[i][1],q[0]-E[i][0])+dir*.75,ok=true
    for(let k=0;k<80;k++){
     th+=dir*(.012+.0032*k)
     const step=R*.072*(1-k/100)
     x+=Math.cos(th)*step;y+=Math.sin(th)*step
     const r=Math.hypot(x,y)
     if(r>462||r<204){ok=false;break}
     spine.push([x,y])
    }
    if(!ok)continue
    // The shoot starts as the pen passes its place on the parent spiral.
    const at=outA?f*.5:1-f*.5
    for(const [from,to,w,n] of [[0,24,3.6,0],[23,48,2.4,1],[47,68,1.5,2],[67,81,.9,3]])
     add(line(spine.slice(from,to)),{fill:'none',stroke:hue,'stroke-width':w*(.55+.45*shrink),'stroke-linecap':'round'},Math.min(.78,at)+n*.05,.06)
    add(line(spine),{fill:'none',stroke:ink,'stroke-width':.8,opacity:.9},Math.min(.78,at),.21)
    break
   }
  }
 }
 parent.appendChild(group)
 let last=null
 return u=>{
  if(u===last)return
  last=u
  for(const q of parts){
   const v=Math.min(1,Math.max(0,(u-q.from)/q.span))
   q.e.style.display=v?'':'none'
   if(q.trace)q.e.style.strokeDashoffset=1-v
   else q.e.style.opacity=.6*v
  }
 }
}

// Your City. Each district has a note-pair footprint and a score-derived elevation.
function cityArt(svg,plan,letters){
 const music=plan.artScore
 if(!music?.attacks.length||!letters.length)return
 const {abs,log2,min,max,floor,round}=Math
 const paper='#fafcff',ink='#202229',unit=x=>max(0,min(1,x))
 const tone=(c,p)=>'rgb('+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*p)).join(',')+')'
 const {PI,sin,cos,tanh}=Math
 const {all,attacks}=music
 const rate=attacks.length/max(.1,attacks.at(-1).time-attacks[0].time)
 const n=letters.length
 const sites=letters.map((letter,i)=>{
  const [a,b]=heard(letter)
  return {q:music.parts[i],c:jewel(letter),turn:tanh(log2(b/a)),pitch:tanh(log2(Math.sqrt(a*b)/243))}
 })
 const site=i=>sites[(i%n+n)%n]
 const span=sites.reduce((s,p)=>s+abs(p.turn),0)/n
 // Continuous features are shared by every score. No name or menu IDs.
 const slope=all.direction,leap=all.leap,dense=all.density
 const incline=unit(-slope*1.6+.12*span)
 const eaves=unit((dense-.46)*3.6)*unit((.4-leap)*5)
 const canal=unit((.36-leap)*5)*unit((.76-dense)*5)
 const stone=unit((2.6-rate)*.85)*unit((.61-leap)*4)
 const sail=unit((leap-.45)*4)*unit((all.level-.32)*6)
 const ridge=unit((dense-.44)*3)*unit((leap-.23)*4)
 const arcade=unit((all.register+.12)*4)*unit((leap-.23)*6)*(1-stone)
 const shore=min(545,max(468,510+44*all.register-30*slope))
 const hill=unit((-all.register-.19)*4.8)*(1-sail)*(1-incline)
 const F=x=>round(x*10)/10
 let markup=''
 function group(t,d,alpha=1){
  markup+='<g data-t="'+t+'" data-d="'+d+'" opacity="'+alpha+'">'
 }
 function end(){markup+='</g>'}
 function line(path,w=2,c=ink,fill='none',op=1){
  markup+='<path d="'+path.replace(/-?\d+\.\d+(?:e-?\d+)?/g,s=>F(+s))+'" pathLength="1" stroke="'+c+'" stroke-width="'+F(w)+'" fill="'+fill+'" opacity="'+op+'"/>'
 }
 const seg=(x,y,X,Y,w,c)=>line('M'+x+' '+y+'L'+X+' '+Y,w,c)
 const box=(x,y,w,h,f=paper,c=ink,k=1.7)=>line('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z',k,c,f)
 function disk(x,y,r,c=paper,w=2){
  line('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z',w,ink,c)
 }
 function arch(x,y,w,h,c,pointed=false){
  const a=x-w/2,b=x+w/2,s=y-h+w*.62
  line('M'+a+' '+y+'V'+s+'Q'+a+' '+(y-h+(pointed?w*.24:0))+' '+x+' '+(y-h)+'Q'+b+' '+(y-h+(pointed?w*.24:0))+' '+b+' '+s+'V'+y+'Z',1.7,ink,c)
  seg(x,y,x,y-h+3,1.3,paper)
 }
 function grid(x,y,w,h,cols,rows,c,kind=0){
  const dx=w/cols,dy=h/rows
  for(let j=0;j<rows;j++)for(let l=0;l<cols;l++){
   const X=x+dx*(l+.5),Y=y+dy*(j+.89)
   if(kind)arch(X,Y,dx*.64,dy*.78,c,kind===2)
   else{
    box(X-dx*.33,Y-dy*.74,dx*.66,dy*.74,c,ink,1.2)
    if(dx>16){seg(X,Y,X,Y-dy*.74,1.5,paper);seg(X-dx*.33,Y-dy*.43,X+dx*.33,Y-dy*.43,1.2,paper)}
   }
  }
 }
 function tree(x,y,h,c){
  seg(x,y,x,y-h,2.8)
  for(let j=1;j<11;j++){
   const w=h*(.02+.014*j),Y=y-h+j*h*.079
   line('M'+(x-w)+' '+Y+'l'+w+' '+(-h*.18)+'l'+w+' '+h*.18+'Z',1.1,ink,j%3?paper:c)
  }
 }
 // Distant contours follow successive voices, with relief set by range.
 const relief=max(ridge,incline,eaves,unit(-all.register*2))
 if(relief>.18)for(let j=0;j<3;j++){
  group(.035*j,.19,.42+.15*j)
  let d='M43 '+shore
  for(let l=0;l<=64;l++){
   const u=l/64,v=all.sample('register',u),a=all.sample('leap',u)
   const Y=shore-70-relief*(208+112*v+72*a-51*j+73*cos(PI*(u*3+j*.47+slope)))
   d+='L'+(43+1114*u)+' '+max(42,Y)
  }
  line(d+'V'+shore+'Z',1.5,ink,paper)
  end()
 }
 // Receding streets and high-rise blocks.
 const depth=min(54,round(13+26*dense+rate))
 for(let i=0;i<depth;i++){
  const u=(i+.5)/depth,{c,q}=site(floor(u*n))
  const w=1090/depth,x=55+u*1090,h=40+(64+215*ridge*(1-hill)+120*sail)*unit(.52+.45*all.sample('register',u)+.32*q.sample('direction',u))
  group(.27*u,.15,.64)
  box(x-w*.48,shore-h,w*.96,h)
  if(ridge>.3&&hill<.55||sail>.3){
   box(x-w*.29,shore-h-12,w*.58,12,c)
   seg(x,shore-h,x,shore-h-34,1)
   grid(x-w*.46,shore-h+2,w*.92,h-6,3,max(2,round(h/15)),tone(c,.56))
  }else{
   line('M'+(x-w*.5)+' '+(shore-h)+'l'+w*.5+' -20l'+w*.5+' 20Z',1.2,ink,c)
   grid(x-w*.45,shore-h+2,w*.9,h-4,2,3,c)
  }
  end()
 }
 function house(x,y,w,h,z,bay){
  const {c,turn,q}=z,a=x-w/2,b=x+w/2,T=y-h
  const r=min(w*.63,70),shadow=tone(c,.42)
  box(a,T,w,h,paper,ink,2.6)
  box(a+6,T+4,w-12,h-4,c,ink,1.2)
  const steps=round(2+4*abs(turn))
  let d='M'+a+' '+T
  if(q.direction>0){
   for(let j=0;j<steps;j++)d+='v'+(-r/steps)+'h'+w*.42/steps
   d+='h'+w*.16
   for(let j=0;j<steps;j++)d+='h'+w*.42/steps+'v'+r/steps
  }else d+='Q'+(x-w*.15)+' '+(T-4)+' '+(x-w*.14)+' '+(T-r)+'h'+w*.28+'Q'+(x+w*.15)+' '+(T-4)+' '+b+' '+T
  line(d+'Z',2.8,ink,paper)
  disk(x,T-r*.45,w*.07,c)
  box(a-2,T,w+4,6,paper)
  const rows=max(2,round(h/49))
  for(let j=0;j<rows;j++){
   const Y=T+9+(h-10)*j/rows,H=(h-10)/rows
   if(bay)box(a+1,Y,w-2,H-3,paper)
   grid(a+7,Y,w-14,H,3,1,bay?c:shadow)
   seg(a+5,Y+H-3,b-5,Y+H-3,2.8,paper)
  }
  arch(x,y,w*.24,min(h*.37,54),shadow)
  if(bay){
   const X=a+w*.23
   line('M'+a+' '+T+'L'+X+' '+(T-r-42)+'L'+(x+6)+' '+T+'Z',2.6,ink,shadow)
   box(a,T,w*.46,49,paper);grid(a,T,w*.46,48,2,1,c,1)
  }
 }
 function temple(x,y,w,h,z){
  const {q,c,turn}=z,m=2+round(3*abs(turn)+q.density)
  const step=h/m
  for(let j=0;j<m;j++){
   const Y=y-step*j,W=w*(1-.56*j/m),r=step*.58
   box(x-W*.29,Y-step,W*.58,step)
   grid(x-W*.28,Y-step*.68,W*.56,step*.68,5,1,c)
   box(x-W*.37,Y-5,W*.74,6,tone(c,.36))
   const t=Y-step*.67
   const roof=k=>'M'+(x-W/2)+' '+(t+k-9)+'Q'+(x-W*.31)+' '+(t+k+7)+' '+x+' '+(t+k-r)+'Q'+(x+W*.31)+' '+(t+k+7)+' '+(x+W/2)+' '+(t+k-9)
   line(roof(0)+'q'+(-W*.45)+' 24 '+(-W)+' 0Z',2.5,ink,c)
   line(roof(6),2.3)
   for(let l=-3;l<=3;l++)seg(x+l*W*.047,t-r*.54+abs(l)*r*.13,x+l*W*.1,t+3,1.1)
  }
  seg(x,y-h-step*.25,x,y-h-step*.25-39,2.8)
  for(let j=0;j<5;j++)disk(x,y-h-step*.25-6*j,5-j*.65,c,1)
 }
 function spire(x,y,w,h,z,clock){
  const {c,q}=z,T=y-h,a=x-w/2
  box(a,T,w,h)
  grid(a+5,T+7,w-10,h-12,3,3,c,2)
  for(const sign of [-1,1]){
   const X=x+sign*w*.45
   box(X-4,T-15,8,h+15,paper)
   line('M'+(X-7)+' '+(T-9)+'l7 -32l7 32Z',1.8,ink,c)
  }
  box(a-4,T-9,w+8,12,c)
  const top=T-min(110,h*.51)
  line('M'+a+' '+(T-9)+'L'+x+' '+top+'L'+(a+w)+' '+(T-9)+'Z',2.6,ink,tone(c,.5))
  for(let j=1;j<5;j++)seg(a+j*w/5,T-9,x,top,1.4,paper)
  seg(x,top,x,top-21,2.3)
  if(clock){
   box(a-4,T+6,w+8,w+8,paper,ink,3)
   disk(x,T+10+w/2,w*.44,c,3);disk(x,T+10+w/2,w*.36)
   for(let j=0;j<12;j++){
    const f=PI*j/6
    seg(x+w*.28*cos(f),T+10+w*(.5+.28*sin(f)),x+w*.36*cos(f),T+10+w*(.5+.36*sin(f)),2)
   }
   seg(x,T+10+w/2,x+w*q.direction*.22,T+10+w*.24,3)
   seg(x,T+10+w/2,x+w*.21,T+10+w*.55,3)
  }
 }
 function dome(x,y,w,h,z){
  const {c}=z,T=y-h
  box(x-w/2,T,w,h)
  grid(x-w*.49,T+6,w*.98,h-10,5,2,c,1)
  const r=min(87,w*.48)
  box(x-r,T-24,2*r,23,c)
  for(let j=-5;j<=5;j++)seg(x+j*r/6,T-24,x+j*r/6,T,2)
  const Y=T-25
  for(let j=6;j>=1;j--){
   const R=r*j/6
   line('M'+(x-R)+' '+Y+'Q'+(x-R)+' '+(Y-r*.84)+' '+x+' '+(Y-r*1.14)+'Q'+(x+R)+' '+(Y-r*.84)+' '+(x+R)+' '+Y+'Z',2,ink,j%2?paper:c)
  }
  box(x-9,Y-r*1.14-18,18,22,paper)
  disk(x,Y-r*1.14-20,8,c);seg(x,Y-r*1.14-21,x,Y-r*1.14-45)
 }
 function glass(x,y,w,h,z,curve){
  const {q,c,turn}=z
  if(curve){
   const T=y-h,tip=x+turn*w*.53
   function at(u,v){return x+turn*w*.53*u+w*(1-u)*(.5-v)+w*sin(PI*u)*(.32*q.direction+.38-v*.91)}
   const pos=(u,v)=>at(u,v)+' '+(y-u*h)
   line('M'+pos(0,0)+'Q'+(x+w)+' '+(y-h*.48)+' '+tip+' '+T+'Q'+(x-w)+' '+(y-h*.48)+' '+pos(0,1)+'Z',2.8,ink,paper)
   for(let j=0;j<7;j++){
    const v=j/6
    let d='M'+pos(0,v)
    for(let k=1;k<=26;k++)d+='L'+pos(k/26,v)
    line(d,j%2?4:2,j%2?c:ink)
   }
   for(let j=1;j<h/14;j++){
    const u=j/(h/14)
    seg(at(u,0),y-h*u,at(u,1),y-h*u,2.5,c)
   }
   seg(tip,T,tip,T-26,2.4)
  }else{
   const levels=1+round(4*abs(turn))
   for(let j=0;j<levels;j++){
    const W=w*(1-.58*j/levels),H=h/levels,Y=y-(j+1)*H
    box(x-W/2,Y,W,H)
    grid(x-W/2+2,Y+2,W-4,H-4,max(2,round(W/13)),max(1,round(H/15)),c)
    box(x+W*.23,Y,W*.27,H,tone(c,.38))
    for(let k=1;k<4;k++)seg(x+W*.23,Y+H*k/4,x+W*.5,Y+H*k/4,1,paper)
   }
   seg(x,y-h,x,y-h-36)
  }
 }
 function bridge(L,R,Y,lift,c,cables){
  const W=R-L
  if(cables){
   const A=L+W*.23,B=R-W*.23,top=Y-lift
   for(const x of [A,B]){
    for(const s of [-1,1])box(x+s*11-4,top,8,shore-top+8,c)
    for(let j=1;j<=5;j++)box(x-12,top+lift*j/6,24,7,c)
   }
   line('M'+L+' '+Y+'Q'+(A-36)+' '+(Y-52)+' '+A+' '+top+'Q'+(L+W/2)+' '+(Y+lift*.72)+' '+B+' '+top+'Q'+(B+36)+' '+(Y-52)+' '+R+' '+Y,4,c)
   for(let j=1;j<28;j++){
    const u=j/28,X=A+u*(B-A)
    seg(X,Y,X,top+3.44*lift*u*(1-u),1.5)
   }
   box(L,Y,W,13,c)
  }else{
   const curve=d=>'M'+L+' '+(Y+d)+'q'+W/2+' '+(-2*lift)+' '+W+' 0'
   line(curve(0),15,ink);line(curve(0),10,c);line(curve(-22),3.6)
   for(let j=0;j<=24;j++){
    const u=j/24,X=L+u*W,T=Y-4*lift*u*(1-u)
    seg(X,T,X,T-22,1.8)
   }
  }
 }
 // Street width, roof heights and landmarks vary with both the pair and phrase.
 const N=min(21,max(3,n,round(5+rate+8*ridge-4*eaves-2*sail)))
 const lot=i=>site(n>N?floor(i*n/N):i)
 const widths=Array.from({length:N},(_,i)=>.78+.48*abs(lot(i).turn)+.38*music.band(i,N).density)
 const total=widths.reduce((a,b)=>a+b,0)
 const zones=[]
 let edge=67
 for(let i=0;i<N;i++){
  const w=1066*widths[i]/total,x=edge+w*.5,u=(i+.5)/N
  const z=lot(i),q=music.band(i,N),t=.055+.58*unit((q.points[0].time-attacks[0].time)/max(.01,attacks.at(-1).time-attacks[0].time))
  const power=unit(.42+.47*q.register+.24*z.pitch+.2*q.direction+.28*q.level)
  zones.push({...z,q,x,u,w,t,power})
  edge+=w
 }
 const focus=zones.reduce((a,b)=>a.power>b.power?a:b)
 const cable=incline>.62
 if(cable){
  group(.08,.34)
  bridge(58,1142,shore-139,215+68*incline,focus.c,true)
  end()
 }
 for(const z of zones){
  const {u,w,x,t,q,c,power}=z
  const h=83+193*power
  const Y=shore-((cable?1:.14*ridge)*151*(1-u))
  group(t,.23)
  if(cable){
   box(x-w*.52,Y,w*1.04,shore-Y+8)
   house(x,Y,w*.98,62+76*power,z,true)
  }else if(eaves>.42){
   if(z===focus||q.density>.74&&abs(x-focus.x)>220)temple(x,Y,min(280,w*1.33,2*x-75,2325-2*x),min(315,h+58),z)
   else for(let j=-2;j<=2;j++)tree(x+j*w*.19,Y,h*(.42+.47*q.sample('density',(j+2)/4)),c)
  }else if(stone>.48){
   box(x-w*.51,Y-h*.73,w*1.02,h*.73)
   grid(x-w*.49,Y-h*.73+6,w*.98,h*.73-8,5,2,c,2)
   spire(x,Y,min(105,w*.53),z===focus?min(345,Y-155):h*.97,z,z===focus)
  }else if(canal>.47){
   house(x,Y,w*.985,min(Y-115,h+55),z,false)
  }else if(hill>.55){
   const climb=min(206,max(24,hill*(38+184*sin(PI*u)**2+46*q.direction)))
   const base=shore-climb
   box(x-w*.52,base,w*1.04,climb+4)
   const rows=max(1,round(climb/49))
   grid(x-w*.47,base+5,w*.94,max(10,climb-8),3,rows,c,1)
   const H=min(base-125,57+power*91)
   box(x-w*.43,base-H,w*.86,H)
   grid(x-w*.41,base-H+7,w*.82,H-12,3,2,c,1)
   for(let l=-2;l<=2;l++)box(x+l*w*.18-w*.055,base-H-12,w*.11,14,c)
   if(abs(u-.5)<.08||power>.65){
    const W=w*.52
    box(x-W/2,base-H-62,W,61)
    arch(x,base-H-8,W*.69,45,c)
    line('M'+(x-W*.63)+' '+(base-H-61)+'l'+W*.63+' -37l'+W*.63+' 37Z',2,ink,c)
   }
   tree(x-w*.43,base+4,68+q.level*58,tone(c,.4))
  }else if(arcade>.5){
   if(q.direction<-.48&&z!==focus)spire(x,Y,w*.56,h*.85,z,false)
   else dome(x,Y,w*.96,min(Y-195,265,h*(z===focus?1.2:.69)),z)
  }else{
   const H=min(Y-66,72+power*240+105*abs(z.turn)+60*q.level)
   glass(x,Y,min(1.04*(x-45),1.04*(1155-x),w*(sail>.5?.79:.94)),H,z,sail>.5||q.direction>.68&&dense<.58)
  }
  end()
 }
 // Quays, river crossings and gardens respond to open space and density.
 group(.54,.19)
 box(48,shore,1104,13,paper)
 for(let i=0;i<55;i++)seg(48+20*i,shore,48+20*i,shore+12,1.1)
 end()
 for(const z of zones){
  group(.63+.23*z.u,.14)
  for(let j=0;j<26;j++){
   const v=j/26,X=z.x+z.w*.31*z.q.sample('direction',v),Y=shore+22+v*min(633-shore,62+61*z.power)
   const w=(.08+.48*z.q.sample('density',v))*z.w*(1-.65*v)
   seg(X-w*.5,Y,X+w*.5,Y,1+3*z.q.sample('level',v),j%3?z.c:tone(z.c,.4))
  }
  end()
 }
 if(eaves>.42||canal>.47||arcade>.5){
  group(.72,.22)
  const X=max(285,min(915,600-315*slope)),W=152+110*span
  bridge(X-W,X+W,shore+58,eaves>.42?93:46,focus.c,false)
  if(eaves>.42)for(let j=0;j<7;j++)tree(79+j*28,shore+24,84+72*all.sample('density',j/7),site(j).c)
  end()
 }else if(stone>.48||ridge>.42){
  group(.72,.235)
  const m=3+round(5*dense)
  for(let j=0;j<m;j++){
   const X=63+j*1074/m,W=1074/m
   line('M'+X+' '+(shore+53)+'v-73h'+W+'v73h-10q'+(10-W*.5)+' -93 '+(20-W)+' 0Z',2,ink,paper)
   box(X,shore-29,W,10,site(j).c)
  }
  end()
 }
 group(.885,.115)
 for(let j=0;j<36;j++){
  const X=66+j*29,Y=min(658,shore+95+19*all.sample('direction',j/36))
  seg(X,Y,X+12+45*all.sample('level',j/36),Y,1.6,site(j).c)
 }
 end()
 svg.setAttribute('viewBox','0 0 1200 690')
 svg.setAttribute('aria-label','Your City, an architectural drawing of the notes in your name')
 svg.innerHTML='<g stroke-linejoin="round" stroke-linecap="round">'+markup+'</g>'
 const art=svg.firstElementChild,bounds=art.getBBox()
 if(bounds.width&&bounds.height){
  const scale=min(1130/bounds.width,624/bounds.height)
  art.setAttribute('transform','translate(600 345) scale('+scale+') translate('+(-bounds.x-bounds.width/2)+' '+(-bounds.y-bounds.height/2)+')')
 }
 const groups=Array.from(svg.querySelectorAll('[data-t]'),g=>({g,t:+g.dataset.t,d:+g.dataset.d,alpha:+g.getAttribute('opacity'),paths:Array.from(g.children)}))
 plan.paintArt=t=>{
  const u=t<0?0:t>=plan.end?1:music.progress?.(t)??unit(t/plan.end)
  for(const a of groups){
   const f=u===1||u>=a.t+a.d-1e-9?1:unit((u-a.t)/a.d)
   if(a.last===f)continue
   a.last=f;a.g.style.visibility=f?'visible':'hidden'
   if(!f)continue
   for(const [j,p] of a.paths.entries()){
    const v=unit((f-.81*j/a.paths.length)/.19)
    p.style.strokeDasharray=v===1?'none':'1'
    p.style.strokeDashoffset=1-v
    p.style.fillOpacity=unit((v-.7)/.3)
   }
  }
 }
}

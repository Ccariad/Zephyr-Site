// Your City. Each district has a note-pair footprint and a score-derived elevation.
function cityArt(svg,plan,letters){
 const music=plan.artScore
 if(!music?.attacks.length||!letters.length)return
 const {sin,cos,PI,abs,log2,min,max,floor,round}=Math
 const paper='#fafcff',ink='#202229',unit=x=>max(0,min(1,x))
 const tone=(c,p)=>'rgb('+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*p)).join(',')+')'
 const n=letters.length,count=min(11,max(5,n)),bay=1020/count
 const zones=Array.from({length:count},(_,i)=>{
  const id=floor(i*n/count),e=letters[id],q=music.parts[id],u=(i+.5)/count
  const local=letters.slice(id,max(id+1,floor((i+1)*n/count)))
  const pairs=local.map(l=>heard(l))
  const delta=pairs.reduce((v,[a,b])=>v+log2(b/a),0)/pairs.length
  const phase=pairs.reduce((v,[a,b],j)=>v+(j+1)*(log2(a/243)+.63*log2(b/243)),0)
  const seed=phase*5+i*2.4+q.direction*2
  const h=130+138*sin(PI*u)+91*q.register+64*abs(delta)+76*q.leap+57*sin(seed)
  return {i,id,q,c:jewel(e),delta,x:90+1020*u+bay*.09*q.direction,h:max(125,min(388,h)),seed,local}
 })
 let markup='',color,shade
 function group(t,d,alpha=1){
  markup+='<g data-t="'+t+'" data-d="'+d+'" opacity="'+alpha+'">'
 }
 function done(){markup+='</g>'}
 function line(d,w=1.5,c=ink,f='none',opacity=1){
  markup+='<path d="'+d+'" pathLength="1" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" opacity="'+opacity+'"/>'
 }
 function rect(x,y,w,h,fill=paper,s=ink,k=1.5){line('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z',k,s,fill)}
 function pick(z){color=z.c;shade=tone(color,.42)}
 // Horizontal ledges, recessed shadow lines and the receding right elevation.
 function slab(x,y,w,thick,depth){
  const a=x-w/2,b=x+w/2,d=depth*.39
  line('M'+a+' '+y+'l'+depth+' '+(-d)+'h'+w+'l'+(-depth)+' '+d+'Z',1.4,ink,paper)
  line('M'+b+' '+y+'l'+depth+' '+(-d)+'v'+thick+'l'+(-depth)+' '+d+'Z',1.2,ink,shade)
  rect(a,y,w,thick,paper,ink,1.8)
  line('M'+a+' '+(y+thick-1)+'h'+w,2.4,ink)
  line('M'+(a+2)+' '+(y+2)+'h'+(w-4),1.5,color)
 }
 function pier(x,top,w,bottom){
  rect(x,top,w,bottom-top,paper,ink,1.9)
  rect(x+w*.76,top,w*.24,bottom-top,shade,ink,1)
  let courses=''
  for(let y=top+6,j=0;y<bottom-4;y+=6,j++)
   courses+='M'+x+' '+y+'h'+w+'M'+(x+w*(.18+.16*(j%3)))+' '+y+'v-6'
  line(courses,.72,ink,'none',.68)
 }
 function glass(x,y,w,h,z,num){
  const a=x-w/2,m=max(3,round(w/(12+7*z.q.density))),b=w/m
  rect(a,y,w,h,ink)
  for(let j=0;j<m;j++){
   const l=a+j*b+1.4,v=b-2.8
   const c=jewel(z.local[(j+num)%z.local.length])
   const f=sin(z.seed+j*1.91+num*3.1)
   rect(l,y+3,v,h-5,f<-.58?tone(c,.32):paper,ink,.75)
   const high=y+3+(h-6)*(.28+.18*z.q.sample('direction',j/m))
   line('M'+l+' '+high+'h'+v,1.1)
   if(f>-.55)rect(l,high,v,(h-6)*.26,c,ink,.75)
   if(j%3===1){
    const X=l+v/2,Y=y+h*.62
    line('M'+X+' '+(Y-h*.27)+'l'+v*.43+' '+h*.27+'l'+(-v*.43)+' '+h*.27+'l'+(-v*.43)+' '+(-h*.27)+'Z',.9,ink,c)
   }
  }
 }
 function pine(x,y,h){
  line('M'+x+' '+y+'v'+(-h),1.8,ink)
  let boughs=''
  for(let j=1;j<19;j++){
   const yy=y-h+j*h*.047,w=h*(.018+.008*j)*(.86+.14*sin(x+j*4))
   boughs+='M'+(x-w)+' '+yy+'l'+w+' '+(-h*.054)+'l'+w+' '+h*.054+'Z'
  }
  line(boughs,1,ink,shade)
 }
 // Distant ridges drawn from the melodic contour.
 for(let k=0;k<3;k++){
  group(k*.042,.18,.22+k*.09)
  let d=''
  for(let j=0;j<=84;j++){
   const y=300+45*k-64*music.all.sample('register',j/84)-66*cos(2*PI*j/84)+15*sin(j*.41+k)
   d+=(j?'L':'M')+(55+j*1090/84)+' '+y
  }
  line(d,1.1,ink);done()
 }
 for(const z of zones){
  pick(z)
  group(.025+z.i*.2/count,.14,.52)
  for(let j=-3;j<=3;j++)pine(z.x+j*bay*.155,435,118+86*sin(z.seed+j*.83))
  done()
 }
 // A masonry core carries a stack of independently offset terraces.
 for(const z of zones){
  pick(z)
  const {x,i,q,h,seed,delta}=z
  const t=.018+.48*i/count,base=464,levels=max(3,round(h/(48-10*q.density))),step=h/levels
  const width=bay*(.68+.12*cos(seed)),cx=x+width*.21*(delta<0?-1:1)
  const top=base-h-26-38*q.level
  group(t,.153)
  pier(cx-width*.13,top,width*.26,base)
  slab(cx,top-3,width*.34,6,12)
  done()
  for(let j=0;j<levels;j++){
   const u=j/levels,y=base-step*(j+1)
   const w=width*(1-.36*u+.14*q.sample('register',u))
   const mid=x+width*(.14*q.sample('direction',u)+.1*sin(seed+j*.85))
   const over=w*(1.23+.24*abs(delta)+.18*q.sample('leap',u))
   group(t+.22*u,.085)
   glass(mid,y+4,w,step-2,z,j)
   pier(mid-w*.43,y+3,w*.1,y+step+2)
   slab(mid+w*.055*cos(j+seed),y,over,7+q.level*4,min(26,w*.23))
   done()
  }
  group(t+.185,.095)
  pier(cx-width*.076,top+6,width*.15,base)
  line('M'+cx+' '+(top+11)+'V'+(base-4),2,color)
  done()
 }
 // Low waterfront buildings, stepped embankment and groves.
 for(const z of zones){
  pick(z)
  const {x,i,q,seed}=z
  const t=.54+.18*i/count,w=bay*.93,h=46+45*q.density+12*sin(seed)
  group(t,.13)
  pier(x-w*.49,491-h,w*.98,492)
  glass(x,494-h,w,h*.65,z,0)
  slab(x-w*.04,489-h,w*1.13,9,17)
  slab(x,493-h*.33,w*1.04,6,15)
  for(let j=0;j<3;j++)pine(x+w*(.28+j*.09),501,48+34*(1+sin(seed+j*2)))
  done()
 }
 const spans=5+round(music.all.density*4),W=1080/spans
 for(let j=0;j<spans;j++){
  const x=60+j*W
  pick(zones[floor(j*count/spans)])
  group(.72+.098*j/spans,.114)
  pier(x+4,500,W*.115,543)
  slab(x+W*.5,492,W,11,14)
  line('M'+x+' 478h'+W+'M'+x+' 485h'+W,1.8)
  for(let k=0;k<9;k++)line('M'+(x+k*W/9)+' 478v14',1.2)
  done()
 }
 for(const z of zones){
  pick(z)
  group(.795+.09*z.i/count,.115)
  for(let j=0;j<60;j++){
   const v=j/60,x=z.x+sin(z.seed+13.7*j)*bay*(.42-.23*v)
   line('M'+x+' '+(541+v*(64+z.h*.15))+'h'+(4+28*(1-v)*abs(cos(j*5))),j%3?1.4:3,j%4?shade:color,'none',.86-.67*v)
  }
  done()
 }
 group(.88,.12)
 line('M35 544H1165M1100 550H96',2.2)
 done()
 svg.setAttribute('viewBox','0 0 1200 690')
 svg.setAttribute('aria-label','Your City, an architectural drawing of the notes in your name')
 svg.innerHTML='<g stroke-linejoin="round" stroke-linecap="round">'+markup+'</g>'
 const groups=Array.from(svg.querySelectorAll('[data-t]'),g=>({g,t:+g.dataset.t,d:+g.dataset.d,alpha:+g.getAttribute('opacity'),paths:Array.from(g.children)}))
 plan.paintArt=t=>{
  const u=t<0?0:t>=plan.end?1:music.progress?.(t)??unit(t/plan.end)
  for(const a of groups){
   const f=u===1||u>=a.t+a.d-1e-9?1:unit((u-a.t)/a.d)
   if(a.last===f)continue
   a.last=f;a.g.style.visibility=f?'visible':'hidden'
   if(!f)continue
   for(const [j,p] of a.paths.entries()){
    const v=unit((f-.62*j/a.paths.length)/.38)
    p.style.strokeDasharray=v===1?'none':'1'
    p.style.strokeDashoffset=1-v
    p.style.fillOpacity=unit((v-.7)/.3)
   }
  }
 }
}

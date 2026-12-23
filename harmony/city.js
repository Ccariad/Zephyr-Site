// Your City. Each district has a note-pair footprint and a score-derived elevation.
function cityArt(svg,plan,letters){
 const music=plan.artScore
 if(!music?.attacks.length||!letters.length)return
 const {abs,log2,min,max,floor,round}=Math
 const paper='#fafcff',ink='#202229',unit=x=>max(0,min(1,x))
 const tone=(c,p)=>'rgb('+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*p)).join(',')+')'
 // Adjacent letters share a site only when space is tight.
 const n=letters.length,count=min(11,n)
 const zones=Array.from({length:count},(_,i)=>{
  const id=floor(i*n/count),local=letters.slice(id,floor((i+1)*n/count))
  const pairs=local.map(l=>heard(l))
  const mean=fn=>pairs.reduce((v,[a,b])=>v+fn(a,b),0)/pairs.length
  const delta=mean((a,b)=>log2(b/a)),span=mean((a,b)=>abs(log2(b/a)))
  const pitch=mean((a,b)=>log2(Math.sqrt(a*b)/243))
  const q=local.length===1?music.parts[id]:music.band(i,count)
  const weight=1+.65*min(1.5,span)
  const rise=2**(.78*pitch+1.55*q.register+.55*q.leap+.3*q.level)
  return {i,q,c:jewel(local[0]),delta:Math.tanh(delta),span:unit(span),weight,rise,local}
 })
 const peak=max(...zones.map(z=>z.rise)),total=zones.reduce((v,z)=>v+z.weight,0)
 const extent=min(1040,320*count)
 let edge=600-extent/2
 for(const z of zones){
  z.bay=extent*z.weight/total
  z.x=edge+z.bay/2
  z.h=95+263*z.rise/peak
  edge+=z.bay
 }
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
   const u=(num+j/m)/max(1,z.levels)
   const f=z.q.sample('register',u)-z.q.sample('density',u)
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
 // The distant outline follows the upper voice.
 for(let k=0;k<2;k++){
  group(k*.042,.18,.28)
  let d=''
  for(let j=0;j<=84;j++){
   const y=360+48*k-88*music.all.sample('register',j/84)-46*music.all.sample('density',j/84)
   d+=(j?'L':'M')+(55+j*1090/84)+' '+y
  }
  line(d,1.1,ink);done()
 }
 for(const z of zones){
  pick(z)
  const {x,i,q,h,delta,bay,span}=z
  const t=.018+.48*i/count,base=464,levels=z.levels=max(3,round(h/(52-20*q.density))),step=h/levels
  const width=bay*.69,cx=x+width*.26*delta
  const top=base-h-13-34*q.leap
  group(t,.153)
  pier(cx-width*.13,top,width*.26,base)
  slab(cx,top-3,width*.34,6,12)
  done()
  for(let j=0;j<levels;j++){
   const u=j/levels,y=base-step*(j+1)
   const w=width*(.93-(.18+.32*span)*u+.19*q.sample('register',u))
   const mid=x+width*(.18*q.sample('direction',u)+.2*delta*u)
   const over=w*(1.14+.22*span+.16*q.sample('leap',u))
   group(t+.22*u,.085)
   glass(mid,y+4,w,step-2,z,j)
   pier(mid-w*.43,y+3,w*.1,y+step+2)
   slab(mid+w*.075*delta,y,over,6+q.sample('level',u)*5,min(22,w*.19))
   done()
   // A folded glass roof connects the final terrace to the last pitch.
   if(j===levels-1){
    group(t+.235,.09)
    const left=mid-w*.49,right=mid+w*.49
    const apex=mid+w*.44*q.sample('direction',1)
    const high=top-10-27*q.sample('leap',1)
    line('M'+left+' '+y+'L'+apex+' '+high+'L'+right+' '+y+'Z',2,ink,paper)
    const ribs=4+round(q.density*9)
    for(let k=1;k<ribs;k++){
     const X=left+(right-left)*k/ribs
     line('M'+X+' '+y+'L'+apex+' '+high,1.6,k%2?shade:color)
    }
    done()
   }
  }
 }
 // Bridges span successive districts at the height of their shared voices.
 for(let i=1;i<count;i++){
  const a=zones[i-1],b=zones[i]
  pick(b)
  const y=464-min(a.h,b.h)*(.34+.32*a.q.sample('density',1))
  const l=a.x+a.bay*.18,r=b.x-b.bay*.18
  group(.36+.22*i/count,.11)
  glass((l+r)/2,y,r-l,19,b,1)
  slab((l+r)/2,y+17,r-l+10,5,8)
  done()
 }
 for(const z of zones){
  pick(z)
  const {x,i,q,bay}=z
  const t=.54+.18*i/count,w=bay*.93,h=40+55*q.density+22*q.level
  group(t,.13)
  pier(x-w*.49,491-h,w*.98,492)
  glass(x,494-h,w,h*.65,z,0)
  slab(x-w*.04,489-h,w*1.13,9,17)
  slab(x,493-h*.33,w*1.04,6,15)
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
   const v=j/60,x=z.x+z.q.sample('direction',v)*z.bay*(.42-.23*v)
   line('M'+x+' '+(541+v*(64+z.h*.15))+'h'+(4+28*(1-v)*z.q.sample('density',v)),j%3?1.4:3,j%4?shade:color,'none',.86-.67*v)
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

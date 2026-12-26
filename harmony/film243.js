// Typing 243 in Your Flower plays the flower drawn to The 243 Pull.
window.film243=(()=>{
 const el=id=>document.getElementById(id)
 let video=null
 const wanted=()=>el('first').value.trim()==='243'&&!el('second').value.trim()&&!el('dateInput').value&&el('pattern').value==='music'&&el('composerStyle').selectedIndex===0
 const hidden=()=>[el('drawing'),document.querySelector('#stage .plateField')].filter(Boolean)
 function place(){
  if(!video)return
  const d=el('drawing'),w=d.getBoundingClientRect(),s=el('stage').getBoundingClientRect()
  const side=Math.min(w.width,w.height)
  Object.assign(video.style,{left:(w.left-s.left+(w.width-side)/2)+'px',top:(w.top-s.top+(w.height-side)/2)+'px',width:side+'px',height:side+'px'})
 }
 function play(){
  stop()
  document.body.classList.remove('waiting')
  const guide=document.querySelector('.guide');if(guide)guide.hidden=true
  el('first').blur();el('reading').hidden=true;el('position').textContent='';el('drawing').classList.add('rose');el('stage').classList.remove('alternate')
  video=document.createElement('video')
  video.src='/harmony/243-pull.mp4?v=2';video.playsInline=true;video.preload='auto';video.muted=!+el('level').value
  video.setAttribute('playsinline','');video.setAttribute('aria-label','The 243 flower drawn to The 243 Pull')
  video.style.cssText='position:absolute;z-index:3;object-fit:contain;cursor:pointer'
  video.onplay=()=>showPlay(true)
  video.onpause=video.onended=()=>showPlay(false)
  video.onerror=()=>{el('error').textContent='The 243 video could not play. Tap Play again.';stop()}
  video.onclick=e=>{e.stopPropagation();toggle()}
  for(const n of hidden())n.style.visibility='hidden'
  const stage=el('stage');if(getComputedStyle(stage).position==='static')stage.style.position='relative'
  stage.appendChild(video);place();requestAnimationFrame(place)
  video.play().then(()=>{el('error').textContent=''}).catch(()=>{showPlay(false);el('error').textContent='Tap Play to start sound.'})
 }
 function toggle(){ if(!video)return; if(video.paused){if(video.ended)video.currentTime=0;video.play()}else video.pause() }
 function stop(){
  if(!video)return
  const v=video;video=null;v.onplay=v.onpause=v.onended=v.onerror=null;v.pause();v.removeAttribute('src');v.load();v.remove()
  for(const n of hidden())n.style.visibility=''
  showPlay(false)
 }
 addEventListener('resize',place)
 // picking another composer hands the stage back to that composer
 el('composerStyle').addEventListener('change',()=>{if(!video||wanted())return;const going=!video.paused;stop();if(going)start()})
 // 243 is its own piece, so the composer box names Zephyre while that piece is what plays
 const own=el('composerStyle').options[0],usual=own.textContent
 function label(){
  const mine=el('first').value.trim()==='243'&&!el('second').value.trim()&&!el('dateInput').value&&el('pattern').value==='music'
  const text=mine?'Zephyre Weatherford':usual;if(own.textContent!==text)own.textContent=text
 }
 for(const type of ['input','change','click','keyup'])document.addEventListener(type,()=>setTimeout(label),true)
 addEventListener('pageshow',label);setTimeout(label);setTimeout(label,800)
 return {wanted,play,toggle,stop,get active(){return !!video}}
})()

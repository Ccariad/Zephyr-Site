;(()=>{
 const deep=new URLSearchParams(location.search).get('inside')==='1'
 const page='/harmony/?inside=1'
 const how=document.querySelector('a[href="#learn"]'),story=document.querySelector('a[href="#story"]')
 const add=$('addDuet')
 add.onclick=()=>{
  const show=$('secondBox').hidden
  showSecond(show)
  $('first').dispatchEvent(new Event('input',{bubbles:true}))
  $(show&&$('first').value?'second':'first').focus()
 }
 $('views').before($('shapeLabel'))
 $('more243').append($('originalPiece'))
 $('gift55').before($('finishActions'))
 $('gift55').before($('more243'))
 const movement=()=>{if($('hearStudy').textContent!=='Listen')$('stage').scrollIntoView({block:'center'})}
 $('move243').addEventListener('click',movement)
 $('hearStudy').addEventListener('click',movement)
 if(!deep){
  for(const [a,hash] of [[how,'learn'],[story,'originStory']]){
   a.onclick=null;a.href=page+'#'+hash;a.target='_blank';a.rel='noopener'
  }
  if(['#story','#learn'].includes(location.hash))location.replace(page+(location.hash==='#story'?'#originStory':'#learn'))
  return
 }
 document.body.classList.add('learn243')
 document.title='Inside Harmony 243 | Zephyre Weatherford'
 document.querySelector('link[rel=canonical]').href=new URL(page,location.origin)
 const guide=$('story'),hero=document.querySelector('.hero')
 hero.before(guide)
 const about=$('aboutHarmony'),explore=$('exploreHarmony')
 guide.prepend(about)
 about.querySelector('h2').textContent='The story of 243'
 explore.querySelector('h2').after($('learn'))
 const intro=document.createElement('section')
 intro.className='deepIntro'
 intro.innerHTML='<h2>Inside Harmony 243</h2><p>How does a number become a note, a color or a petal? Follow the first rose, then try the experiments yourself.</p><div class="studyNav"><a href="/harmony/">Play your name</a><a href="#quickComposer">Compose</a><a href="#experiments">Experiments</a><a href="#sources243">Sources</a></div>'
 guide.prepend(intro)
 for(const id of ['learn','originStory','experiments','colors243','lab'])$(id).open=true
 $('originStory').querySelector('details').open=true
 $('keysLink').click()
 $('melodyIntro').querySelector('p').textContent='Each letter gives you two notes. The distance between them helps shape a curve, and the order of the letters guides the drawing. A composer sets the flower’s form. Change one letter and watch what changes.'
 const sources=document.createElement('section')
 sources.id='sources243';sources.className='studySources'
 sources.innerHTML='<h2>A little Pythagorean history</h2><p>The Pythagoreans described familiar musical intervals with simple proportions. When one note vibrates twice as fast as another, you hear an octave. The A key in the letter composer lets you hear that distance.</p><p>Follow a circle of twelve pure fifths and return to the starting octave. You land just above your first note. That small difference is called the Pythagorean comma.</p><h2>Sources and further reading</h2><a href="https://www.phys.unsw.edu.au/jw/musFAQ.html">Pitch and octaves</a><a href="https://www.physicsclassroom.com/reviews/sound/Sound-Waves-and-Music-Review-Answers">How beats work</a><a href="https://plato.stanford.edu/entries/philolaus/">Philolaus and tuning</a><a href="/mathematical-research.html#harmony-feature">My research on 243</a>'
 guide.append(sources)
 for(const btn of guide.querySelectorAll('[data-example],#limma'))btn.addEventListener('click',()=>$('stage').scrollIntoView({block:'start'}))
 if(location.hash)requestAnimationFrame(()=>$(location.hash.slice(1))?.scrollIntoView())
})()

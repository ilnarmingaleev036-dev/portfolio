(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('page-enter');
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(menu&&nav){
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');menu.focus()}});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target)){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}});
}
const revealTargets=document.querySelectorAll('.hero-title-wrap,.hero-foot,.section-heading,.work-card,.about-content,.stack-item,.process-grid article,.contact-section h2,.contact-bottom,.subpage>*,.detail-work,.about-cards article,.contact-row');
revealTargets.forEach(el=>el.classList.add('reveal'));
if(!reduce&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add('visible'));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#')return;const target=document.querySelector(id);if(target){e.preventDefault();target.scrollIntoView({behavior:reduce?'auto':'smooth'});history.replaceState(null,'',id)}}));
if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 const glow=document.createElement('div');glow.className='cursor-glow';document.body.appendChild(glow);
 let frame=0;
 window.addEventListener('pointermove',e=>{
  if(frame)return;
  const x=e.clientX,y=e.clientY;
  frame=requestAnimationFrame(()=>{
   glow.style.transform='translate3d('+x+'px,'+y+'px,0) translate3d(-50%,-50%,0)';
   frame=0;
  });
 },{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{glow.style.opacity='0'});
 document.documentElement.addEventListener('pointerenter',()=>{glow.style.opacity='0.8'});
}

/* Branded entrance animation */
if(!reduce){
 const intro=document.createElement('div');
 intro.className='intro-screen';
 intro.setAttribute('aria-hidden','true');
 const mark=document.createElement('div');mark.className='intro-mark';mark.append(document.createTextNode('mono'));
 const dot=document.createElement('span');dot.textContent='.';mark.append(dot);
 const caption=document.createElement('div');caption.className='intro-caption';caption.textContent='DIGITAL PORTFOLIO / 2026';
 const track=document.createElement('div');track.className='intro-track';
 intro.append(mark,caption,track);
 document.body.prepend(intro);
 window.addEventListener('pageshow',event=>{if(event.persisted)intro.remove()},{once:true});
 window.setTimeout(()=>intro.classList.add('is-leaving'),760);
 window.setTimeout(()=>intro.remove(),1550);
}

})();
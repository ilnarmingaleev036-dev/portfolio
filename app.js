(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('page-enter');
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(menu&&nav){
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target)){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}});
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
 let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
 window.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 const move=()=>{x+=(tx-x)*.12;y+=(ty-y)*.12;glow.style.left=x+'px';glow.style.top=y+'px';requestAnimationFrame(move)};move();
}
})();
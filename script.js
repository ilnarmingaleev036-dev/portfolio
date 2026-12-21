(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root=document.documentElement;
const saved=localStorage.getItem("prokaznik-theme");
if(saved==="light"||saved==="dark")root.dataset.theme=saved;
const themeButton=$(".theme-toggle");
function syncTheme(){const light=root.dataset.theme==="light";if(themeButton){$(".theme-icon",themeButton).textContent=light?"☾":"☼";$(".theme-label",themeButton).textContent=light?"Тёмная тема":"Светлая тема";themeButton.setAttribute("aria-label",light?"Включить тёмную тему":"Включить светлую тему")}}
syncTheme();
themeButton?.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="light"?"dark":"light";localStorage.setItem("prokaznik-theme",root.dataset.theme);syncTheme()});
const menu=$(".menu-toggle"),nav=$(".site-nav");
function closeMenu(){nav?.classList.remove("is-open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Открыть меню")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Закрыть меню":"Открыть меню")});
$$(".site-nav a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu()}});
document.addEventListener("click",e=>{if(nav&&!nav.contains(e.target)&&!menu?.contains(e.target))closeMenu()});
const page=document.body.dataset.page;
const active=page==="project"?"projects":page;
$$("[data-nav]").forEach(a=>{if(a.dataset.nav===active){a.classList.add("is-active");a.setAttribute("aria-current","page")}});
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
function card(p){return `<article class="project-card"><a class="project-art art-${p.visual}" href="project.html?id=${encodeURIComponent(p.id)}" aria-label="Подробнее о проекте ${p.name}"><span class="art-label">${p.tag}</span><span class="art-title">${p.visual==="mark"?"MARK II":p.visual==="sonora"?"SONORA":p.visual==="rust"?"RUST<br>RADAR":"BEAMG<br>HUB"}</span><span class="art-index">PROJECT / 0${p.id}</span><span class="art-orbit"></span></a><div class="project-info"><div><p class="project-type">${p.type}</p><h3><a href="project.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3><p>${p.description}</p><div class="tag-list">${p.tech.slice(0,3).map(t=>`<span>${t}</span>`).join("")}</div></div><a class="card-arrow" href="project.html?id=${encodeURIComponent(p.id)}" aria-label="Подробнее о проекте ${p.name}">↗</a></div></article>`}
const projects=window.PORTFOLIO_PROJECTS||[];
const featured=$("#featured-projects");if(featured)featured.innerHTML=projects.slice(0,2).map(card).join("");
const all=$("#all-projects");if(all)all.innerHTML=projects.map(card).join("");
if(page==="project"){
const host=$("#project-detail"),id=new URLSearchParams(location.search).get("id"),p=projects.find(x=>x.id===id);
if(!p){host.innerHTML='<p class="eyebrow">404 / ПРОЕКТ НЕ НАЙДЕН</p><h1 class="page-title">ТАКОГО<br><span>ПРОЕКТА НЕТ.</span></h1><p class="page-lead">Похоже, ссылка ведёт не туда. Вернись к списку проектов, там всё на своих местах.</p><a class="button button-primary" href="projects.html">Ко всем проектам <span>↗</span></a>';document.title="Проект не найден — prokaznik"}
else{document.title=p.name+" — prokaznik";host.innerHTML=`<p class="eyebrow">ПРОЕКТ / 0${p.id} · ${p.type.toUpperCase()}</p><h1 class="page-title">${p.name.replace(" ","<br>")}<span>.</span></h1><p class="page-lead">${p.description}</p><div class="detail-cover art-${p.visual}"><span class="art-label">${p.tag}</span><span class="art-title">${p.visual==="mark"?"MARK II":p.visual==="sonora"?"SONORA":p.visual==="rust"?"RUST<br>RADAR":"BEAMG<br>HUB"}</span><span class="art-index">PROJECT / 0${p.id}</span><span class="art-orbit"></span></div><div class="project-detail-grid"><section><p class="eyebrow">01 / ЗАДАЧА</p><h2>ЗАЧЕМ ЭТОТ ПРОЕКТ</h2><p>${p.task}</p></section><section><p class="eyebrow">02 / МОЙ ВКЛАД</p><h2>ЧТО Я СДЕЛАЛ</h2><p>${p.contribution}</p></section><section><p class="eyebrow">03 / СЛОЖНОСТИ</p><h2>ЧТО ПОТРЕБОВАЛО ВНИМАНИЯ</h2><p>${p.challenges}</p></section><section><p class="eyebrow">04 / РЕЗУЛЬТАТ</p><h2>ЧТО ПОЛУЧИЛОСЬ</h2><p>${p.result}</p></section></div><div class="detail-tech"><p class="eyebrow">ТЕХНОЛОГИИ</p><div class="tag-list">${p.tech.map(t=>`<span>${t}</span>`).join("")}</div></div><div class="detail-actions">${p.demo?`<a class="button button-primary" href="${p.demo}" target="_blank" rel="noopener noreferrer">Открыть демо <span>↗</span></a>`:""}<a class="button button-ghost" href="${p.code}" target="_blank" rel="noopener noreferrer">Посмотреть код <span>↗</span></a><a class="text-link" href="projects.html">Все проекты ←</a></div>`}
}
let clicks=0,timer;const brand=$(".brand");brand?.addEventListener("click",e=>{if(page==="home"){e.preventDefault();clicks++;clearTimeout(timer);timer=setTimeout(()=>clicks=0,1800);if(clicks===5){clicks=0;let toast=$("#secret-toast");if(!toast){toast=document.createElement("div");toast.id="secret-toast";toast.className="secret-toast";toast.setAttribute("role","status");document.body.append(toast)}toast.textContent="Секрет найден. Продолжай делать странные и интересные вещи.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200)}}});
const reveal=$$(".hero,.section,.statement,.contact-strip,.subpage>* , .project-card");if(!reduce&&"IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");io.unobserve(entry.target)}}),{threshold:.08});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add("in-view"));
})();
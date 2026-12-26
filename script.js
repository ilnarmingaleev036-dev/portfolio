(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ================= ТЕМА ================= */
  const saved = localStorage.getItem("prokaznik-theme");
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  const themeButton = $(".theme-toggle");

  function syncTheme() {
    const light = root.dataset.theme === "light";
    if (!themeButton) return;
    $(".theme-icon", themeButton).textContent = light ? "☾" : "☼";
    $(".theme-label", themeButton).textContent = light ? "Тёмная тема" : "Светлая тема";
    themeButton.setAttribute("aria-label", light ? "Включить тёмную тему" : "Включить светлую тему");
  }
  syncTheme();

  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("prokaznik-theme", theme);
    syncTheme();
  }
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (document.startViewTransition && !reduce) {
      document.startViewTransition(() => applyTheme(next));
    } else {
      applyTheme(next);
    }
  });

  /* ================= МЕНЮ ================= */
  const menu = $(".menu-toggle");
  const nav = $(".site-nav");
  function closeMenu() {
    nav?.classList.remove("is-open");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Открыть меню");
  }
  menu?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  });
  $$(".site-nav a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  document.addEventListener("click", e => {
    if (nav && !nav.contains(e.target) && !menu?.contains(e.target)) closeMenu();
  });

  const page = document.body.dataset.page;
  const active = page === "project" ? "projects" : page;
  $$("[data-nav]").forEach(a => {
    if (a.dataset.nav === active) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    }
  });
  $$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ================= ПРОЕКТЫ ================= */
  const projects = window.PORTFOLIO_PROJECTS || [];

  const artTitle = p => p.visual === "mark" ? "MARK II"
    : p.visual === "sonora" ? "SONORA"
    : p.visual === "rust" ? "RUST<br>RADAR"
    : "BEAMG<br>HUB";

  function card(p) {
    const href = "project.html?id=" + encodeURIComponent(p.id);
    return (
      `<article class="project-card">` +
        `<a class="project-art art-${p.visual}" href="${href}" aria-label="Подробнее о проекте ${p.name}">` +
          `<span class="art-label">${p.tag}</span>` +
          `<span class="art-title">${artTitle(p)}</span>` +
          `<span class="art-index">PROJECT / 0${p.id}</span>` +
          `<span class="art-orbit"></span>` +
        `</a>` +
        `<div class="project-info">` +
          `<div>` +
            `<p class="project-type">${p.type}</p>` +
            `<h3><a href="${href}">${p.name}</a></h3>` +
            `<p>${p.description}</p>` +
            `<div class="tag-list">${p.tech.slice(0, 3).map(t => `<span>${t}</span>`).join("")}</div>` +
          `</div>` +
          `<a class="card-arrow" href="${href}" aria-label="Подробнее о проекте ${p.name}">↗</a>` +
        `</div>` +
      `</article>`
    );
  }

  const featured = $("#featured-projects");
  if (featured) featured.innerHTML = projects.slice(0, 2).map(card).join("");
  const all = $("#all-projects");
  if (all) all.innerHTML = projects.map(card).join("");

  if (page === "project") {
    const host = $("#project-detail");
    const id = new URLSearchParams(location.search).get("id");
    const p = projects.find(x => x.id === id);
    if (!p) {
      host.innerHTML =
        '<p class="eyebrow">404 / ПРОЕКТ НЕ НАЙДЕН</p>' +
        '<h1 class="page-title">ТАКОГО<br><span>ПРОЕКТА НЕТ.</span></h1>' +
        '<p class="page-lead">Похоже, ссылка ведёт не туда. Вернись к списку проектов, там всё на своих местах.</p>' +
        '<a class="button button-primary" href="projects.html">Ко всем проектам <span>↗</span></a>';
      document.title = "Проект не найден — prokaznik";
    } else {
      document.title = p.name + " — prokaznik";
      host.innerHTML =
        `<p class="eyebrow">ПРОЕКТ / 0${p.id} · ${p.type.toUpperCase()}</p>` +
        `<h1 class="page-title">${p.name.replace(" ", "<br>")}<span>.</span></h1>` +
        `<p class="page-lead">${p.description}</p>` +
        `<div class="detail-cover art-${p.visual}">` +
          `<span class="art-label">${p.tag}</span>` +
          `<span class="art-title">${artTitle(p)}</span>` +
          `<span class="art-index">PROJECT / 0${p.id}</span>` +
          `<span class="art-orbit"></span>` +
        `</div>` +
        `<div class="project-detail-grid">` +
          `<section><p class="eyebrow">01 / ЗАДАЧА</p><h2>ЗАЧЕМ ЭТОТ ПРОЕКТ</h2><p>${p.task}</p></section>` +
          `<section><p class="eyebrow">02 / МОЙ ВКЛАД</p><h2>ЧТО Я СДЕЛАЛ</h2><p>${p.contribution}</p></section>` +
          `<section><p class="eyebrow">03 / СЛОЖНОСТИ</p><h2>ЧТО ПОТРЕБОВАЛО ВНИМАНИЯ</h2><p>${p.challenges}</p></section>` +
          `<section><p class="eyebrow">04 / РЕЗУЛЬТАТ</p><h2>ЧТО ПОЛУЧИЛОСЬ</h2><p>${p.result}</p></section>` +
        `</div>` +
        `<div class="detail-tech"><p class="eyebrow">ТЕХНОЛОГИИ</p><div class="tag-list">${p.tech.map(t => `<span>${t}</span>`).join("")}</div></div>` +
        `<div class="detail-actions">` +
          `${p.demo ? `<a class="button button-primary" href="${p.demo}" target="_blank" rel="noopener noreferrer">Открыть демо <span>↗</span></a>` : ""}` +
          `<a class="button button-ghost" href="${p.code}" target="_blank" rel="noopener noreferrer">Посмотреть код <span>↗</span></a>` +
          `<a class="text-link" href="projects.html">Все проекты ←</a>` +
        `</div>`;
    }
  }

  /* ================= СЕКРЕТ В ЛОГОТИПЕ ================= */
  let clicks = 0, timer;
  const brand = $(".brand");
  brand?.addEventListener("click", e => {
    if (page !== "home") return;
    e.preventDefault();
    clicks++;
    clearTimeout(timer);
    timer = setTimeout(() => { clicks = 0; }, 1800);
    if (clicks === 5) {
      clicks = 0;
      let toast = $("#secret-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "secret-toast";
        toast.className = "secret-toast";
        toast.setAttribute("role", "status");
        document.body.append(toast);
      }
      toast.textContent = "Секрет найден. Продолжай делать странные и интересные вещи.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3200);
    }
  });

  /* ================= ОБЩИЙ ЦИКЛ СКРОЛЛА ================= */
  if (!reduce) requestAnimationFrame(() => document.body.classList.add("is-ready"));

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  const header = $(".site-header");
  const scrollTasks = [];
  let ticking = false;

  function onScrollFrame() {
    ticking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) + ")";
    header?.classList.toggle("is-stuck", y > 24);
    for (let i = 0; i < scrollTasks.length; i++) scrollTasks[i](y);
  }
  function requestScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScrollFrame);
  }
  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);

  /* ================= ПОЯВЛЕНИЕ БЛОКОВ ================= */
  if (!reduce && "IntersectionObserver" in window) {
    const groups = [
      [".section-top", 0],
      [".project-grid .project-card", 90],
      [".statement h2", 0],
      [".statement-bottom", 140],
      [".skills-section > .eyebrow", 0],
      [".skills-section > h2", 70],
      [".skill-chips", 120],
      [".skills-list article", 90],
      [".about-note", 0],
      [".about-copy > *", 80],
      [".about-end", 0],
      [".contact-strip > div", 0],
      [".contact-strip .round-link", 140],
      [".subpage > .eyebrow", 0],
      [".page-title", 40],
      [".page-lead", 120],
      [".detail-cover", 80],
      [".project-detail-grid section", 100],
      [".detail-tech", 0],
      [".detail-actions", 90],
      [".github-card", 160],
      [".contact-footnote", 260]
    ];

    const items = new Map();
    groups.forEach(([sel, step]) => {
      $$(sel).forEach((el, i) => {
        if (items.has(el)) return;
        if (el.closest(".hero")) return;
        items.set(el, i * step);
      });
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = items.get(el) || 0;
        el.style.setProperty("--d", delay + "ms");
        el.classList.add("in-view");
        io.unobserve(el);
        // после анимации снимаем служебные классы, чтобы не мешали hover-эффектам
        setTimeout(() => {
          el.classList.remove("rv", "in-view");
          el.style.removeProperty("--d");
        }, 1050 + delay);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

    items.forEach((_, el) => { el.classList.add("rv"); io.observe(el); });
  }

  /* ================= ПОДСВЕТКА СЛОВ В «ПОДХОДЕ» ================= */
  function wrapWords(node) {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        if (!child.textContent.trim()) return;
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
            return;
          }
          const span = document.createElement("span");
          span.className = "w";
          span.textContent = part;
          frag.appendChild(span);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
        wrapWords(child);
      }
    });
  }

  const statementTitle = $(".statement h2");
  if (statementTitle && !reduce && "IntersectionObserver" in window) {
    wrapWords(statementTitle);
    const words = $$(".w", statementTitle);
    let lastCount = -1;
    scrollTasks.push(() => {
      const r = statementTitle.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .45)));
      const count = Math.ceil(p * words.length);
      if (count === lastCount) return;
      lastCount = count;
      words.forEach((w, i) => w.classList.toggle("on", i < count));
    });
  }

  /* ================= БЕГУЩАЯ СТРОКА ОТ СКОРОСТИ СКРОЛЛА ================= */
  const ticker = $(".ticker-track");
  if (ticker && !reduce) {
    let pos = 0, vel = 0, lastY = window.scrollY || 0, hover = false;
    const strip = ticker.parentElement;
    strip?.addEventListener("mouseenter", () => { hover = true; });
    strip?.addEventListener("mouseleave", () => { hover = false; });
    (function tickerLoop() {
      const y = window.scrollY || 0;
      const dy = y - lastY;
      lastY = y;
      vel += (dy - vel) * .1;
      let speed = .55 + Math.max(-6, Math.min(12, vel * .3));
      speed = Math.max(.12, speed);
      if (hover) speed *= .35;
      pos -= speed;
      const half = ticker.scrollWidth / 2;
      if (half > 0) {
        const offset = ((pos % half) + half) % half - half;
        ticker.style.transform = "translate3d(" + offset.toFixed(2) + "px,0,0)";
      }
      requestAnimationFrame(tickerLoop);
    })();
  }

  /* ================= ПАРАЛЛАКС В ОБЛОЖКАХ ПРОЕКТОВ ================= */
  if (finePointer && !reduce) {
    $$(".project-art, .detail-cover").forEach(art => {
      art.addEventListener("mousemove", e => {
        const r = art.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        art.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        art.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        art.style.setProperty("--px", ((x - .5) * 2).toFixed(3));
        art.style.setProperty("--py", ((y - .5) * 2).toFixed(3));
      });
      art.addEventListener("mouseleave", () => {
        art.style.setProperty("--mx", "50%");
        art.style.setProperty("--my", "50%");
        art.style.setProperty("--px", "0");
        art.style.setProperty("--py", "0");
      });
    });
  }

  /* ================= СТАРТ ================= */
  requestScroll();
})();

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

  /* ================= БЕГУЩАЯ СТРОКА: БЕСШОВНЫЙ ЦИКЛ + СКОРОСТЬ ОТ СКРОЛЛА ================= */
  const ticker = $(".ticker-track");
  if (ticker) {
    // собираем две одинаковые широкие группы — лента крутится бесконечно без рывков
    const phrase = ticker.innerHTML.trim();
    ticker.innerHTML = "";
    const group = document.createElement("span");
    group.className = "tk-group";
    group.innerHTML = (phrase + "&nbsp;").repeat(6);
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    ticker.append(group, clone);

    if (!reduce) {
      let groupWidth = 0;
      const measure = () => { groupWidth = group.getBoundingClientRect().width; };
      measure();
      window.addEventListener("resize", measure);
      if (document.fonts?.ready) document.fonts.ready.then(measure);
      setTimeout(measure, 900);

      let pos = 0, vel = 0, lastY = window.scrollY || 0, hover = false;
      const strip = ticker.parentElement;
      strip?.addEventListener("mouseenter", () => { hover = true; });
      strip?.addEventListener("mouseleave", () => { hover = false; });
      (function tickerLoop() {
        const y = window.scrollY || 0;
        const dy = y - lastY;
        lastY = y;
        vel += (dy - vel) * .1;
        let speed = .7 + Math.max(-6, Math.min(12, vel * .32));
        speed = Math.max(.15, speed);
        if (hover) speed *= .35;
        pos += speed;
        if (groupWidth > 0) {
          const offset = pos % groupWidth;
          ticker.style.transform = "translate3d(" + (-offset).toFixed(2) + "px,0,0)";
        }
        requestAnimationFrame(tickerLoop);
      })();
    }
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

  /* ================= ФОН: ЧАСТИЦЫ, СЕТКА, ПРОЖЕКТОР ================= */
  if (!reduce) {
    const canvas = document.createElement("canvas");
    canvas.id = "bgCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, DPR = 1;
    const dots = [];
    const sparks = [];
    const pointer = { x: -9999, y: -9999, sx: window.innerWidth / 2, sy: window.innerHeight / 2, active: false };

    const spawnDots = () => {
      dots.length = 0;
      const n = Math.min(64, Math.max(22, Math.floor(W * H / 26000)));
      for (let i = 0; i < n; i++) {
        dots.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
          r: Math.random() * 1.5 + .6, a: Math.random() * .35 + .2
        });
      }
    };
    const resizeCanvas = () => {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      spawnDots();
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", e => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    }, { passive: true });
    window.addEventListener("mouseout", () => { pointer.active = false; pointer.x = -9999; pointer.y = -9999; });
    window.addEventListener("pointerdown", e => {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, sp = Math.random() * 3.6 + 1;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * 2 + .8, life: 1 });
      }
    });

    (function bgLoop() {
      const light = root.dataset.theme === "light";
      const base = light ? 15 : 240;
      ctx.clearRect(0, 0, W, H);

      // мягкий прожектор за курсором
      pointer.sx += (pointer.x - pointer.sx) * .08;
      pointer.sy += (pointer.y - pointer.sy) * .08;
      if (pointer.active) {
        const g = ctx.createRadialGradient(pointer.sx, pointer.sy, 0, pointer.sx, pointer.sy, 420);
        g.addColorStop(0, light ? "rgba(0,0,0,.055)" : "rgba(255,255,255,.07)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }

      // дрейфующие частицы + отталкивание от курсора
      for (let i = 0; i < dots.length; i++) {
        const p = dots[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
        const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy;
        if (d2 < 150 * 150 && d2 > .01) {
          const d = Math.sqrt(d2), f = (150 - d) / 150 * 1.1;
          p.x += dx / d * f; p.y += dy / d * f;
        }
      }

      // тонкие линии между близкими частицами
      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 135 * 135) {
            const al = (1 - Math.sqrt(d2) / 135) * (light ? .1 : .12);
            ctx.strokeStyle = "rgba(" + base + "," + base + "," + base + "," + al.toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgb(" + base + "," + base + "," + base + ")";
      for (let i = 0; i < dots.length; i++) {
        const p = dots[i];
        ctx.globalAlpha = p.a * (light ? .8 : 1);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }

      // искры от клика
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vx *= .96; s.vy *= .96; s.vy += .04; s.life -= .02;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = s.life * .8;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * s.life + .4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(bgLoop);
    })();
  }

  /* ================= ВОЛНА БУКВ В ЗАГОЛОВКАХ ================= */
  if (finePointer && !reduce) {
    const splitChars = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          if (!child.textContent) return;
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            [...part].forEach(ch => {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = ch;
              frag.appendChild(s);
            });
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
          splitChars(child);
        }
      });
    };

    $$(".hero h1, .page-title, .section h2, .skills-section h2")
      .filter(el => !el.closest(".statement") && !$(".w", el))
      .forEach(el => {
        splitChars(el);
        const chars = $$(".ch", el);
        let rects = null;
        el.addEventListener("mouseenter", () => {
          rects = chars.map(c => {
            const r = c.getBoundingClientRect();
            return { el: c, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
          });
        });
        el.addEventListener("mousemove", e => {
          if (!rects) return;
          const maxD = 150;
          for (let i = 0; i < rects.length; i++) {
            const o = rects[i];
            const dx = e.clientX - o.cx, dy = e.clientY - o.cy;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < maxD) {
              const f = 1 - d / maxD;
              o.el.style.transform = "translateY(" + (-f * 16).toFixed(1) + "px) scale(" + (1 + f * .12).toFixed(2) + ") rotate(" + ((dx > 0 ? 1 : -1) * f * 4).toFixed(1) + "deg)";
            } else if (o.el.style.transform) {
              o.el.style.transform = "";
            }
          }
        });
        el.addEventListener("mouseleave", () => {
          rects = null;
          chars.forEach(c => { c.style.transform = ""; });
        });
      });
  }

  /* ================= СТАРТ ================= */
  requestScroll();
})();

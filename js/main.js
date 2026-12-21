(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  /* ---------- Hero: grass + daisies ---------- */
  function grass(g, n, yMin, yMax, hMin, hMax, colors) {
    if (!g) return;
    for (let i = 0; i < n; i++) {
      const x = rnd() * 1640 - 20, y = yMin + rnd() * (yMax - yMin), h = hMin + rnd() * (hMax - hMin), w = 3 + rnd() * 5, bend = (rnd() - .5) * h * .5;
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", `M${x - w / 2} ${y} Q${x + bend * .4} ${y - h * .6} ${x + bend} ${y - h} Q${x + bend * .3} ${y - h * .5} ${x + w / 2} ${y}Z`);
      p.setAttribute("fill", colors[(rnd() * colors.length) | 0]);
      p.setAttribute("class", "blade");
      p.style.setProperty("--d", (2.2 + rnd() * 2) + "s");
      p.style.setProperty("--dl", (-rnd() * 4) + "s");
      p.style.setProperty("--a", (4 + rnd() * 6) + "deg");
      g.appendChild(p);
    }
  }
  grass($("#grassBack"), 260, 600, 760, 18, 40, ["#7fae55", "#8cbc5e", "#6d9d48"]);
  grass($("#grassFront"), 200, 790, 920, 40, 90, ["#5b9140", "#4f8538", "#6aa24a"]);
  const dz = $("#daisies");
  if (dz) for (let i = 0; i < 70; i++) {
    const x = rnd() * 1600, y = 640 + rnd() * 260, s = .6 + (y - 640) / 260 * .9;
    if (x > 560 && x < 1240 && y < 790) continue; // keep the girl clear
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "daisy"); g.style.setProperty("--dl", (-rnd() * 4) + "s");
    let petals = "";
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; petals += `<ellipse cx="${x + Math.cos(a) * 5 * s}" cy="${y - 14 * s + Math.sin(a) * 5 * s}" rx="${3.4 * s}" ry="${1.8 * s}" transform="rotate(${k * 45} ${x + Math.cos(a) * 5 * s} ${y - 14 * s + Math.sin(a) * 5 * s})" fill="#fff"/>`; }
    g.innerHTML = `<path d="M${x} ${y} L${x} ${y - 14 * s}" stroke="#4f8538" stroke-width="${1.5 * s}"/>${petals}<circle cx="${x}" cy="${y - 14 * s}" r="${2.6 * s}" fill="#f2c94c"/>`;
    dz.appendChild(g);
  }

  /* ---------- Portrait screens: frame the girl, cat & mug instead of cropping them ---------- */
  const heroSvg = $(".hero .scene");
  const frame = () => { if (!heroSvg) return; const portrait = innerWidth / innerHeight < 1;
    heroSvg.setAttribute("viewBox", portrait ? "400 380 820 520" : "0 0 1600 900");
    heroSvg.setAttribute("preserveAspectRatio", portrait ? "xMidYMax meet" : "xMidYMax slice"); };
  addEventListener("resize", frame); frame();

  /* ---------- Pixel grid helper ---------- */
  function pixelGrid(w, h, size) {
    const cols = Math.ceil(w / size), rows = Math.ceil(h / size), cells = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) cells.push({ i, j, t: Math.random() * .7 + (j / rows) * .3 });
    return { cols, rows, cells, size };
  }

  /* ---------- Scroll-driven pixel dissolve: field -> Barcelona ---------- */
  const wrap = $(".bcn-wrap");
  let veilC, veilG, veilProgress = -1;
  if (wrap && !reduce) {
    veilC = document.createElement("canvas");
    veilC.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    wrap.appendChild(veilC);
    const field = ["#5f9442", "#6d9d48", "#7fae55", "#9cc46b", "#b5d48a", "#fff", "#f2c94c"];
    const sizeIt = () => {
      const r = wrap.getBoundingClientRect(); veilC.width = r.width; veilC.height = r.height;
      veilG = pixelGrid(r.width, r.height, Math.max(22, r.width / 48));
      veilG.cells.forEach(c => c.col = field[Math.random() < .06 ? 5 + (Math.random() * 2 | 0) : (Math.random() * 5) | 0]);
      veilProgress = -1; drawVeil();
    };
    window.addEventListener("resize", sizeIt); sizeIt();
  }
  function drawVeil() {
    if (!veilC) return;
    const r = wrap.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .85) - .1)); // 0 when section enters, 1 when mostly in view
    if (Math.abs(p - veilProgress) < .004) return; veilProgress = p;
    const x = veilC.getContext("2d"); x.clearRect(0, 0, veilC.width, veilC.height);
    const s = veilG.size;
    for (const c of veilG.cells) if (c.t > p * 1.15) { x.fillStyle = c.col; x.fillRect(c.i * s, c.j * s, s + 1, s + 1); }
  }

  /* ---------- Full-screen pixel transition (nav jumps) ---------- */
  const veil = $("#pixelVeil"), vctx = veil.getContext("2d");
  function pixelJump(target) {
    if (reduce) { target.scrollIntoView(); return; }
    veil.width = innerWidth; veil.height = innerHeight;
    const g = pixelGrid(veil.width, veil.height, Math.max(28, innerWidth / 36));
    const cols = ["#0f3d4c", "#2f8f9d", "#7fb8c9", "#bfe6e1", "#e8806b"];
    g.cells.forEach(c => { c.col = cols[(Math.random() * cols.length) | 0]; c.t = Math.random(); });
    const D = 420; let start = null, phase = 0;
    const step = ts => {
      if (!start) start = ts;
      const k = Math.min(1, (ts - start) / D);
      vctx.clearRect(0, 0, veil.width, veil.height);
      for (const c of g.cells) { const on = phase === 0 ? c.t < k : c.t >= k; if (on) { vctx.fillStyle = c.col; vctx.fillRect(c.i * g.size, c.j * g.size, g.size + 1, g.size + 1); } }
      if (k < 1) return requestAnimationFrame(step);
      if (phase === 0) { phase = 1; start = null; document.documentElement.style.scrollBehavior = "auto"; target.scrollIntoView(); document.documentElement.style.scrollBehavior = ""; requestAnimationFrame(step); }
      else vctx.clearRect(0, 0, veil.width, veil.height);
    };
    requestAnimationFrame(step);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = $(a.getAttribute("href")); if (!t) return;
    e.preventDefault(); closeMenu();
    // small hops within view use smooth scroll; jumps between chapters get the pixel transition
    a.closest(".hero-title") ? t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }) : pixelJump(t);
    history.replaceState(null, "", a.getAttribute("href"));
  }));

  /* ---------- Burger menu with pixel cascade ---------- */
  const menu = $("#menu"), burger = $("#burger"), mc = $("#menuPixels");
  let menuAnim;
  function paintMenu(open) {
    cancelAnimationFrame(menuAnim);
    const x = mc.getContext("2d"); mc.width = innerWidth; mc.height = innerHeight;
    const g = pixelGrid(mc.width, mc.height, Math.max(30, innerWidth / 30));
    const cols = ["#0f3d4c", "#103f4f", "#0d3644", "#134a5a"];
    g.cells.forEach(c => { c.col = cols[(Math.random() * 4) | 0]; c.t = (c.i / g.cols) * .6 + Math.random() * .4; });
    const D = reduce ? 1 : 450, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / D); x.clearRect(0, 0, mc.width, mc.height);
      for (const c of g.cells) if (open ? c.t < k : c.t > k) { x.fillStyle = c.col; x.fillRect(c.i * g.size, c.j * g.size, g.size + 1, g.size + 1); }
      if (k < 1) menuAnim = requestAnimationFrame(step);
      else if (open) menu.classList.add("show-links"); else menu.classList.remove("open");
    };
    menuAnim = requestAnimationFrame(step);
  }
  function openMenu() { menu.classList.add("open"); menu.setAttribute("aria-hidden", "false"); burger.setAttribute("aria-expanded", "true"); burger.setAttribute("aria-label", "Close menu"); paintMenu(true); }
  function closeMenu() { if (!menu.classList.contains("open")) return; menu.classList.remove("show-links"); menu.setAttribute("aria-hidden", "true"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); paintMenu(false); }
  burger.addEventListener("click", () => menu.classList.contains("open") ? closeMenu() : openMenu());
  addEventListener("keydown", e => e.key === "Escape" && closeMenu());

  /* ---------- Droplet ripple on click ---------- */
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".drop-btn"); if (!b || reduce) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) / 2, d = document.createElement("span");
    d.className = "ripple"; d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.appendChild(d); setTimeout(() => d.remove(), 700);
  });

  /* ---------- Scroll: topbar, dots, parallax ---------- */
  const topbar = $("#topbar"), dots = $$(".dots a"), secs = $$("[data-section]");
  let lastY = scrollY, ticking = false;
  function onScroll() {
    const y = scrollY;
    topbar.classList.toggle("hide", y > lastY && y > 200 && !menu.classList.contains("open"));
    lastY = y;
    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) cur = i; });
    dots.forEach((d, i) => d.classList.toggle("on", i === cur));
    if (!reduce) {
      const h = $(".hero-title"); if (h && y < innerHeight) { h.style.transform = `translateY(${y * .35}px)`; h.style.opacity = 1 - y / (innerHeight * .8); }
      const sag = $(".sagrada"); if (sag && wrap) { const r = wrap.getBoundingClientRect(); sag.style.transform = `translateY(${Math.max(0, r.top) * .12}px)`; }
    }
    drawVeil(); ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  const watchReveal = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));

  /* ---------- Gallery ---------- */
  const grid = $("#grid");
  if (grid) {
    grid.innerHTML = PROJECTS.map((p, i) => `
      <a class="pcard reveal ${p.category === "thesis" ? "featured" : ""}" data-cat="${p.category}" href="project.html?id=${p.id}">
        <img class="thumb" alt="" src="${p.cover || pixelThumb(p, p.category === "thesis" ? 64 : 32, p.category === "thesis" ? 24 : 20)}">
        <span class="drop-btn open">Open →</span>
        <div class="meta"><span class="tag">${CATEGORY_LABELS[p.category]} · ${p.year}</span><h3>${p.title}</h3><p>${p.subtitle}</p></div>
      </a>`).join("");
    $$(".filters button").forEach(b => b.addEventListener("click", () => {
      $$(".filters button").forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
      const f = b.dataset.filter;
      $$(".pcard", grid).forEach(c => { const show = f === "all" || c.dataset.cat === f; c.classList.toggle("out", !show); if (show) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop", "in"); } });
    }));
  }
  watchReveal();

  /* ---------- Contact form (front-end only) ---------- */
  const form = $("#contactForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach(f => { const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle("invalid", bad); if (bad) ok = false; });
    const st = $(".form-status", form);
    if (!ok) { st.textContent = "Please fill in your name, a valid email and a message."; return; }
    st.textContent = "Thank you! Your message is ready — (demo: connect a form service to actually send it).";
    form.reset();
  });
})();

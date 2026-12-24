/* Opening a project. The image in the gallery grows into a page that floats over the main page; "Back" shrinks it into the gallery again.
   At the end of a project an arrow waits: a click, or two more scrolls, brings the next project up from below. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), { list } = SITE, N = list.length, box = $("#project"), hall = $(".hall", box), back = $(".back", box), main = $("main"), root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, EASE = "cubic-bezier(.7,0,.15,1)", pages = {}, idx = () => list.findIndex(p => "#" + p.id === location.hash);
  let at = -1, busy = false, title = document.title;
  const url = (h, push) => { try { history[push ? "pushState" : "replaceState"](null, "", h); } catch {} };

  /* a project in FEATURE has a page of its own; the others show title, large image, short text with the facts, then the sheets */
  const plain = p => `<header><h1>${p.title}</h1><p class="sub">${p.subtitle}</p></header>
      <img class="lead1" src="images/${p.id}-cover.jpg?v=20261225h" alt="${p.title}" width="1080" height="900">
      <div class="intro rise"><p>${p.summary}</p><dl>${Object.entries(p.facts).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
      ${p.text.map(([h, t]) => `<div class="note rise"><h2>${h}</h2><p>${t}</p></div>`).join("")}
      ${Array.from({ length: p.images }, (_, i) => `<img class="sheet rise" src="images/${p.id}-${i + 1}.jpg" alt="${p.title}, sheet ${i + 1}" loading="lazy" width="1800" height="1273">`).join("")}`;
  const HINT = ["Scroll twice to open it", "Once more"];
  const page = i => { // made once, kept for the next visit
    const p = list[i], n = list[(i + 1) % N]; if (pages[i]) { hall.append(pages[i]); pages[i].scrollTop = 0; return pages[i]; }
    const a = pages[i] = document.createElement("article"); a.className = "work1" + (FEATURE[p.id] ? " feature" : ""); a.id = "s-" + p.id; a.tabIndex = -1; a.setAttribute("aria-label", p.title);
    a.innerHTML = (FEATURE[p.id] ? FEATURE[p.id].html(p) : plain(p)) + `<footer class="onward"><button aria-label="Next project: ${n.title}"><small>Next project</small><b>${n.title}</b><i><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><circle class="ring" cx="32" cy="32" r="30" pathLength="1"/><path d="M32 20v24M22 34l10 10 10-10"/></svg></i><span>${HINT[0]}</span></button></footer>`;
    hall.append(a); FEATURE[p.id]?.run(a, still); $(".onward button", a).onclick = () => next();
    if (!still) { a.classList.add("moves"); const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); e.target.classList.add("in"); } }), { root: a, threshold: .06 }); a.querySelectorAll(".rise").forEach(e => eye.observe(e)); }
    twice(a); return a;
  };

  /* two scrolls at the end. One turn of the wheel or one push on a trackpad is one scroll, and so is a swipe, or a press of the arrow or space key */
  let count = 0, calm = 0; const end = a => a.scrollTop + a.clientHeight >= a.scrollHeight - 3;
  const reset = a => { clearTimeout(calm); count = 0; const f = $(".onward", a); f.style.setProperty("--n", 0); $("span", f).textContent = HINT[0]; };
  const one = a => { if (busy || a !== pages[at]) return; count++; const f = $(".onward", a); f.style.setProperty("--n", count / 2); if (count >= 2) { clearTimeout(calm); return void setTimeout(next, 260); } $("span", f).textContent = HINT[1]; clearTimeout(calm); calm = setTimeout(() => reset(a), 5000); };
  const twice = a => { let last = 0, took = 0, was = false;
    a.addEventListener("wheel", e => { const t = performance.now(), gap = t - last; last = t; if (e.ctrlKey) return; if (e.deltaY < 0) { was = false; if (count) reset(a); return; }
      if (!end(a)) { was = false; return; } if (!was) { was = true; took = t; if (gap < 140) return; } // the scroll that arrives here does not count
      if (gap > 140 || (t - took > 650 && Math.abs(e.deltaY) >= 90)) { took = t; one(a); } }, { passive: true });
    let y = null; a.addEventListener("touchstart", e => { y = end(a) ? e.touches[0].clientY : null; }, { passive: true });
    a.addEventListener("touchend", e => { if (y !== null && y - e.changedTouches[0].clientY > 40) one(a); y = null; }, { passive: true });
    a.addEventListener("keydown", e => { if (!e.repeat && ["ArrowDown", "PageDown", " "].includes(e.key) && !e.target.closest("button") && end(a)) { e.preventDefault(); one(a); } }); };

  /* the growing image: from the gallery image to the place of the first image on the project page, while the white page opens around it */
  const face = a => $(".opening img,.lead1", a), inset = r => { const h = hall.getBoundingClientRect(); return `inset(${r.top - h.top}px ${h.right - r.right}px ${h.bottom - r.bottom}px ${r.left - h.left}px round 8px)`; }, frame = (r, k) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: k });
  const flight = async (img, from, to, open, fade) => {
    const g = new Image(); g.src = img.src; g.className = "ghost"; g.alt = ""; g.style.objectPosition = getComputedStyle(img).objectPosition; await g.decode().catch(() => {}); box.append(g);
    const card = open ? from : to, big = open ? to : from, o = { duration: 1050, easing: EASE, fill: "both" };
    if (!open) await g.animate([{ ...frame(big, big.r), opacity: 0 }, { ...frame(big, big.r), opacity: 1 }], { duration: 260, fill: "both" }).finished;
    else g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: "both" });
    const c = hall.animate([{ clipPath: inset(card) }, { clipPath: "inset(-90px -90px -90px -90px round 90px)" }], { ...o, direction: open ? "normal" : "reverse", easing: open ? EASE : "cubic-bezier(.85,0,.3,1)" });
    const w = open ? null : hall.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: "both" }); // only the image travels back
    await g.animate([frame(from, open ? "8px" : big.r), frame(to, open ? big.r : "8px")], o).finished;
    if (open) { c.cancel(); await g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "both" }).finished; } g.remove(); return { cancel() { c.cancel(); w?.cancel(); } };
  };
  const rect = e => { const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height, r: e.matches(".lead1") ? "10px" : "18px" }; };
  const seenCard = r => r.bottom > 0 && r.top < innerHeight && r.width > 0;
  const on = v => { box.hidden = !v; root.classList.toggle("reading", v); main.inert = v; window.WALKING = v; };
  const name = () => { document.title = `${list[at].title}, Samiha's Portfolio`; };

  async function open(i, card, push = true) {
    if (busy || at >= 0) return; busy = true; if (!card) $("#work").scrollIntoView({ behavior: "instant" }); const r = card && !still && rect(card); at = i; hall.replaceChildren(); on(true); const a = page(i); reset(a); void box.offsetWidth; box.classList.add("afloat"); if (push) url("#" + list[i].id, true); name();
    if (r && seenCard(r)) { box.classList.add("moving"); hall.style.clipPath = inset(r); const f = face(a); await f.decode().catch(() => {}); hall.style.clipPath = ""; await flight(f, r, rect(f), true); box.classList.remove("moving"); }
    a.focus({ preventScroll: true }); busy = false; if (idx() !== at) sync();
  }
  async function close(fly = true, h = "#work") {
    if (busy || at < 0) return; busy = true; const a = pages[at], card = SITE.front(at); reset(a); if (h) url(h); document.title = title; box.classList.remove("afloat");
    if (fly) { const w = $("#work"), q = $("#ring").getBoundingClientRect(); if (q.top < 60 || q.bottom > innerHeight) w.scrollIntoView({ behavior: "instant" }); }
    if (fly && !still) { box.classList.add("moving"); a.scrollTo({ top: 0, behavior: "instant" }); const f = face(a), c = await flight(f, rect(f), rect(card), false); on(false); c.cancel(); box.classList.remove("moving"); } else on(false);
    at = -1; hall.replaceChildren(); if (fly) card.focus({ preventScroll: true }); busy = false;
  }
  async function next(i = (at + 1) % N) {
    if (busy || at < 0) return; busy = true; const old = pages[at]; at = i; SITE.front(i); const a = page(i); url("#" + list[i].id); name();
    if (!still) { const o = { duration: 1000, easing: EASE, fill: "both" }, x = old.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-22%)", opacity: .5 }], o); a.style.zIndex = 1; const y = a.animate([{ transform: "translateY(100%)" }, { transform: "none" }], o); await y.finished; old.remove(); x.cancel(); y.cancel(); a.style.zIndex = ""; } else old.remove();
    reset(old); reset(a); a.focus({ preventScroll: true }); busy = false;
  }

  /* links, the browser's own back button, Escape, and addresses that point straight at a project */
  const sync = () => { const i = idx(); if (busy) return; if (i < 0) { if (at >= 0) close(!location.hash || location.hash === "#work", ""); } else if (at < 0) open(i, null, false); else if (i !== at) next(i); };
  document.addEventListener("click", e => { const l = e.target.closest?.("a[href^='#']"); if (!l || e.ctrlKey || e.metaKey || e.shiftKey) return; const i = list.findIndex(p => "#" + p.id === l.hash);
    if (i >= 0) { e.preventDefault(); if (l.closest("#ring")) return void open(i, l); const c = SITE.front(i); open(i, c); } else if (at >= 0) { if (busy) return e.preventDefault(); close(false, ""); } });
  box.addEventListener("click", e => { if (e.target === box) close(); }); addEventListener("wheel", e => { if (at < 0 || e.ctrlKey || e.target.closest?.(".work1")) return; e.preventDefault(); if (!e.target.closest?.(".bar")) pages[at].scrollBy({ top: e.deltaY }); }, { passive: false });
  addEventListener("keydown", e => { const d = { ArrowDown: 80, ArrowUp: -80, PageDown: 500, PageUp: -500 }[e.key]; if (at < 0 || !d || e.defaultPrevented || e.target.closest?.(".work1")) return; e.preventDefault(); pages[at].scrollBy({ top: d }); }); // the main page around it: it stays where it is; a click goes back, a scroll moves the project
  addEventListener("resize", () => { if (at >= 0) $("#work").scrollIntoView({ behavior: "instant" }); }); // the gallery stays behind the project
  back.onclick = () => close(); addEventListener("popstate", sync); addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  if (idx() >= 0) open(idx(), null, false);
  else { const land = () => /^#[a-z]+$/.test(location.hash) && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }); land(); addEventListener("load", land, { once: true }); } // a link to a section arrives there at once
})();

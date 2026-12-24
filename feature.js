/* What the large project pages share. youthsphere.js and skyscraper.js each write one page with these pieces; feature.css styles them.
   Every page is a full-page opening followed by parts; FEATURE.run brings a page to life while scrolling.
   A list on the left shows the part in view and how much is left. */
window.FEATURE = {}; window.KIT = (() => {
  const kit = dir => { const pic = (f, alt, w, h, how = "") => `<div class="show ${how}"><img src="${dir}${f}" alt="${alt}" width="${w}" height="${h}" loading="lazy"></div>`;
    return { pic, fig: (f, name, w, h, how, more = "") => `<figure>${pic(f, name, w, h, how)}<figcaption><b>${name}</b>${more}</figcaption></figure>` }; };
  const words = t => t.split(" ").map(w => `<span>${w}</span>`).join(" ");
  /* the opening image, the list of parts and the introduction */
  const start = (p, img, alt, w, h, parts, side = "") => `
    <header class="opening"><div class="pin"><img src="${img}" alt="${alt}" width="${w}" height="${h}" fetchpriority="high"><div class="name"><h1>${p.title}</h1><p class="sub">${p.subtitle}</p></div></div></header>
    <nav class="parts" aria-label="Parts of this project"><div><i><s></s></i><ol>${parts.map(t => `<li><button>${t}</button></li>`).join("")}</ol></div></nav>
    <section class="part lead${side && " duo"}"><div><p class="light">${words(p.summary)}</p><dl>${Object.entries(p.facts).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>${side}</section>`;

  const run = (art, still) => {
    const $ = s => art.querySelector(s), $$ = s => [...art.querySelectorAll(s)], cl = v => Math.max(0, Math.min(1, v)); art.classList.toggle("still", still);
    // images arrive once, each in its own way: opening like a lens, rising, sliding in, unrolling or drawn from left to right
    if (!still) { const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); e.target.classList.add("in2"); } }), { threshold: .14 }); $$(".show").forEach(e => eye.observe(e)); }
    const open = $(".opening"), face = $(".opening img"), name = $(".name"), light = $(".light"), lit = [...light.children], mass = $(".mass"), steps = $$(".mass li"), shots = $$(".stage img");
    const parts = $$(":scope > section"), names = $$(".parts li"), line = $(".parts s"); let q = 0, step = -1, now = -1; const y0 = () => art.getBoundingClientRect().top, pinned = (e, H) => { const r = e.getBoundingClientRect(); return cl((y0() - r.top) / Math.max(1, r.height - H)); };
    const draw = () => { q = 0; const H = art.clientHeight;
      // the list of parts: the part in view, and the line that fills up
      const Y = y0(), tops = parts.map(e => e.getBoundingClientRect().top - Y), i = Math.max(0, tops.findLastIndex(t => t <= 180)), k = cl((180 - tops[i]) / parts[i].offsetHeight), last = art.scrollTop + H >= art.scrollHeight - 4;
      line.style.setProperty("--k", last ? 1 : (i + k) / parts.length); if (i !== now) { now = i; names.forEach((e, j) => { e.classList.toggle("past", j < i); j === i ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current"); }); }
      if (still) return;
      const a = pinned(open, H); face.style.transform = `scale(${1 + a * .16})`; name.style.transform = `translateY(${-a * 90}px)`; name.style.opacity = 1 - cl(a * 1.7 - .2);
      const l = light.getBoundingClientRect(), w = cl((H * .92 - l.top + Y) / (H * .45 + l.height * .4)) * (lit.length + 6); lit.forEach((s, j) => s.style.opacity = .16 + .84 * cl((w - j) / 6));
      if (!mass) return;
      const m = Math.min(3, Math.floor(pinned(mass, H) * 4)); if (m !== step) { step = m; steps.forEach((e, j) => e.classList.toggle("on", j === m)); shots.forEach((e, j) => e.classList.toggle("on", j <= m)); } };
    const ask = () => { q ||= requestAnimationFrame(draw); }; art.addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("load", ask); draw();
    names.forEach((e, j) => e.onclick = () => art.scrollTo({ top: art.scrollTop + parts[j].getBoundingClientRect().top - y0(), behavior: still ? "auto" : "smooth" }));

    // interiors: the gallery moves on by itself every four seconds while in view, and waits after a touch or a click
    const strip = $(".strip"); if (!strip) return; const rooms = [...strip.children], [prev, hold, next] = $$(".ctl button"); let at = 0, on = !still, seen = false, touched = -1e5;
    const mark = () => { const c = strip.scrollLeft + strip.clientWidth / 2; at = rooms.reduce((b, e, j) => Math.abs(e.offsetLeft + e.offsetWidth / 2 - c) < Math.abs(rooms[b].offsetLeft + rooms[b].offsetWidth / 2 - c) ? j : b, 0); rooms.forEach((e, j) => e.classList.toggle("on", j === at)); };
    const to = j => { const e = rooms[(j + rooms.length) % rooms.length]; strip.scrollTo({ left: e.offsetLeft + e.offsetWidth / 2 - strip.clientWidth / 2, behavior: still ? "auto" : "smooth" }); }, by = d => { touched = performance.now(); to(at + d); };
    const label = () => { hold.setAttribute("aria-label", on ? "Pause the gallery" : "Play the gallery"); hold.querySelector("path").setAttribute("d", on ? "M9 6v12M15 6v12" : "M9 6l9 6-9 6z"); }; label();
    prev.onclick = () => by(-1); next.onclick = () => by(1); hold.onclick = () => { on = !on; label(); }; rooms.forEach((e, j) => e.onclick = () => { if (slid) return; touched = performance.now(); to(j); });
    // the mouse can also drag the images; a finger scrolls them by itself
    let from = null, slid = false, first = 0;
    strip.addEventListener("pointerdown", e => { slid = false; if (e.pointerType === "mouse" && !e.button) { e.preventDefault(); from = { x: e.clientX, left: strip.scrollLeft }; first = at; } });
    addEventListener("pointermove", e => { if (!from) return; const d = e.clientX - from.x; if (!slid && Math.abs(d) > 7) { slid = true; strip.classList.add("drag"); } if (slid) strip.scrollLeft = from.left - d; });
    const drop = e => { if (!from) return; const d = e.clientX - from.x; from = null; if (!slid) return; touched = performance.now(); to(Math.max(0, Math.min(rooms.length - 1, at === first && Math.abs(d) > 50 ? at - Math.sign(d) : at))); setTimeout(() => strip.classList.remove("drag"), 700); }; addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
    for (const n of ["pointerdown", "wheel", "touchstart"]) strip.addEventListener(n, () => touched = performance.now(), { passive: true });
    strip.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); by(d); } });
    strip.addEventListener("scroll", mark, { passive: true }); new IntersectionObserver(e => seen = e[0].isIntersecting, { threshold: .5 }).observe(strip); mark();
    setInterval(() => { if (on && seen && !document.hidden && performance.now() - touched > 8000) to(at + 1); }, 4000);
  };
  return { kit, start, run };
})();

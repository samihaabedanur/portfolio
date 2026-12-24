(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* section headings: when the page turns to pixels the normal words leave and pixel letters are typed in very fast, with a pulsing dash beside them.
     When the page turns back, the dash deletes them again and the normal words return. */
  const heads = $$("main h2").map(h => ({ h, n: 0, wait: 0, stops: [0] })), root = document.documentElement, quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = o => { if (!o.c) return; const x = o.stops[o.n]; o.c.style.clipPath = `inset(0 calc(100% - ${x}px) 0 0)`; o.dash.style.left = x + 3 + "px"; };
  const pixelate = () => heads.forEach(o => {
    const h = o.h; o.c?.remove(); o.dash?.remove(); o.c = null; const cs = getComputedStyle(h), fs = parseFloat(cs.fontSize), cell = Math.max(1.5, fs / 25), text = h.textContent.trim(), H = Math.ceil(fs * 1.4 / cell); if (h.offsetHeight > fs * 1.6) return;
    const a = document.createElement("canvas"), font = `600 ${fs * .9 / cell}px "EB Garamond"`; let g = a.getContext("2d"); g.font = font; const w = Math.ceil(g.measureText(text).width) + 3; a.width = w; a.height = H; g = a.getContext("2d"); g.font = font; const q = g.measureText(text), up = q.fontBoundingBoxAscent, dn = q.fontBoundingBoxDescent, base = .15 * fs / cell + (1.05 * fs / cell - up - dn) / 2 + up; g.fillText(text, 0, base);
    o.stops = [...text].map((_, i) => Math.round(g.measureText(text.slice(0, i)).width) * cell).concat(w * cell); o.n = Math.min(o.n, text.length);
    const d = g.getImageData(0, 0, w, H).data, s = Math.min(3, devicePixelRatio * 1.5), c = document.createElement("canvas"); c.width = w * cell * s; c.height = H * cell * s; c.style.cssText = `width:${w * cell}px;height:${H * cell}px`; c.setAttribute("aria-hidden", "true"); const k = c.getContext("2d"); k.fillStyle = cs.getPropertyValue("--ink"); k.scale(cell * s, cell * s);
    for (let i = 0; i < w * H; i++) if (d[i * 4 + 3] > 84) k.fillRect(i % w + .06, (i / w | 0) + .06, .88, .88);
    o.c = c; o.dash = document.createElement("i"); o.dash.className = "dash"; h.append(c, o.dash); show(o);
  });
  let busy = 0; const type = () => { busy = 0; const on = root.classList.contains("ai"); let more = false;
    for (const o of heads) { if (!o.c) continue; const all = o.stops.length - 1;
      if (quick) { o.n = on ? all : 0; o.h.classList.toggle("typed", on); show(o); continue; }
      if (on && !o.h.classList.contains("typed")) { o.h.classList.add("typed"); o.wait = 7; }
      if (o.wait > 0) { o.wait--; more = true; continue; }
      if (on && o.n < all) { o.n++; show(o); more = true; } else if (!on && o.h.classList.contains("typed")) { if (o.n > 0) { o.n--; show(o); more = true; } else o.h.classList.remove("typed"); } }
    if (more) busy = setTimeout(type, on ? 38 : 26); };
  new MutationObserver(() => { busy ||= setTimeout(type, 0); }).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.fonts.load('600 40px "EB Garamond"').finally(() => { pixelate(); type(); }); let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(pixelate, 200); });

  const side = $$(".bar nav a"), secs = $$("main>section");
  function frame() {
    let cur = "home"; for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .5) cur = s.id;
    side.forEach(a => { const on = a.hash === "#" + (cur === "end" ? "contact" : cur); a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  }
  let q = 0; addEventListener("scroll", () => { q ||= requestAnimationFrame(() => { q = 0; frame(); }); }, { passive: true }); addEventListener("resize", frame); addEventListener("load", frame); frame();

  /* the resume is open from the start; the button on the right edge follows the page and hides it */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, more = $("#more"), full = $("#full");
  more.onclick = () => { const on = more.getAttribute("aria-expanded") !== "true"; more.setAttribute("aria-expanded", on); $("span", more).textContent = on ? "Hide resume" : "Show resume"; full.inert = !on; full.classList.toggle("open", on); if (!on) $("#cv").scrollIntoView(); };

  /* texts come in softly: paragraphs word by word, everything else in one breath */
  if (!calm) {
    const come = e => { e.classList.add("in"); setTimeout(() => e.classList.remove("soft", "words", "in"), 3200); }, eye = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; eye.unobserve(e.target); come(e.target); }), { threshold: .12 });
    for (const e of $$(".about h2,.about .big,.cv h2,.top h2,.lab h2,.lab .big,.contact h2")) { e.innerHTML = e.innerHTML.trim().split(/\s+/).map((w, i) => `<span style="--i:${i}">${w}</span>`).join(" "); e.classList.add("words"); eye.observe(e); }
    $$(".line,.roles,.see,#more,.contact .big,#social li,.enter").forEach((e, i) => { e.classList.add("soft"); e.style.setProperty("--d", (i % 7) * 90 + "ms");
      // the opening texts wait outside the screen, where the observer cannot see them, so they always come by themselves
      if (e.closest(".hero")) setTimeout(() => come(e), 60); else eye.observe(e); });
  }

  /* contact */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, ICON = {
    Email: svg('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.500 6.200L20.500 7"/>'),
    Phone: svg('<path d="M7 3.500l2.800 4.700-2 2a13 13 0 0 0 6 6l2-2 4.700 2.800c-.3 2-1.700 3.500-3.700 3.500C10.500 20.500 3.500 13.500 3.500 7.200c0-2 1.500-3.400 3.500-3.700z"/>'),
    WhatsApp: svg('<path d="M3.500 20.500l1.300-4.400a8.600 8.600 0 1 1 3.200 3.100z"/><path d="M9.300 8l1.100 2-.8 1a6 6 0 0 0 3.300 3.200l1-.9 2 1.100c-.2 1.200-1.100 1.800-2.200 1.700-3-.3-5.800-3.200-6-6 0-1.100.6-1.900 1.600-2.100z"/>'),
    LinkedIn: svg('<rect x="3.500" y="3.500" width="17" height="17" rx="3"/><path d="M8 11v5.500M8 7.700v.1M11.700 16.500V11M11.700 13.300c.5-3 4.600-3.200 4.600.2v3"/>'),
    GitHub: svg('<path d="M9.500 20.500v-3c-3.500.9-4.300-1.600-5.500-2.200M14.500 20.500v-3.400c0-1-.1-1.500-.6-2 2.900-.3 5.100-1.500 5.100-5.200 0-1.300-.4-2.300-1.200-3.100.3-.9.2-2-.2-3-1.200 0-2.300.7-3.200 1.300a11 11 0 0 0-4.800 0C8.700 4.500 7.600 3.800 6.400 3.800c-.4 1-.5 2.100-.2 3C5.400 7.600 5 8.600 5 9.900c0 3.700 2.200 4.900 5.100 5.200-.4.4-.6 1-.6 1.700"/>'),
    Behance: svg('<path d="M3 6.500h4.800a2.700 2.700 0 0 1 0 5.400H3zM3 11.900h5.300a2.900 2.900 0 0 1 0 5.700H3zM14.500 6.800h5M13.500 14h7.600c0-5-7.600-5-7.600 0s6 4.700 7.300 1.700"/>'),
    Instagram: svg('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200v.1"/>') };
  $("#social").innerHTML = SITE.SOCIAL.filter(s => s.url).map(s => `<li><a href="${s.url}"${s.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><i>${ICON[s.name]}</i><b>${s.name}</b><span>${s.text || s.name}</span></a></li>`).join("");
})();

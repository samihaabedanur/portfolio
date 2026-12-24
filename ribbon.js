/* The projects side by side: the one in the middle is large and clear, its neighbours are smaller and paler (like the interiors gallery).
   It moves on by itself, holds, and moves again. Arrows, arrow keys, the dots, dragging, a swipe or a sideways scroll also change it; a click on an image opens its project. */
window.GALLERY = (sec, list, card) => {
  const $ = s => sec.querySelector(s), ring = $(".ring1"), dots = $(".dots1"), name = $(".now1"), N = list.length, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  ring.innerHTML = list.map(card).join("");
  dots.innerHTML = list.map((p, i) => `<li class="${p.tone}"><button data-i="${i}"><b>${p.title}</b><span>${p.year}</span><small>${p.kind}</small></button></li>`).join("");
  const cards = [...ring.children], marks = [...dots.children]; let pos = 0, act = -1, run = 0, touched = -1e5, t = 0;
  const wrap = d => ((d + N / 2) % N + N) % N - N / 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const stride = () => cards[0].offsetWidth * .95 + 22;
  function place() {
    const w = cards[0].offsetWidth, step = stride();
    cards.forEach((c, i) => { const d = wrap(i - pos), a = Math.abs(d), near = Math.min(1, a); c.style.transform = `translate(-50%,-50%) translateX(${d * step - Math.sign(d) * Math.max(0, a - 1) * w * .05}px) scale(${1 - near * .1})`; c.style.opacity = 1 - near * .5; c.style.visibility = a > 2.1 ? "hidden" : ""; c.style.zIndex = 9 - Math.round(a * 2); });
    const i = ((Math.round(pos) % N) + N) % N; if (i === act) return; act = i;
    cards.forEach((c, j) => { c.classList.toggle("on", j === i); c.tabIndex = j === i ? 0 : -1; }); marks.forEach((m, j) => { m.classList.toggle("on", j === i); m.firstChild.setAttribute("aria-current", j === i); }); name.firstChild.textContent = list[i].title; name.lastChild.textContent = list[i].subtitle;
  }
  function go(to, loose) {
    cancelAnimationFrame(run); const a = pos, t0 = performance.now(); t = 0; if (reduce) { pos = to; return place(); }
    const move = n => { const k = clamp((n - t0) / (loose ? 650 : 1150), 0, 1), e = loose ? 1 - (1 - k) ** 4 : k < .5 ? 8 * k ** 4 : 1 - (2 - 2 * k) ** 4 / 2; pos = a + (to - a) * e; place(); if (k < 1) run = requestAnimationFrame(move); }; run = requestAnimationFrame(move);
  }
  const by = d => { touched = performance.now(); go(Math.round(pos) + d); };
  $(".prev1").onclick = () => by(-1); $(".next1").onclick = () => by(1); dots.onclick = e => { const b = e.target.closest("button"); if (b) by(Math.round(wrap(b.dataset.i - Math.round(pos)))); };
  addEventListener("keydown", e => { if (!/^Arrow(Left|Right)$/.test(e.key) || e.target.matches?.("input,textarea") || window.WALKING) return; const r = ring.getBoundingClientRect(); const mid = (r.top + r.bottom) / 2; if (mid < 0 || mid > innerHeight) return; e.preventDefault(); by(e.key === "ArrowRight" ? 1 : -1); });
  let down = null, moved = false;
  ring.addEventListener("pointerdown", e => { moved = false; if (e.button) return; down = { x: e.clientX, p: pos }; });
  addEventListener("pointermove", e => { if (!down) return; const d = e.clientX - down.x; if (!moved && Math.abs(d) > 7) { moved = true; cancelAnimationFrame(run); down.p = pos; down.x = e.clientX; ring.classList.add("drag"); } else if (moved) { pos = down.p - d / stride(); place(); } });
  const up = () => { if (!down) return; ring.classList.remove("drag"); if (moved) { const d = pos - down.p; touched = performance.now(); go(Math.abs(d) > .08 && Math.abs(d) < .5 ? Math.round(down.p) + Math.sign(d) : Math.round(pos), true); } down = null; }; addEventListener("pointerup", up); addEventListener("pointercancel", up);
  ring.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  let side = 0, last = 0, lock = false;
  ring.addEventListener("wheel", e => { if (window.WALKING || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); const n = performance.now(); if (n - last > 160) { side = 0; lock = false; } last = n; side += e.deltaX; if (!lock && Math.abs(side) > 30) { lock = true; touched = n; go(Math.round(pos) + Math.sign(side), true); } }, { passive: false });
  addEventListener("resize", place); place();
  const front = i => { cancelAnimationFrame(run); touched = performance.now(); pos = i; place(); return cards[i]; };

  /* it turns every three and a half seconds while in view, and waits after a choice by hand or while the keyboard is inside */
  const play = $(".play1"); let on = !reduce, seen = false; const label = () => { play.classList.toggle("off", !on); play.setAttribute("aria-label", on ? "Pause the slideshow" : "Play the slideshow"); }; label();
  play.onclick = () => { on = !on; touched = -1e5; t = 0; label(); }; new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; t = 0; }, { threshold: .45 }).observe(ring);
  setInterval(() => { if (!on || !seen || document.hidden || window.WALKING || down || ring.matches(":focus-visible,:has(:focus-visible)") || performance.now() - touched < 6000) return; if (++t >= 7) go(Math.round(pos) + 1); }, 500);
  return { front, cards };
};
SITE.front = GALLERY(document.getElementById("work"), SITE.list, p => `<a href="#${p.id}" draggable="false" aria-label="${p.title}, ${p.subtitle}"><img src="images/${p.id}-cover.jpg?v=20261225g" alt="" draggable="false"></a>`).front;

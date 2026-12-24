/* The page of The Bay: about with the concept, plans, floors, drawings, views. The shared pieces are in feature.js. */
FEATURE["the-bay"] = (() => {
  const D = "images/the-bay/", { fig } = KIT.kit(D), PARTS = ["About", "Ground floor", "Upper floors", "All floors", "Drawings", "Views"];
  // what is on the floors, read from the top: name and height on the drawing in percent
  const LEFT = [["Deluxe room", 39], ["Premium suites", 50], ["Premium suites", 61], ["Premium suites", 71.5], ["Indoor games, cafe", 83], ["Lounge", 90]], RIGHT = [["Presidential", 16], ["Business class", 24], ["Premium", 30.5], ["Deluxe room", 39], ["Deluxe room", 50], ["Pool and recreation", 62], ["Office", 71.5], ["Service", 82], ["Kitchen", 90]];
  const VIEW = [["reception.jpg", "Reception hall", 1600], ["pool.jpg", "Pool", 1600], ["poolside.jpg", "Pool terrace, drawn by hand", 1195]];
  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, tags = (l, c) => `<ul class="${c}">${l.map(([t, y], i) => `<li style="top:${y}%;--i:${i}">${t}</li>`).join("")}</ul>`;
  const html = p => { const T = Object.fromEntries(p.text); return `
    ${KIT.start(p, D + "main.jpg", "The hotel across the water at sunset, two curved towers with planted terraces", 2000, 1125, PARTS, `<div class="idea"><h2>Concept</h2><div class="cruise"><p>${T.Concept}</p><div class="show wipe"><img src="${D}boat.webp" alt="Two people paddling a boat" width="1000" height="508" loading="lazy"></div></div>
      <div class="grow"><div class="show wipe"><img src="${D}massing.jpg" alt="Massing in three steps" width="1536" height="411" loading="lazy"></div><ol><li>Two round volumes</li><li>Connected side by side</li><li>Stacked upwards, with circulation and green terraces</li></ol></div></div>`)}
    <section class="part plan bayplan">${fig("plan-ground.jpg", "Ground floor", 1954, 2118, "down", "Entrance from the road on one side, the pool and the lake on the other")}</section>
    <section class="part pairs upper">${fig("plan-third.webp", "Third floor", 1094, 2300, "down", "Shared floor with a pool terrace between the two towers")}${fig("plan-fifth.webp", "Fifth floor", 1094, 2300, "down", "Rooms along the curve, with green terraces at the ends")}</section>
    <section class="part all"><div class="stack show down">${tags(LEFT, "l")}<img src="${D}floors.webp" alt="All floors of the hotel lifted apart" width="1020" height="2300" loading="lazy">${tags(RIGHT, "r")}</div>${fig("model.jpg", "Model", 1309, 810, "lens")}</section>
    <section class="plans"><div class="part draw">${fig("elevation.jpg", "South elevation", 2000, 1361, "wipe")}</div><div class="part draw">${fig("section-aa.jpg", "Section AA’", 2000, 1570, "wipe")}</div></section>
    <section class="part rooms"><h2>Views</h2><div class="strip" tabindex="0" aria-label="Views of the hotel">${VIEW.map(([f, n, h]) => `<figure><img src="${D}${f}" alt="${n}" width="1600" height="${h}" loading="lazy" draggable="false"><figcaption>${n}</figcaption></figure>`).join("")}</div>
      <div class="ctl"><button aria-label="Previous image">${icon("M14.5 6l-6 6 6 6")}</button><button aria-label="Pause the gallery">${icon("M9 6v12M15 6v12")}</button><button aria-label="Next image">${icon("M9.5 6l6 6-6 6")}</button></div></section>`; };
  return { html, run: KIT.run };
})();

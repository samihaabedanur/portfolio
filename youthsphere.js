/* The Youthsphere page: about with the concept, site with the sports, massing, roof, plans, sections, interiors, model. The shared pieces are in feature.js. */
FEATURE.youthsphere = (() => {
  const D = "images/youthsphere/", { pic, fig } = KIT.kit(D), PARTS = ["About", "Site, sports", "Massing", "Roof", "Plans", "Sections", "Interiors", "Model"];
  const SITE4 = [["site-sun.webp", "Sun path", 830, 589], ["site-roads.webp", "Transport", 803, 548], ["site-green.webp", "Vegetation", 939, 634], ["site-use.webp", "Land use", 964, 512]];
  const IDEA = [["body.webp", "Body", 515, 486, "Practice ground"], ["mind.webp", "Mind", 471, 441, "Gathering space"], ["spirit.webp", "Spirit", 527, 446, "Competition space"]];
  const SPORT = [["blade.webp", "Running with a prosthetic blade", 573, 428], ["racing.webp", "Wheelchair racing", 573, 391], ["archery.webp", "Para archery", 430, 435], ["basketball.webp", "Wheelchair basketball", 374, 481], ["swimming.webp", "Para swimming", 265, 706], ["court.webp", "Basketball practice court", 1024, 1024], ["gym.webp", "Gymnastics", 1536, 810], ["track.webp", "Running track", 821, 1061]];
  const MASS = ["The fields are placed first, by rotating them on the site", "The building masses follow the fields", "The masses shift to let more air through", "The programmes are laid out on the final masses"];
  const LAYER = [["Indoor sports", 41, 57], ["Academic", 60, 50], ["Gymnastics", 81, 68], ["Dorm", 95, 46], ["Pool", 19, 74]];
  const ROOM = [["arena.jpg", "Indoor running track and court", 1125], ["entrance.jpg", "Entrance hall"], ["court-hall.jpg", "Multi-purpose court"], ["pool.jpg", "Swimming pool"], ["archery-hall.jpg", "Archery hall"], ["dorm.jpg", "Common room in the dorm building"]];
  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  const html = p => { const T = Object.fromEntries(p.text); return `
    ${KIT.start(p, D + "main.jpg", "Youthsphere seen from the sports field at sunset", 1824, 1026, PARTS, `<div class="idea"><h2>Concept</h2><p>${T.Concept}</p><div class="three">${IDEA.map(([f, a, w, h, b]) => fig(f, a, w, h, "up", b)).join("")}</div></div>`)}
    <section class="part place"><div><h2>Site</h2><p>${T.Site}</p><div class="maps">${SITE4.map(([f, n, w, h]) => fig(f, n, w, h, "iris")).join("")}</div></div>
      <div><h2>Sports</h2><div class="eight">${SPORT.map(([f, n, w, h]) => fig(f, n, w, h, "side")).join("")}</div></div></section>
    <section class="mass"><div class="part pin"><h2>Massing</h2><div class="stage">${MASS.map((t, i) => `<img src="${D}mass-${i + 1}.webp" alt="${t}" width="1340" height="740">`).join("")}</div><ol>${MASS.map(t => `<li>${t}</li>`).join("")}</ol></div></section>
    <section class="part layers"><h2>Roof, structure and buildings</h2><div class="show up"><img src="${D}layers.jpg" alt="Layers of the complex: roof, steel arches and buildings lifted apart" width="2000" height="1598" loading="lazy">${LAYER.map(([t, x, y], i) => `<span class="tag" style="left:${x}%;top:${y}%;--i:${i}">${t}</span>`).join("")}</div></section>
    <section class="plans"><div class="part plan whole">${fig("plan-ground.webp", "Ground floor", 1355, 2067, "down", "The whole site, with the fields, the buildings and the two entrances")}</div>
      <div class="part plan">${fig("plan-first.webp", "First floor", 1262, 1145, "down", "Indoor games, academic and gymnastics buildings")}</div>
      <div class="part plan two">${fig("plan-second.webp", "Second floor", 854, 1784, "down", "Dorm building")}${fig("plan-third.webp", "Third floor", 720, 1498, "down", "Dorm building")}</div></section>
    <section class="part cuts"><h2>Sections</h2>${fig("section-bb.jpg", "Section BB’", 2000, 756, "wipe")}${fig("section-cc.jpg", "Section CC’", 2000, 922, "wipe", "Dorm building")}</section>
    <section class="part rooms"><h2>Interiors</h2><div class="strip" tabindex="0" aria-label="Interior images">${ROOM.map(([f, n, h = 1500]) => `<figure><img src="${D}${f}" alt="${n}" width="2000" height="${h}" loading="lazy" draggable="false"><figcaption>${n}</figcaption></figure>`).join("")}</div>
      <div class="ctl"><button aria-label="Previous image">${icon("M14.5 6l-6 6 6 6")}</button><button aria-label="Pause the gallery">${icon("M9 6v12M15 6v12")}</button><button aria-label="Next image">${icon("M9.5 6l6 6-6 6")}</button></div></section>
    <section class="part model"><h2>Model</h2>${pic("model.jpg", "Wooden model of the whole complex", 2000, 1500, "lens")}</section>`; };

  return { html, run: KIT.run };
})();

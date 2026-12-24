/* The pages of Barque, Nibas, Nirjhor, Chandra Mahal Eco Park and Smart Innovation School, made from "Portfolio_Architecture 2.pptx".
   The shared pieces are in feature.js, the styles in feature.css. */
(() => {
  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const part = (c, h) => `<section class="part ${c}">${h}</section>`;
  // a gallery that moves on by itself; each image is [file, name, width, height]
  const views = (D, l) => `<section class="part rooms"><h2>Views</h2><div class="strip" style="--a:${l[0][2] / l[0][3] / 2};--z:${l.at(-1)[2] / l.at(-1)[3] / 2}" tabindex="0" aria-label="Views of the project">${l.map(([f, n, w, h]) => `<figure><img src="${D}${f}" alt="${n}" width="${w}" height="${h}" loading="lazy" draggable="false"><figcaption>${n}</figcaption></figure>`).join("")}</div>
      <div class="ctl"><button aria-label="Previous image">${icon("M14.5 6l-6 6 6 6")}</button><button aria-label="Pause the gallery">${icon("M9 6v12M15 6v12")}</button><button aria-label="Next image">${icon("M9.5 6l6 6-6 6")}</button></div></section>`;
  // a page: main image [alt, width, height], the names of the parts, what stands beside the introduction, and the parts
  const make = (id, main, parts, side, body) => { const D = `images/${id}/`, K = KIT.kit(D); FEATURE[id] = { run: KIT.run, html: p => { const T = Object.fromEntries(p.text); return KIT.start(p, D + "main.jpg", ...main, parts, side(K, T)) + body(K, T, D); } }; };

  make("barque", ["The club at sunset, two sharp volumes that cross like yachts", 2000, 1125], ["About", "Ground floor", "First floor", "Elevation", "Section"],
    ({ fig, pic }, T) => `<div class="idea"><h2>Concept</h2><p>${T.Concept}</p><div class="yacht">${pic("form.webp", "Two yachts become the form of the club", 754, 204, "wipe")}</div>${fig("site.webp", "Site plan", 905, 1178, "iris")}</div>`,
    ({ fig }) => part("plan square", fig("plan-ground.webp", "Ground floor", 1248, 1209, "down", "Two entrances, one from the parking and one from the road")) + part("plan square", fig("plan-first.webp", "First floor", 770, 744, "down")) + part("draw", fig("elevation.webp", "South elevation", 1465, 1116, "wipe")) + part("draw", fig("section-aa.webp", "Section AA’", 1308, 900, "wipe")));

  make("nibas", ["The apartment complex in evening light, with planted balconies", 2000, 1125], ["About", "Massing", "Ground floor", "Upper floors", "Section", "Elevations"],
    ({ fig }, T) => `<div class="idea"><h2>Concept</h2><p>${T.Concept}</p>${fig("concept.webp", "From a block to shifted floors", 1500, 620, "wipe")}</div>`,
    ({ fig }) => part("massing", fig("massing.webp", "Massing diagram", 1800, 909, "lens") + fig("site.webp", "Site plan", 851, 538, "iris")) + part("draw", fig("plan-ground.webp", "Ground floor", 2400, 1264, "wipe"))
      + `<section class="plans"><div class="part draw">${fig("plan-odd.webp", "1st, 3rd and 5th floor", 2200, 1139, "wipe")}</div><div class="part draw">${fig("plan-even.webp", "2nd, 4th and 6th floor", 2146, 1165, "wipe")}</div></section>`
      + part("draw", fig("section-aa.webp", "Section AA’", 2200, 1028, "wipe")) + `<section class="plans"><div class="part draw">${fig("elevation-east.webp", "East elevation", 2200, 1212, "wipe")}</div><div class="part draw">${fig("elevation-south.webp", "South elevation", 1758, 1727, "down")}</div></section>`);

  const idea = ([n, t]) => `<div><b>${n}</b>${t}</div>`;
  const SPOTS = [["Noise and air pollution", 34, 8], ["Site", 56, 16], ["Industrial area", 73, 27], ["Busy city centre", 88, 48]];
  make("nirjhor", ["The whole complex from above: reception, restaurant, pool, cottage, football field and locker room", 2600, 1462], ["About", "Concept", "Plans", "Sports net", "Details", "Views"],
    ({ fig }) => `<figure class="river"><div class="show wipe"><img src="images/nirjhor/site.webp" alt="The site between a polluted area, industry and the city centre" width="1215" height="550" loading="lazy">${SPOTS.map(([t, x, y]) => `<span class="tag" style="left:${x}%;top:${y}%">${t}</span>`).join("")}</div><figcaption><b>Site</b></figcaption></figure>`,
    ({ fig, pic }, T, D) => part("bubble", `<div class="col l">${[["Wellness and skills", "Physical and mental growth, together"], ["Nature and craft", "Green zones beside textile and handmade crafts"]].map(idea).join("")}</div><div><h2>Concept</h2>${pic("concept.webp", "Diagram of six groups of spaces around a shared core", 830, 614, "iris")}<div class="core">${idea(["Community core", "A shared hub that brings people together"])}</div></div><div class="col r">${[["Innovation and training", "Learning, strategy and practice"], ["Ecology and retreat", "A pause, close to nature"], ["Skills and facilities", "Youth development, planning and leadership"]].map(idea).join("")}</div>${fig("bubbles.webp", "First sketch", 634, 1011, "down")}`)
      + part("draw trio", `<figure>${pic("plans.webp", "Ground floor plans of the restaurant, the locker room and the cottage", 1621, 1046, "down")}<figcaption><b style="left:0">Restaurant</b><b style="left:33%">Locker and changing room</b><b style="left:64%">Cottage</b></figcaption></figure>`)
      + part("net", `<div><h2>The curved sports net</h2><p>${T["The curved sports net"]}</p>${pic("net-gate.webp", "The gate of the sports net", 1024, 1020, "iris")}</div>${pic("net-sketch.webp", "Pencil sketch of the field and the net", 1414, 1024, "wipe")}${pic("net-court.webp", "Two people playing basketball inside the net", 1024, 1024, "lens")}`)
      + part("craft", `<h2>Details</h2><div>${fig("arches.webp", "Arches with recessed light", 736, 517, "wipe")}${fig("chair-1.webp", "Chair, first lines", 361, 405, "up")}${fig("chair-2.webp", "Chair, final", 354, 437, "up")}</div>`)
      + views(D, [["pool.jpg", "Swimming pool and cottage", 754, 442], ["reception.jpg", "Reception", 795, 442], ["restaurant-1.jpg", "Restaurant", 755, 420], ["restaurant-2.jpg", "Restaurant, green wall", 725, 430]]));

  const PLACES = ["Parking", "Mangrove forest", "Pond", "Fishing pond", "Food stalls", "Restaurant and boating", "Helipad", "Dry playground", "Seating", "Water resort", "Water park"], CUT = [["Mangrove forest", 16.4], ["Boating area", 42.8], ["Playing area", 65.4], ["Restaurant", 77.2], ["Water park", 89.8]];
  make("cm-eco-park", ["The masterplan by the water, with a gull and a girl looking up", 2600, 1463], ["About", "Masterplan", "Section", "Plants and villa"],
    ({ fig }) => fig("landscape.webp", "Life in the park", 1536, 1024, "lens", "Mangroves, boat tours and open green places to play"),
    ({ fig, pic }) => part("master", `${pic("masterplan.webp", "Masterplan with numbered places", 1378, 2067, "down")}<div><h2>Masterplan</h2><ol>${PLACES.map(n => `<li>${n}</li>`).join("")}</ol></div>`)
      + part("long", `<h2>Section AA’</h2><div class="show wipe"><img src="images/cm-eco-park/section-aa.webp" alt="Section through the mangroves, the boating lake, the restaurant and the water park" width="2600" height="596" loading="lazy">${CUT.map(([t, x], i) => `<span class="tag" style="left:${x}%;--i:${i}">${t}</span>`).join("")}</div>`)
      + part("green", fig("plants.webp", "Green diversity", 1058, 1010, "iris", "When each plant flowers, how much shade it needs and who pollinates it") + fig("villa.webp", "Water villa plan", 466, 354, "wipe")));

  make("smart-school", ["Classroom with a red mushroom house and a panda", 1920, 1080], ["About", "Views"],
    ({ fig }) => fig("plan-ground.webp", "Ground floor", 1109, 622, "wipe"),
    (K, T, D) => views(D, [["play.jpg", "Indoor playing area", 687, 560], ["classroom.jpg", "Classroom", 762, 564], ["reception.jpg", "Reception and waiting", 701, 512], ["library.jpg", "Library", 762, 509], ["corridor.jpg", "Corridor", 697, 503], ["cafeteria.jpg", "Cafeteria", 763, 504]]));
})();

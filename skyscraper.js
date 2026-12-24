/* The Skyscraper page: about with the site plan, concept, plans, tower. The shared pieces are in feature.js. */
FEATURE.skyscraper = (() => {
  const D = "images/skyscraper/", { fig } = KIT.kit(D), PARTS = ["About", "Concept", "Plans", "Tower"];
  const html = p => { const T = Object.fromEntries(p.text); return `
    ${KIT.start(p, D + "main.jpg", "The tower at sunset, with plants behind the openings of its concrete shell", 2000, 1125, PARTS, fig("site.jpg", "Site plan", 2000, 1666, "iris", "The tower and its garden podium beside a roundabout"))}
    <section class="part form"><div><h2>Concept</h2><p>${T.Concept}</p></div>${fig("form.jpg", "Form studies", 2000, 729, "wipe", "Circles give the curves of the plan, then the mass twists and the floors are stacked")}</section>
    <section class="plans"><div class="part plan ground">${fig("plan-ground.jpg", "Ground floor", 2000, 1495, "down", "Lobby, two halls and a money exchange")}</div>
      <div class="part pairs">${fig("plan-second.jpg", "Second floor", 2000, 1841, "down", "Dining, food court, prayer hall and a garden terrace")}${fig("plan-office.webp", "Office type B", 2000, 2170, "down", "Column-free offices around the core")}</div></section>
    <section class="part pairs tower">${fig("elevation.jpg", "North-east elevation", 1051, 2000, "down")}${fig("section-aa.jpg", "Section AA’", 723, 1910, "down")}</section>`; };
  return { html, run: KIT.run };
})();

/* Barcelona date, time and weather, the links and the project list. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);

  /* ---- Samiha: put your links here. An entry with an empty url is not shown on the site. ---- */
  const SOCIAL = [
    { name: "Email", text: "samihaabeda@gmail.com", url: "mailto:samihaabeda@gmail.com" },
    { name: "Phone", text: "+34 603 170 546", url: "tel:+34603170546" },
    { name: "WhatsApp", text: "+45 28 83 23 89", url: "https://wa.me/4528832389" },
    { name: "WhatsApp", text: "+880 1674 724446", url: "https://wa.me/8801674724446" },
    { name: "LinkedIn", text: "samihaabeda", url: "https://www.linkedin.com/in/samihaabeda/" },
    { name: "GitHub", text: "samihaabedanur", url: "https://github.com/samihaabedanur" },
    { name: "Behance", text: "samiha_abeda", url: "https://www.behance.net/samiha_abeda" },
    { name: "Instagram", text: "samihaabeda", url: "https://www.instagram.com/samihaabeda/" },
  ];

  const fmt = o => new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", ...o }), D = fmt({ weekday: "short", day: "numeric", month: "short" }), C = fmt({ hour: "2-digit", minute: "2-digit" });
  const tick = () => { const n = new Date(); $("#date").textContent = D.format(n); for (const e of document.querySelectorAll("#clock,#clock2")) e.textContent = C.format(n); }; tick(); setInterval(tick, 5000);
  const SKY = [[0, "clear"], [2, "some cloud"], [3, "cloudy"], [48, "fog"], [57, "drizzle"], [67, "rain"], [77, "snow"], [82, "showers"], [99, "storm"]], W = $("#weather");
  async function weather() {
    try { const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.39&longitude=2.17&current=temperature_2m,weather_code"); if (!r.ok) throw 0; const c = (await r.json()).current; W.textContent = `${Math.round(c.temperature_2m)}°, ${SKY.find(s => c.weather_code <= s[0])[1]}`; W.title = ""; }
    catch { const m = +fmt({ month: "numeric" }).format(new Date()) - 1; W.textContent = `about ${[10, 10, 12, 14, 17, 21, 24, 25, 22, 18, 13, 10][m]}° this month`; W.title = "Usual temperature for the month. Live weather is not available here."; }
  }
  weather(); setInterval(weather, 9e5);

  const when = { youthsphere: "2023, thesis", "the-bay": "Level 5-1", skyscraper: "Level 3-2", barque: "Level 3-1", nibas: "2023", nirjhor: "2024", "cm-eco-park": "2024", "smart-school": "2023" };
  const list = Object.keys(when).map(id => ({ ...PROJECTS.find(p => p.id === id), when: when[id] }));

  /* the line under the ribbon: year (or study level where no year is given), and the kind of project */
  const KIND = { thesis: "Academic", academic: "Academic", competition: "Academic competition", professional: "Professional" };
  for (const p of list) { p.kind = KIND[p.category]; p.year = p.when; p.tone = p.category === "professional" ? "pro" : ""; }

  window.SITE = { list, SOCIAL };
})();

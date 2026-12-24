/* AI Lab: a gallery like the projects, with a playing video on every card. A click opens the project on a floating page with
   four ways to look at it: the working model, the code, the repository, and a small video at the end.
   ---- Samiha: one entry below is one project, in the order of the gallery ----
   title, subtitle, year (the word under the dot) · card: video, background, true when the whole video has to show
   idea: one or two sentences · facts: short lines, name and text · links: name and address
   live: the working model in lab-live.js, and the line under it · code: file, address, what it does, the lines as they are in the repository
   git: repository, commits, languages in percent, folders with what is in them; the numbers are from 24 December 2026
   steps: the clips of the small video, [name, video, note, background]. A video x is images/lab/x.mp4 and x.poster.webp */
(() => {
  const RAW = String.raw, D = "images/lab/", G = "https://github.com/", R = G + "iaac-maai/2627-t1-aim1-g02-", B = "https://blog.iaac.net/", NIGHT = "#000", PAPER = "#f3f0ea";
  const LAB = [
    { title: "Fitwell", id: "fitwell", subtitle: "Materials that fit your project", year: "Prototype", kind: "", tone: "", card: ["fitwell", "#cbb9a6"], idea: "Inspiration is easy, sourcing is not. Fitwell reads a picture you like and shows similar materials that fit your budget, distance and deadline in Barcelona.",
      facts: [["Made with", "Ugochinyere Megwa and Hetashri Kalyani"], ["Reads", "Material, pattern, texture and colour, matched with 3,703 materials"], ["Status", "Working prototype with demo supplier data"]],
      links: [["Try it", "https://fitwell-ai-web.onrender.com/"], ["Code", G + "samihaabedanur/Fitwell-AI"], ["Write-up", B + "fitwell/"]],
      live: ["fit", "Tighten the limits, watch the options shrink. Sample materials"],
      code: ["recognizer.js", G + "samihaabedanur/Fitwell-AI/blob/main/docs/recognizer.js", "The camera reads a material, with a ready-made CLIP model", RAW`classify = await pipeline('zero-shot-image-classification',
  'Xenova/clip-vit-base-patch32', {device:'wasm', dtype:'q8'});
self.postMessage({ready:true});
return;
}
const result = await classify(
  new RawImage(data, 224, 224, 4).rgb(), prompts, {
  hypothesis_template:'This is a photo of {}.',
});
self.postMessage({result});`],
      git: ["samihaabedanur/Fitwell-AI", 133, [["Notebooks", 98.3], ["Python", .9], ["Web", .8]], [["docs", "The material camera"], ["datasets", "Research data on materials"], ["notebooks", "Data analysis"], ["training", "Scripts to train our own model"]]],
      steps: [["Fitwell", "fitwell", "One room, hundreds of materials, one clearer way to choose", "#cbb9a6"], ["Reads a picture", "fitwell-reads", "From a photo to materials you can buy", "#fff"], ["Set the limits", "fitwell-limits", "Tighter limits, fewer options", "#fdf8f2"], ["The survey", "fitwell-survey", "What designers and architects asked for", "#fdf6f1"]] },
    { title: "IFC Check", id: "ifc", subtitle: "Odd building elements, found by their shape", year: "Web app", kind: "", tone: "", card: ["ifc-graphs", "#000", true], idea: "Can a model tell that a building element is odd only from its shape? This web app turns BIM elements into points, scores them and finds the most similar ones.",
      facts: [["Made with", "Karthikeyan Saravanan, Emmanuel Marquez and Bars Babila, in five days"], ["Tools", "Graph autoencoder, IfcOpenShell, ONNX"], ["Found", "It works from start to end on real IFC files. The score follows complexity more than oddness, so there is more to do"]],
      links: [["Code", R + "hackathon-ifc-check"], ["Write-up", B + "ifc-check-unsupervised-anomaly-detection-and-similarity-search-for-bim-elements/"], ["Post", "https://lnkd.in/p/eHME7Y86"]],
      live: ["shapes", "What the model sees: 1,024 points of a real element. Drag to turn"],
      code: ["graph_autoencoder.py", R + "hackathon-ifc-check/blob/main/01_autoencoder/src/graph_autoencoder.py", "Squeeze a shape into 32 numbers, rebuild it, measure the miss", RAW`def encode(self, x, edge_index, batch):
    x = self.dropout(torch.relu(self.conv1(x, edge_index)))
    x = self.dropout(torch.relu(self.conv2(x, edge_index)))
    x = torch.relu(self.conv3(x, edge_index))
    return self.to_latent(global_mean_pool(x, batch))

def decode(self, z):
    return self.decoder(z).reshape(z.shape[0], self.n_points, 3)

def chamfer_distance(pred, target):
    distances = torch.cdist(pred, target).square()
    return distances.min(dim=2).values.mean() \
         + distances.min(dim=1).values.mean()`],
      git: ["iaac-maai/2627-t1-aim1-g02-hackathon-ifc-check", 98, [["Notebooks", 92.6], ["Python", 2.7], ["Web", 4.7]], [["01_autoencoder", "The models and how we trained them"], ["02_model_server", "The server that checks an IFC file"], ["03_app", "The web app"], ["04_final", "Final results"]]],
      steps: [["The app", "ifc-app", "A stair the model never saw in training, marked as unusual", "#eef3ef"], ["Points", "ifc-graphs", "Six elements, each as 1,024 connected points", NIGHT], ["The model", "ifc-model", "From an IFC element to a score and a shape", NIGHT], ["Compared", "ifc-compare", "Every version of the model on the same task", NIGHT]] },
    { title: "What is a house worth?", id: "house", subtitle: "Home prices in King County, USA", year: "Neural network", kind: "", tone: "", card: ["king-types", "#000", true], idea: "One dataset of 21,613 home sales in King County, USA, and a different question for it on each of four days.",
      facts: [["Made with", "Karthikeyan Saravanan, Bars Babila and Emmanuel Marquez Granados"], ["Tools", "Python, scikit-learn, PyTorch"], ["Found", "A typical error of 12.2%, and the neural network did not beat the simpler model"]],
      links: [["Write-up", B + "four-days-one-dataset-what-20000-king-county-home-sales-taught-us-about-machine-learning/"], ["Code: data", R + "data-cleaning-eda"], ["prices", R + "supervised-learning"], ["house types", R + "unsupervised-learning"], ["neural network", R + "neural-networks"], ["Model file", "https://huggingface.co/iaac-maai/2627-t1-aim1-g02-king-county-house-price-mlp"]],
      live: ["price", "Our real trained network, live here. It learnt from King County, USA"],
      code: ["neural_network.ipynb", R + "neural-networks/blob/main/notebook/neural_network.ipynb", "The network. Starting from the average price helped it most", RAW`def make_mlp(hidden=(64, 32), dropout=0.0, bias_init=False):
    layers, n_in = [], N_INPUTS
    for n_out in hidden:
        layers += [nn.Linear(n_in, n_out), nn.ReLU()]
        if dropout > 0:
            layers.append(nn.Dropout(dropout))
        n_in = n_out
    layers.append(nn.Linear(n_in, 1))
    net = nn.Sequential(*layers)
    if bias_init:
        with torch.no_grad():
            net[-1].bias.fill_(y_train_t.mean().item())
    return net`],
      git: ["iaac-maai/2627-t1-aim1-g02-neural-networks", 14, [["Notebooks", 100]], [["notebook", "Building, training and testing the network"], ["models", "The model card with its limits"], ["figures", "All the charts"]]],
      steps: [["Place", "king-price", "Price per square foot in ten postcodes", NIGHT], ["House types", "king-types", "Four kinds of houses, found without looking at price", NIGHT], ["Prediction", "king-predict", "Predicted and real prices of 4,147 homes, for both models", NIGHT]] },
    { title: "Renovate or demolish?", id: "renovate", subtitle: "Four AI models for ageing homes", year: "Research", kind: "", tone: "pro", card: ["reno-test", "#f3f0ea", true], idea: "A proposal for Europe’s ageing homes: four AI models in a chain, each answering a smaller question and passing it on.",
      facts: [["With", "Bo De Roeck, Sanjana K, Ugochinyere Megwa and Akanksha Dhumal"], ["Models", "CNN, Markov chain, NSGA-II, agent-based model"], ["Status", "Research only, not built. The numbers in the diagrams are illustrative"]],
      links: [["Write-up", B + "renovate-or-demolish-four-ai-models-for-europes-ageing-homes/"]],
      live: ["chain", "One of the four models: a roof that ages with every year"],
      steps: [["See", "reno-see", "What is this building, and what state is it in?", PAPER], ["Forecast", "reno-forecast", "How will it age if we do nothing?", PAPER], ["Optimise", "reno-optimise", "Which work gives the best balance of cost and carbon?", PAPER], ["Test", "reno-test", "Will owners do it, and who is left behind?", PAPER]] },
    { title: "Lux Map Simulator", id: "lux", subtitle: "Light show with sleeping neighbours in mind", year: "Hackathon", kind: "", tone: "", card: ["lux-street", "#07071c"], idea: "Dance in front of a camera and become the light show on a facade, while the tool measures how much of that light lands in the neighbours’ bedrooms.",
      facts: [["Made with", "Kazuko Nakao and Daria Basha, at a computational design hackathon"], ["Tools", "Python, MediaPipe, Rhino, Grasshopper"], ["Found", "The same show is fine in the evening, but after 23:00 it is too bright for 18 of 28 windows"]],
      links: [["Code", G + "samihaabedanur/Computational_Hackathon_Team_Samiha_Kazuko"], ["Presentation", "https://claude.ai/artifact/DbfU5qeb8ZZvPHUSGJUGC1"]],
      live: ["lux", "A small version of our tool. Make it brighter, or go past 23:00"],
      code: ["lux_map_component.py", G + "iaac-maai/Computational_Hackathon_Team_Samiha_Kazuko_Daria/blob/main/lux_map/lux_map_component.py", "The light at one window, added up over every lit LED", RAW`for px, py, pz, b, lx, ly, lz in src:
    dx, dy, dz = cx - px, cy - py, cz - pz
    d2 = dx * dx + dy * dy + dz * dz
    if d2 < 1e-4:
        continue
    E += b * abs(lx * dx + ly * dy + lz * dz) \
           * abs(wx * dx + wy * dy + wz * dz) / (d2 * d2)
E *= cd
lux.append(E)
if E > st["peak"][k]:
    st["peak"][k] = E
cols.append(GREEN if E < 0.7 * limit
            else (YELLOW if E < limit else RED))`],
      git: ["iaac-maai/Computational_Hackathon_Team_Samiha_Kazuko_Daria", 28, [["Python", 84.6], ["JavaScript", 7.2], ["CSS", 7], ["Other", 1.2]], [["led_wall", "The LED show and the body tracking"], ["lux_map", "The light at every window, and the Barcelona street"], ["presentation", "The pitch"], ["media", "Videos and pictures"]]],
      steps: [["Dance", "lux-camera", "Dancing in front of the camera"], ["Light", "lux-led", "The same dance on the LED wall"], ["The street", "lux-street", "The LED facade on a Barcelona street, modelled in Rhino"], ["The dancer", "lux-dancer", "Nobody at the camera? A built-in dancer keeps the show going"], ["The tool", "lux-tool", "The Grasshopper component and its live report", "#d4d0c8"]] },
  ];
  const sec = document.getElementById("lab"), box = document.getElementById("ai"), $ = s => box.querySelector(s), hall = $(".hall"), bench = $(".bench"), room = $(".room"), hold = $(".hold"), main = document.querySelector("main"), root = document.documentElement, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const film = (n, more, alt) => `<video src="${D + n}.mp4" poster="${D + n}.poster.webp" muted playsinline ${more}${alt ? ` aria-label="${alt}"` : ' aria-hidden="true" tabindex="-1"'}></video>`;

  /* the gallery; its videos play while it is on the screen and no project is open */
  const { front, cards } = GALLERY(sec, LAB, e => `<a href="#ai-${e.id}" class="${e.card[2] ? "whole" : ""}" style="--c:${e.card[1]}" draggable="false" aria-label="${e.title}, ${e.subtitle}">${film(e.card[0], 'loop preload="metadata"')}</a>`);
  let seen = false, at = -1; const roll = () => cards.forEach(c => { const v = c.firstChild; v.muted = true; seen && at < 0 && !reduce && !document.hidden ? v.play().catch(() => {}) : v.pause(); });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; roll(); }).observe(sec); document.addEventListener("visibilitychange", roll);

  /* four ways to look at a project */
  const MODES = [["live", "Model"], ["code", "Code"], ["git", "GitHub"], ["watch", "Watch"]], safe = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); let stop = () => {};
  const ink = t => safe(t).replace(/('[^'\n]*'|"[^"\n]*")|\b(def|return|for|in|if|else|continue|with|const|await|new|self)\b|\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b/g, (m, s, k, n) => `<span class="${s ? "s" : k ? "k" : "n"}">${m}</span>`);
  const look = m => { stop(); stop = () => {}; const e = LAB[at]; bench.dataset.mode = m; [...$(".modes").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m)); room.className = "room " + m; room.style.background = ""; room.innerHTML = "";
    if (m === "live") { stop = LIVE[e.live[0]](room) || stop; $(".cap1").textContent = e.live[1]; }
    if (m === "code") { const [f, u, t, c] = e.code; room.innerHTML = `<a href="${u}" target="_blank" rel="noopener">${f}</a><pre tabindex="0" aria-label="Code from ${f}"><code>${c.split("\n").map((l, i) => `<span class="ln" style="--i:${i}">${ink(l) || " "}</span>`).join("")}</code></pre>`; $(".cap1").textContent = t; }
    if (m === "git") { const [r, n, L, F] = e.git, H = ["#4f68ee", "#e8486a", "#e0a23a", "#9a9cc0"]; room.innerHTML = `<p class="repo">${r.split("/")[0]} / <b>${r.split("/")[1].replace(/_/g, "_<wbr>")}</b></p><p class="num"><b>${n}</b> commits</p><div class="bar1">${L.map(([, p], i) => `<i style="flex:${p};background:${H[i]}"></i>`).join("")}</div><p class="lang">${L.map(([t, p], i) => `<span><i style="background:${H[i]}"></i>${t} ${p}%</span>`).join("")}</p><ul>${F.map(([a, b]) => `<li><a href="${G + r}/tree/main/${a}" target="_blank" rel="noopener">${a}</a><span>${b}</span></li>`).join("")}</ul><a class="btn glass" href="${G + r}" target="_blank" rel="noopener">Open on GitHub</a>`; $(".cap1").textContent = "The real repository, open for everyone"; }
    if (m === "watch") stop = watch(e); };
  // the small video: the clips of the project one after the other, a line for each; a click on a line jumps to it
  const watch = e => { let on = !reduce, j = 0, v; const reel = $(".reel"); reel.innerHTML = e.steps.map(s => `<button aria-label="${s[0]}"><i></i></button>`).join(""); const bars = [...reel.children];
    const state = () => { hold.setAttribute("aria-label", on ? "Pause the video" : "Play the video"); hold.querySelector("path").setAttribute("d", on ? "M9 6v12M15 6v12" : "M9 6l9 6-9 6z"); on && !document.hidden ? v.play().catch(() => {}) : v.pause(); };
    const clip = i => { j = i; const s = e.steps[i]; room.style.background = s[3] || "#07071c"; room.innerHTML = film(s[1], 'preload="auto"', `${s[0]}: ${s[2]}`); v = room.firstChild; v.muted = true; $(".cap1").textContent = s[2]; bars.forEach((b, k) => { b.firstChild.style.setProperty("--w", k < i ? "100%" : "0%"); b.setAttribute("aria-current", k === i); }); v.ontimeupdate = () => bars[j].firstChild.style.setProperty("--w", v.currentTime / (v.duration || 1) * 100 + "%"); v.onended = () => clip((j + 1) % e.steps.length); state(); };
    bars.forEach((b, i) => b.onclick = () => clip(i)); hold.onclick = () => { on = !on; state(); }; document.addEventListener("visibilitychange", state); clip(0); return () => { v.pause(); document.removeEventListener("visibilitychange", state); reel.innerHTML = ""; }; };

  const fill = i => { at = i; const e = LAB[i], n = LAB[(i + 1) % LAB.length]; front(i); box.setAttribute("aria-label", e.title); hall.scrollTop = 0;
    $(".tell").innerHTML = `<h3>${e.title}</h3><p>${e.idea}</p><dl>${e.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="links">${e.links.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</p><button class="on2">Next: ${n.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`;
    $(".on2").onclick = () => { go("#ai-" + n.id); fill((i + 1) % LAB.length); };
    $(".modes").innerHTML = MODES.filter(([m]) => m === "watch" || e[m]).map(([m, n]) => `<button data-m="${m}">${n}</button>`).join(""); [...$(".modes").children].forEach(b => b.onclick = () => look(b.dataset.m)); look("live"); };
  const go = (h, push) => { try { history[push ? "pushState" : "replaceState"](null, "", h); } catch {} }, idx = () => LAB.findIndex(e => "#ai-" + e.id === location.hash);
  const open = (i, push) => { if (at >= 0) return fill(i); sec.scrollIntoView({ behavior: "instant" }); const c = front(i).getBoundingClientRect(); box.hidden = false; const h = hall.getBoundingClientRect(); hall.style.setProperty("--from", `inset(${Math.max(0, c.top - h.top)}px ${Math.max(0, h.right - c.right)}px ${Math.max(0, h.bottom - c.bottom)}px ${Math.max(0, c.left - h.left)}px round 8px)`); void box.offsetWidth; box.classList.add("afloat"); root.classList.add("reading"); main.inert = window.WALKING = true; if (push) go("#ai-" + LAB[i].id, true); fill(i); roll(); $(".back").focus({ preventScroll: true }); };
  const close = h => { if (at < 0) return; stop(); stop = () => {}; room.innerHTML = ""; const c = cards[at]; at = -1; box.hidden = true; box.classList.remove("afloat"); root.classList.remove("reading"); main.inert = window.WALKING = false; if (h) { go(h); c.focus({ preventScroll: true }); } roll(); };
  sec.querySelector(".ring1").addEventListener("click", e => { const c = e.target.closest("a"); if (!c || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); open(cards.indexOf(c), true); });
  $(".back").onclick = () => close("#lab"); box.addEventListener("click", e => { if (e.target === box) close("#lab"); }); addEventListener("keydown", e => { if (e.key === "Escape") close("#lab"); });
  document.addEventListener("click", e => { if (at >= 0 && e.target.closest?.(".bar a[href^='#']")) close(); }, true); addEventListener("popstate", () => { const i = idx(); i < 0 ? close() : open(i); });
  box.addEventListener("wheel", e => { if (!e.target.closest(".hall")) e.preventDefault(); }, { passive: false }); if (idx() >= 0) open(idx());
})();

/* ================================================================
   PROJECT DATA — edit this file to add / change projects.
   Every project gets its own page automatically: project.html?id=<id>
   category: "thesis" | "bachelor" | "office"
   ================================================================ */
window.PROJECTS = [
  {
    id: "fluid-ribbon-shell",
    category: "thesis",
    title: "Fluid Ribbon Shell",
    subtitle: "Sports complex with a parametric fluid roof",
    year: "2026",
    location: "[Site / City]",
    role: "Thesis — individual",
    tools: ["Rhino", "Grasshopper", "[Software]"],
    links: [{ label: "Roof concept board", href: "roof-concept.html" }, { label: "Concept board (PDF)", href: "roof-concept.pdf" }],
    palette: ["#0f3d4c", "#2f8f9d", "#bfe6e1"],
    summary: "A sports complex covered by a continuous, Zaha Hadid-inspired ribbon roof generated parametrically. [Project description placeholder — replace with your own text.]",
    sections: [
      { heading: "Concept", text: "[Describe the concept: the ribbon, flow of movement, the idea behind the shell.]" },
      { heading: "Site & Programme", text: "[Site analysis, programme areas, users.]" },
      { heading: "Parametric Process", text: "[Grasshopper logic, form-finding, structural optimisation.]" },
      { heading: "Structure & Material", text: "[Gridshell / shell structure, materials, fabrication.]" }
    ]
  },
  {
    id: "bachelor-project-1",
    category: "bachelor",
    title: "[Bachelor Project 1]",
    subtitle: "[Typology — e.g. housing, library]",
    year: "[Year]", location: "[City]", role: "[Studio / team]",
    tools: ["[Software]"],
    palette: ["#5b3a29", "#c98b5b", "#f3dcc2"],
    summary: "[Short summary of the project.]",
    sections: [{ heading: "Concept", text: "[Placeholder]" }, { heading: "Design", text: "[Placeholder]" }]
  },
  {
    id: "bachelor-project-2",
    category: "bachelor",
    title: "[Bachelor Project 2]",
    subtitle: "[Typology]",
    year: "[Year]", location: "[City]", role: "[Studio / team]",
    tools: ["[Software]"],
    palette: ["#2d3a1f", "#7d9a4c", "#e3ecc6"],
    summary: "[Short summary of the project.]",
    sections: [{ heading: "Concept", text: "[Placeholder]" }]
  },
  {
    id: "office-project-1",
    category: "office",
    title: "[Office Project 1]",
    subtitle: "[Firm name] — [project type]",
    year: "[Year]", location: "[City]", role: "[Your role]",
    tools: ["[Software]"],
    palette: ["#2a2440", "#6d5fa8", "#ddd6f5"],
    summary: "[Short summary — what you contributed.]",
    sections: [{ heading: "Contribution", text: "[Placeholder]" }]
  },
  {
    id: "office-project-2",
    category: "office",
    title: "[Office Project 2]",
    subtitle: "[Firm name] — [project type]",
    year: "[Year]", location: "[City]", role: "[Your role]",
    tools: ["[Software]"],
    palette: ["#4a1f2b", "#b4566c", "#f5d3da"],
    summary: "[Short summary — what you contributed.]",
    sections: [{ heading: "Contribution", text: "[Placeholder]" }]
  }
];
window.CATEGORY_LABELS = { thesis: "Thesis", bachelor: "Bachelor project", office: "Office / professional" };

/* Pixel-art thumbnail generated from the project's palette (replace with real images later:
   add `cover: "images/xyz.jpg"` to a project). */
window.pixelThumb = function (p, w = 32, h = 20) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d");
  let s = 0; for (const ch of p.id) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const [a, b, d] = p.palette;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const wave = Math.sin(i / 4 + s % 7) * 3 + h * 0.55 + Math.sin(i / 9) * 2;
    const ribbon = Math.abs(j - (wave - 5 + Math.cos(i / 5) * 2)) < 1.6;
    x.fillStyle = ribbon ? d : j > wave ? (rnd() > 0.85 ? b : a) : (rnd() > 0.93 ? d : b);
    x.fillRect(i, j, 1, 1);
  }
  return c.toDataURL();
};

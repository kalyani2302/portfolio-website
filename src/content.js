// All site copy lives here. Edit this file to change text, projects or links.
// Entries marked PLACEHOLDER are stand-ins — replace them with real details.

export const person = {
  name: "Kalyani Jakhete",
  firstName: "Kalyani",
  // Landing page introduction, one paragraph per entry.
  intro: [
    "I've flown across cities and places, collecting stories, colours, cultures, and little pieces of everywhere I've been.",
    "Curiosity gives me wings, authenticity keeps me grounded, and every new experience shapes the way I see and create.",
    "The projects you'll find here are little souvenirs from my journey, each carrying a story I've gathered and translated into design.",
    "So, follow my footprints, wander through my stories, and perhaps we'll cross paths somewhere along the way!",
  ],
  email: "kalyanijakhete@gmail.com",
  phone: { display: "7020852707", tel: "+917020852707" }, // tel: assumes an Indian (+91) mobile number
  socials: [
    { label: "Instagram", handle: "@kalyani_jakhete", href: "https://www.instagram.com/kalyani_jakhete/" },
    // PLACEHOLDER — the profile doesn't exist yet. Once it does, set href to its URL and handle to the name shown.
    { label: "LinkedIn", handle: "Coming soon", href: null },
  ],
};

export const modes = {
  textile: {
    id: "textile",
    label: "Textile Design",
    tone: "pink",
    categories: [
      { id: "print-design", label: "Print Design" },
      { id: "surface-design", label: "Surface Design" },
      { id: "weave-design", label: "Weave Design" },
      { id: "craft-and-research", label: "Craft and Research" },
    ],
  },
  fashion: {
    id: "fashion",
    label: "Fashion Communication",
    tone: "sage",
    categories: [
      { id: "styling", label: "Styling" },
      { id: "photography", label: "Photography" },
      { id: "branding", label: "Branding" },
      { id: "editorial-and-art-direction", label: "Editorial and Art Direction" },
    ],
  },
};

const STAGES = ["Concept", "Research", "Process", "Development", "Final Outcome"];
const todo = (stage) => `${stage} — add this part of the project story here.`;

// Each project page follows: Concept · Research · Process · Development · Final Outcome.
export const projects = [
  {
    slug: "ankur",
    mode: "textile",
    category: "craft-and-research",
    title: "Ankur",
    subtitle: "A New Beginning",
    year: "2026",
    summary: "Solapuri craft revival through design, material and market linkages.",
    intro: "A design-led intervention to revive the Solapuri wall hanging craft through material, colour and product diversification.",
    facts: [
      ["Domain", "Craft Revival"],
      ["Material", "Waste Yarn, Natural Dyes"],
      ["Process", "Research, Design, Testing"],
      ["Year", "2026"],
    ],
    quote: "Revival is not about preserving a craft as it was, but giving it a reason to continue.", // PLACEHOLDER
    stages: {
      Concept: "The Solapuri wall hanging craft is an endangered tradition, challenged by ageing artisans, limited successors and a declining market.",
      Research: todo("Research"),
      Process: "Combining research, material experimentation and a design-led business model to create a sustainable and viable future.",
      Development: todo("Development"),
      "Final Outcome": todo("Final outcome"),
    },
  },
  {
    slug: "vasundhara",
    mode: "textile",
    category: "weave-design",
    title: "Vasundhara",
    subtitle: "Rooted in Earth",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "A weaving collection rooted in earth and its textures.",
    intro: "A weaving collection rooted in earth and its textures.",
    facts: [["Domain", "Weaving"]],
    stages: Object.fromEntries(STAGES.map((s) => [s, todo(s)])),
  },
  {
    slug: "journey-to-the-moon-within",
    mode: "textile",
    category: "print-design",
    title: "Journey to the Moon Within",
    subtitle: "Print and Surface",
    year: "2025", // PLACEHOLDER — confirm year
    summary: "Astrotourism-inspired print and surface exploration.",
    intro: "An astrotourism-inspired exploration of print and surface.",
    facts: [["Domain", "Print Design"]],
    stages: Object.fromEntries(STAGES.map((s) => [s, todo(s)])),
  },
  {
    slug: "ganga",
    mode: "textile",
    category: "craft-and-research",
    title: "Ganga",
    subtitle: "A River Narrative",
    year: "2025", // PLACEHOLDER — confirm year
    summary: "A textile narrative of a river, its people and ongoing life.",
    intro: "A textile narrative of a river, its people and ongoing life.",
    facts: [["Domain", "Textile Narrative"]],
    stages: Object.fromEntries(STAGES.map((s) => [s, todo(s)])),
  },
  {
    slug: "saisei",
    mode: "textile",
    category: "surface-design",
    title: "Saisei",
    subtitle: "Rebirth / Regeneration",
    year: "2025", // PLACEHOLDER — confirm year
    summary: "A reversible Sashiko-inspired jacket that mends old Indian indigo fabrics into a second life.",
    intro:
      "Inspired by the Japanese philosophies of Boro and Sashiko, Saisei (再生) gives worn and discarded indigo fabrics a second life as a reversible jacket, where every patch and stitch carries memory, care and resilience.",
    facts: [
      ["Domain", "Upcycling / Textile Application"],
      ["Material", "Discarded indigo-printed fabrics, indigo khadi"],
      ["Technique", "Sashiko-inspired embroidery, patchwork"],
      ["Year", "2025"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> saisei), one description per page.
    pages: "saisei",
    pageAlts: [
      "Title page: Saisei, Rebirth / Regeneration. The model stands on a rocky shore wearing the patchwork indigo jacket over a striped outfit, beside the project's concept text and bands of Sashiko stitch pattern.",
      "Concept page: Saisei explained in three paragraphs, framed by bands of Sashiko stitch pattern.",
      "Inspiration board (Chakusō): Hikeshi Banten firefighter jackets, Angarkha-style jackets, Sashiko samples, Boro patchwork, upcycling, cotton and Indian indigo-printed textiles.",
      "Mood board (Fun'iki): a kintsugi-mended indigo bowl, layered indigo patchwork, indigo dyeing by hand, a map of Japan marking Tohoku, and Pantone swatches in pearl, navy and deep red. Words: worn yet strong, restorative, layered, meaningful, handcrafted.",
      "Final product: text describing the reversible jacket, beside a photo of the model wearing it by the sea.",
      "Two photos: the patchwork side of the jacket worn by the model looking over her shoulder, and the plain indigo khadi side seen from the back, with Sashiko embroidery and red trim at the neck.",
      "Three photos of the model by the sea: the patchwork side from the back, the indigo khadi side from the front, and the patchwork side from the front.",
    ],
  },

  // Fashion Communication — PLACEHOLDER projects, one per category. Replace with real work.
  ...[
    ["styling", "Styling project", "A styling story — add a one-line description."],
    ["photography", "Photography project", "A photography series — add a one-line description."],
    ["branding", "Branding project", "A brand identity — add a one-line description."],
    ["editorial-and-art-direction", "Editorial project", "An editorial and art direction piece — add a one-line description."],
  ].map(([category, title, summary]) => ({
    slug: `fashion-${category}`,
    mode: "fashion",
    category,
    title,
    subtitle: "Coming soon",
    year: "2026",
    summary,
    intro: summary,
    facts: [["Domain", modes.fashion.categories.find((c) => c.id === category).label]],
    stages: Object.fromEntries(STAGES.map((s) => [s, todo(s)])),
  })),
];

export { STAGES };

export const about = {
  heading: "The Designer in Transit",
  bio: [
    "I'm Kalyani Jakhete, a textile design student at NIFT Mumbai. I work at the intersection of craft, material research, travel and visual storytelling.",
    "My practice is shaped by journeys, people and places, often translating lived experiences into textiles, surfaces and forms.",
  ],
  philosophy: {
    // PLACEHOLDER — write in your own words
    quote: "Every journey leaves a thread behind; my work is learning to weave them together.",
    text: "Karwaan means a caravan — a group travelling together. I see each project the same way: makers, materials, places and stories moving forward side by side.",
  },
};

export const projectsFor = (mode) => projects.filter((p) => p.mode === mode);
export const categoryLabel = (mode, id) => modes[mode].categories.find((c) => c.id === id)?.label ?? "";

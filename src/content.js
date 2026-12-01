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
    slug: "gulmohar",
    mode: "textile",
    category: "print-design",
    title: "Gulmohar",
    subtitle: "Print Design",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "A hand-drawn print collection in memory of a childhood corner beneath two Gulmohar trees.",
    intro:
      "Inspired by a peaceful corner of a childhood farmhouse, where a small Ganesh temple stood between two big Gulmohar trees and a swing hung nearby. The place was lost to road widening, but it lives on in these prints.",
    facts: [
      ["Domain", "Print Design"],
      ["Collection", "2 feature prints, 4 coordinates"],
      ["Motifs", "Gulmohar flowers and leaves, Asian Paradise Flycatcher, temple doorway"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> gulmohar), one description per page.
    pages: "gulmohar",
    pageAlts: [
      "Title page: the Gulmohar logo in Hindi lettering topped with leaves, above a short text about the childhood place that inspired the print.",
      "Mood board titled Gulmohar, The Lost Heaven: Gulmohar flowers, trees and leaves, two white long-tailed birds in flight, a carved wooden door in a stone doorway, a cloudy sky, and ten colour swatches in oranges, reds, greens, blues and black.",
      "Motifs page: hand-drawn Gulmohar flowers and petals in red, orange, yellow and speckled pink, with notes on the dark orange and yellow-orange varieties.",
      "Motifs page: hand-drawn star-shaped, bud and stamen motifs, a blue contour-line texture, a green doorway texture, a leaf sprig and flowering Gulmohar branches.",
      "Motifs page: two hand-drawn Asian Paradise Flycatchers with spread wings, long tail feathers and blue-black heads, one from the side and one with both wings open.",
      "Feature Print 1, Bachpan: red, orange, yellow and speckled pink Gulmohar flowers over swirling contour lines on pale blue, with seven Pantone swatches.",
      "Feature Print 2, Khwabgah: white flycatchers and pale doorway shapes among orange Gulmohar branches on soft blue-green, with seven Pantone swatches.",
      "Coordinates 1 and 2. Vilay: flycatchers over ochre and blue contour-line shapes on white. Indrataar: speckled pink petals and orange stamens floating over pale blue contour lines. Each has five Pantone swatches.",
      "Coordinates 3 and 4. Hariyali: green leaf sprigs scattered on pale grey-green. Vismriti: flycatchers, green doorway shapes and orange Gulmohar branches on light blue. Each has five Pantone swatches.",
      "Collection at a glance: all six Gulmohar prints shown together.",
      "Colour variations: panels of the prints recoloured in purple, green and yellow, lilac and blue, and magenta and mint.",
      "Photos of book sleeves, bookmarks and fabric accessories made with the Gulmohar prints, styled with a woven basket, a mug and a potted plant, and held by a model in a cream knit sweater.",
      "Mock-ups of the prints on bed linen, a handbag and lifestyle accessories, a second handbag with flycatchers, headphones and a cylindrical speaker.",
      "Mock-ups of the prints on a purple clutch, a suitcase, a swimsuit, a long dress and a neck scarf.",
    ],
  },
  {
    slug: "quiet-fields",
    mode: "textile",
    category: "print-design",
    title: "Quiet Fields",
    subtitle: "Wallpaper Design",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "A hand-drawn wallpaper collection inspired by India's golden fields, floating markets and quiet waters.",
    intro:
      "Quiet Fields turns the natural patterns of Indian farming into wallpapers. From golden wheat fields to the floating markets of Dal Lake and the backwaters of Kerala, the collection brings the harmony and understated beauty of rural landscapes indoors.",
    facts: [
      ["Domain", "Wallpaper Design"],
      ["Theme", "Space of Joy: Everyday India"],
      ["Collection", "8 compositions"],
      ["Medium", "Hand-drawn motifs in pencil, watercolour and other media"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> quiet-fields), one description per page.
    pages: "quiet-fields",
    pageAlts: [
      "Title page: Quiet Fields. A wooden boat carrying pink lotuses floats among lily pads on misty blue-green water, beside a short introduction.",
      "Concept page: Quiet Fields explained in three paragraphs, with painted green stems along both sides.",
      "Inspiration board: a farmer in a mustard field, boats gathered on a lake, wheat fields, a tea plantation, a lily pond and terraced hillsides.",
      "Floating Fields (Tarangbhumi) mood board: boats seen from above, lily pads, field and water textures, and eight Pantone swatches in greens, pale blue, rust and soft pink, with text about floating bed farming.",
      "Floating Fields inspiration board: lotus gatherers, boats among water plants, Kerala houseboats, floating crop beds, a boat loaded with vegetables and a floating market, with text about Dal Lake.",
      "Fields of Gold (Swarnabhumi) mood board: mustard, wheat and grass fields, painted landscapes and flowers, and eight Pantone swatches in greens, yellows and browns, with text about wheat and mustard farming.",
      "Fields of Gold inspiration board: photos of mustard and wheat fields, rolling golden hills and a patchwork of crops from above, with mustard flowers and wheat stalks at the edges.",
      "Technique board: stitched blue fabric, beadwork, watercolour painting, black-and-white patterned stones, mixed-media art and a paper collage, with text about combining painting, embroidery and beads.",
      "Motif gallery: hand-drawn banana tree, lily pad, lotus, three wooden boats, water ripples and a row of wheat stalks.",
      "Motif gallery: hand-drawn coconut palm, mustard plant, lotuses, lotus leaf, houseboat on rippling water, birds in flight and two ladybugs.",
      "Motif gallery: a hand-painted thatched hut, golden hills and a wide band of wheat in yellow, orange and brown.",
      "Motif gallery: two hand-drawn long-tailed birds in flight on either side of a painted leafy tree.",
      "Motif gallery: painted water with lily pads, a blue-grey cloud texture, wavy lines in pink, orange and yellow, a clump of wheat and two palm trees.",
      "Composition 1, Amber Meadows: golden wheat stalks and three flying ladybugs against a pale blue sky, with gold speckles along the ground.",
      "Composition 2, Amber Meadows: ladybugs among tall wheat in front of a golden field with thatched huts, trees and birds in the sky.",
      "Mock-ups of the Amber Meadows designs: wheat and ladybugs on a bedroom wall, and the village scene in a carved wooden frame above a daybed.",
      "Mock-up of wheat and ladybugs on two wall panels in a sitting room with a woven ceiling, wooden furniture and a red rug.",
      "Composition 3, Safar-e-Dal: colourful wooden boats, some loaded with produce, crossing over one another on deep blue-green water.",
      "Mock-ups of Safar-e-Dal: a large panel above a red patterned sofa in a room with weathered walls, and a panel above a bamboo bed.",
      "Composition 4, Songs of the Shikara (Seamless 1): brown, blue and green wooden boats scattered over pale blue watercolour water.",
      "Songs of the Shikara shown as a full-page repeating pattern of boats on pale blue watercolour water.",
      "Mock-ups of Songs of the Shikara: four high wall panels in a stone and timber living room, and a full wall behind a grey sofa.",
      "Composition 5, Kamal Sarovar (Seamless 2): a single boat carrying lotuses among lily pads and pink lotuses, in three versions on dark, light and deep blue water.",
      "Mock-ups of Kamal Sarovar: a three-part panel above a stone fireplace, and a dark blue feature wall behind a daybed.",
      "Composition 6, Hope of the Blue: large lily pads and pink lotuses with ripples on deep blue-green water.",
      "Mock-ups of Hope of the Blue: a tall feature wall in a double-height sitting room, and a wall around a window with a wooden bench below.",
      "Composition 7, Land of Ripples: coconut palms and banana trees around a lotus-filled backwater with a houseboat, and two long-tailed birds in a pale green sky.",
      "Mock-up of Land of Ripples: a gold-framed panel on a dark wood wall behind a green velvet sofa, with white orchids on either side.",
      "Composition 8, Kamalvrind: tall pink lotuses and green-brown lotus leaves rising from layered blue water against a pale background.",
      "Mock-up of Kamalvrind: a wood-framed panel behind a cream daybed, with a lit floor lamp on each side and a terracotta tiled floor.",
      "Collection at a glance: all eight Quiet Fields wallpaper designs shown together.",
    ],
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

// All site copy lives here. Edit this file to change text, projects or links.
// Entries marked PLACEHOLDER are stand-ins — replace them with real details.

import gulmoharCover from "./assets/projects/gulmohar/cover.webp";
import quietFieldsCover from "./assets/projects/quiet-fields/cover.webp";
import saiseiCover from "./assets/projects/saisei/cover.webp";
import jhappiCover from "./assets/projects/jhappi/cover.webp";
import agninidraCover from "./assets/projects/agninidra/cover.webp";
import fromWasteToWorthCover from "./assets/projects/from-waste-to-worth/cover.webp";
import enoughCover from "./assets/projects/enough/cover.webp";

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
  // The Contact page shows each handle as a link. With footer: false, it isn't in the footer.
  socials: [
    { label: "Instagram", handle: "@kalyani_jakhete", href: "https://www.instagram.com/kalyani_jakhete/" },
    { label: "LinkedIn", handle: "View profile", href: "https://www.linkedin.com/in/kalyani-jakhete-a1098a259", footer: false },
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

// Real projects only. A head with no projects shows "Projects coming soon."
// Each project's card on the Work page (the design system's CoverCard) shows its "cover" image, with a
// panel in the bottom-left corner holding the title, year and "short", a brief version of the summary.
// "coverPosition" picks which part of the image shows when it's cropped (default "center"). A project
// without a cover gets a plain text card.
// A project with "pages" shows its PDF pages. Without it, add "stages": { Concept: "…", Research: "…", … }
// with text for each stage above.
export const projects = [
  {
    slug: "gulmohar",
    mode: "textile",
    category: "print-design",
    title: "Gulmohar",
    subtitle: "Print Design",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "A hand-drawn print collection in memory of a childhood corner beneath two Gulmohar trees.",
    cover: gulmoharCover, // one of the collection's prints
    short: "Hand-drawn prints from a childhood corner beneath two Gulmohar trees.",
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
    cover: quietFieldsCover, // the collection's lotus boat painting, turned on its side
    coverPosition: "center 72%", // shows the boat above the panel
    short: "Wallpapers inspired by India's golden fields and quiet waters.",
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
    slug: "saisei",
    mode: "textile",
    category: "surface-design",
    title: "Saisei",
    subtitle: "Rebirth / Regeneration",
    year: "2025", // PLACEHOLDER — confirm year
    summary: "A reversible Sashiko-inspired jacket that mends old Indian indigo fabrics into a second life.",
    cover: saiseiCover, // the three photos of the jacket by the sea
    coverPosition: "center 30%", // keeps the faces in view
    short: "A reversible jacket that mends old indigo fabrics into a second life.",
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
  {
    slug: "jhappi",
    mode: "textile",
    category: "surface-design",
    title: "Jhappi",
    subtitle: "Fabric Manipulation",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "Breathable, block-printed cotton petwear, with matching pieces for pets and their people.",
    cover: jhappiCover, // the three photos of the Dalmatians in the final products
    coverPosition: "center 25%", // keeps the dogs' faces in view
    short: "Block-printed cotton petwear, with matching pieces for pets and their people.",
    intro:
      "Jhappi captures the warm, heartfelt welcome pets give us when we come home. This comfort-focused petwear brand uses pure cotton and handcrafted Indian textiles to suit India's hot climate, with coordinated pieces for pets and their people. It was created in memory of the designer's own pets, who modelled the collection.",
    facts: [
      ["Domain", "Fabric Manipulation"],
      ["Products", "Petwear and matching pieces for people"],
      ["Material", "Pure cotton, handcrafted Indian textiles"],
      ["Technique", "Block printing"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> jhappi), one description per page.
    pages: "jhappi",
    pageAlts: [
      "Title page: the Jhappi logo in coral with the line “for the ones who wait for you..”, above text about the project, framed by pink borders of cherries.",
      "Mood board: two dogs greeting a newborn baby, two paws resting in a person's hand, people hugging and holding dogs, and soft folds of golden-beige fabric, above a short text about the project.",
      "Inspiration board: block-printed fabrics and cushions, printing blocks, a hand block printing fabric, blue checked fabric, summer sunlight, a hand resting on a dog, a dog in a green coat, a person and dog in matching red checks, cream fabric, and an illustration of a child hugging a dog and a cat.",
      "Colour board: five Pantone colours in red, golden tan, peach, sage green and blue, surrounded by photos of block-printed fabrics and hands block printing.",
      "Final products: three photos of Dalmatians in block-printed petwear with ruffles and bows. In the middle photo, a person sits between two dogs with their back to the camera, wearing a large red-and-cream printed hair bow that matches one dog's collar. Text below says the project was made in memory of the designer's pets.",
      "Five photos of Dalmatians in yellow, red and turquoise block-printed headscarves, neckwear and ruffled outfits, with people petting and playing with them. One person wears a matching red and yellow printed headscarf, and another wears a red-and-cream printed hair bow.",
    ],
  },
  {
    slug: "agninidra",
    mode: "textile",
    category: "weave-design",
    title: "Agninidra",
    subtitle: "Weave Design",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "Handwoven swatches that follow a volcano from silent pressure to fire, cooled ash and new life.",
    cover: agninidraCover, // the experimental swatch beside the armchair mockup upholstered in it
    short: "Handwoven swatches that follow a volcano from fire to new life.",
    intro:
      "Agninidra (अग्निनिद्रा), the slumber of fire, follows a volcano as pressure gathers in silence, bursts into fire and settles into warm earth. Its woven swatches echo that rhythm of tension, release and quiet becoming, as new life slowly unfolds from the cooled ash.",
    facts: [
      ["Domain", "Weave Design"],
      ["Collection", "8 swatches, 6 × 6 inches each"],
      ["Weaves", "Plain, herringbone, honeycomb, basket, sateen, twill and experimental"],
      ["Material", "Cotton and acrylic yarns"],
      ["Loom", "Ashford desktop loom"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> agninidra), one description per page.
    pages: "agninidra",
    pageAlts: [
      "Title page: Agninidrā, The Slumber of Fire, with the title in bold red Hindi lettering above a short text about a volcano's journey.",
      "Mood board on dark blue: glowing lava, cracked volcanic rock, plants growing from it, dark woven textiles, hanging dyed yarns, and six colour swatches in black, red, orange, yellow, beige and grey-purple.",
      "Experimental swatch: textured bands of maroon, yellow, orange, brown and pale blue-green, with six colour swatches and a photo of lava meeting the sea. Shown on an armchair, high-top shoes and a rug.",
      "Plain weave: a checked swatch in red, orange, blue, yellow, maroon and black, with six colour swatches, a lava photo, a weave diagram and technical details. Shown on a handbag and a corset top.",
      "Herringbone weave: bands of red, yellow, black and white with a zigzag texture, with six colour swatches, a photo of lava meeting the sea, a weave diagram and technical details. Shown on a backpack, a throw and ankle boots.",
      "Regular honeycomb: bands of red, black, yellow and white with a raised texture, with six colour swatches, a photo of volcanic textures, a weave diagram and technical details. Shown on heeled shoes and a scarf worn by a model.",
      "Basket weave: bands of yellow, orange, blue, purple and deep red, with six colour swatches, a photo of a plant growing from volcanic rock, a weave diagram and technical details. Shown on loafers and a round pouffe.",
      "Sateen weave: smooth and braided bands of yellow, black, orange and beige, with four colour swatches, a photo of a golden lava flow, a weave diagram and technical details. Shown on slingback heels and a denim jacket worn by a model.",
      "Second swatch titled Regular honeycomb: cream bands with yellow and black lines, a multicoloured patterned band and thick braided beige rows, with four colour swatches, a photo of sunrise or sunset over rock, a weave diagram and technical details. Shown on a wall hanging and a pet bed with a sleeping cat.",
      "Twill weave variation: bands of brown, yellow and white around a pale diamond-patterned centre, with four colour swatches, a photo of orange flowers against a black-and-white background, a weave diagram and technical details. Shown on two cushions.",
    ],
  },
  {
    slug: "from-waste-to-worth",
    mode: "textile",
    category: "craft-and-research",
    title: "From Waste to Worth",
    subtitle: "Research",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "Turning discarded tendu leaves from Solapur's beedi industry into natural dye, eco-prints and a biodegradable bowl.",
    cover: fromWasteToWorthCover, // the eco-printed pouches, on the project's cream
    short: "Turning discarded beedi leaves into natural dye, eco-prints and a leaf bowl.",
    intro:
      "Solapur's beedi industry discards large amounts of tendu leaf every year. This research project explores how that waste can become a resource: first as a natural dye and eco-prints for textiles, and then, once the dye has been extracted, as a biodegradable leaf bowl.",
    facts: [
      ["Domain", "Research"],
      ["Material", "Discarded tendu (beedi) leaves"],
      ["Fabrics", "Cotton, cotton-silk, silk and linen"],
      ["Techniques", "Natural dyeing, eco-printing, leaf moulding"],
      ["Outcomes", "Natural dye shade card, eco-prints and a leaf bowl"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> from-waste-to-worth), one description per page.
    pages: "from-waste-to-worth",
    pageAlts: [
      "Title page: From Waste to Worth, Transforming Tendu Leaf Waste into Natural Dyes and Sustainable Products. Above the title, a green logo shows an open hand below a leaf-shaped outline. The project's author and guides are credited below.",
      "The Hidden Waste in a Major Industry: facts about Solapur's beedi industry on the left, and estimates of its yearly leaf waste on the right, ending with the question “Can this become a resource?”",
      "Our Idea, Turning Waste into Opportunity: possible uses for beedi leaf waste and the project's goals, with a line drawing of hands working with leaves in the bottom right corner.",
      "Why Natural Dyes? A three-step diagram joined by a dotted path: the current system of synthetic dyes, the shift to plant-based alternatives, and the opportunity in beedi leaf waste.",
      "Our Experimental Approach: the steps, a table of the three dye treatments, and the fabrics tested. Five photos show leaves being cut, solutions in a hot water bath, fabric in a dye bath, three flasks of dark and amber liquid, and the leftover leaves.",
      "Tonal Variations: a table of 12 dye trials on cotton and silk, with and without alum. Each has notes and a fabric photo, in shades from olive green, beige and pale pink to almost colourless.",
      "Key Observations: a list of five findings on the left, and the result on the right, that beedi leaves produced light to moderate natural shades.",
      "Preparation of Shade Card Using Beedi Leaves: an introduction, a list of experimental details, the weight of leaves needed for each concentration, and the objective.",
      "Observation and Process Modification: how acid was used to neutralise the alkaline dye bath, with the steps on the left and the final results on the right.",
      "Final Shade Card: framed fabric swatches in soft beige, pink and peach. Cotton, cotton-silk and silk each have six, from 0.5% to 5%, and linen has two, at 4% and 5%.",
      "Eco-Printing Innovation: a five-part fan diagram of the process, from preparing the fabric to revealing the print, around two eco-printed pouches with buttons. Four photos show mordanting, placing the leaves, rolling the fabric and steaming.",
      "Zero-Waste Product, Beedi Leaf Bowl: a five-part fan diagram with line drawings, from collecting the used leaves to removing the bowl from its mould, around a photo of the finished brown leaf bowl.",
      "Sustainability Impact: instead of waste, disposal and pollution, the project proposes a path from waste to dye, design, product and value. A box below lists five impacts.",
      "Future Scope: a diagram linking “What can be done next?” to five ideas, beside the words “A local sustainable innovation model”.",
      "Conclusion: beedi leaf waste as a regenerative material resource, with a box listing the three outcomes: a natural textile dye, botanical surface designs and a biodegradable functional product. It ends with “Thank you!”",
    ],
  },
  {
    slug: "enough",
    mode: "fashion",
    category: "styling",
    title: "Enough",
    subtitle: "Styling project",
    year: "2026", // PLACEHOLDER — confirm year
    summary: "A styling and photography project about women who are done shrinking to fit others' comfort.",
    cover: enoughCover, // the cover portrait: closed eyes painted red, and a red bindi
    short: "Five looks about women who are done shrinking to fit others' comfort.",
    intro:
      "Enough (पर्याप्तम्) is about the woman who steps out every day into judgement: her clothes questioned, her body objectified, her freedom policed. Now she's done adjusting and done explaining. A voice, a protest, a reclamation: she is herself, and that is enough.",
    facts: [
      ["Domain", "Styling"],
      ["Looks", "5 looks, styled with white and cream saris, jasmine and red-painted hands"],
      ["Photography", "Kalyani Jakhete"],
      ["Lighting", "Aniket Upsham (lighting and assistance)"],
      ["Year", "2026"], // PLACEHOLDER — confirm year
    ],
    // Scrolling pages made from the project PDF (npm run pages -- <pdf> enough), one description per page.
    pages: "enough",
    pageAlts: [
      "Cover: a black-and-white close-up of a woman with her eyes closed and her eyelids painted red, a red bindi and a jasmine garland, with the title Enough! by Kalyani Jakhete in red.",
      "Mood board: the title Enough with पर्याप्तम् in Hindi and the lines “She's done shrinking to fit your comfort. Not your object. Not your opinion. She is hers, and that is enough!”, among photos labelled Empowerment, Freedom, Self-Assertion, Liberation, Vulnerability and Identity: watchful eyes, a woman dancing in white, a blurred face among red flowers, cupped hands holding a flower, a woman in orange in a sunlit room, a gull in flight, a close-up of an eye, a face wrapped in red cloth and a woman in red bridal jewellery.",
      "Story board: a collage of mostly black-and-white and red images, including eyes, faces in shadow, a woman with very long braids, an eye inside a rose, a pattern of eyes with one pair in red, an exit sign in the dark, a woman in a red doorway, gulls in flight and a woman walking towards the sea.",
      "Style board: a collage of jasmine across a woman's eyes, a red bindi, red lace, pearls, white fabric, a white dove, red-painted hands and feet, a woman with a red-painted face and gold jewellery, and a woman sitting hunched over a large red eye.",
      "Concept page: the concept text on the left, and on the right a black-and-white photo of a hand painted red gripping a metal grille with a heart-shaped curl, a jasmine bracelet on the wrist.",
      "Look 1: five photos of a model in a cream sari draped as a halter top, with a gold border, jasmine garlands across the body and down the back, and red-painted hands, posed by a carved wooden door at night.",
      "Look 2: five photos of a model with short grey hair, in a white sari with a pink and gold border, an olive green blouse, a pearl necklace, jasmine armbands and red-painted hands, sitting and standing on stone steps.",
      "Look 3: four photos of a model in a cream sari with a gold border and jasmine garlands. Two are black-and-white close-ups where only the red bindi and red eye make-up are in colour. In the largest, she sits in a carved wooden doorway.",
      "Look 4: the model in a white sari with jasmine armbands and red-painted hands, standing in a carved doorway and reflected in water below. Two group photos show all five models together in their white and cream saris in front of the doorway.",
      "Look 5: four photos of a model with short curly hair, in a white sari with a broad gold border, a gold blouse, a pearl necklace and a jasmine belt, looking out through a metal grille with red-painted hands, and standing in the carved doorway.",
      "Credits: a black-and-white photo of two hands painted red gripping a metal grille, with the photography and lighting credits and the line “Enough — a word, a fight, a freedom!”",
    ],
  },
];

export { STAGES };

// The About Me page, one paragraph per entry. \n starts a new line, and text between ** marks is bold.
export const about = [
  "Hello! I'm Kalyani,\na **Textile Design** student at NIFT Mumbai, a curious mind, an avid explorer and someone who finds joy in the little things.",
  "I'm the kind of person who notices interesting patterns on a building, gets fascinated by a local craft, takes far too many photographs and comes back from a trip with a head full of ideas. I love observing the world around me and collecting little bits of inspiration from the people I meet, places I visit and things I stumble upon.",
  "Design, for me, is all about exploring and experimenting. I enjoy getting my hands dirty, playing with materials, trying unfamiliar techniques and finding beauty in unexpected things. From natural dyes and material explorations to traditional crafts and innovative ways of making, I'm always curious to see where an idea might take me.",
  "Textiles are at the heart of what I do, but my interests often wander into research, photography, visual storytelling and everything in between. I love bringing these different experiences together and translating them into ideas, experiments and designs.",
  "I'm a little curious, endlessly fascinated by the world around me and always excited to see where the next idea takes me.",
];

export const projectsFor = (mode) => projects.filter((p) => p.mode === mode);
export const categoryLabel = (mode, id) => modes[mode].categories.find((c) => c.id === id)?.label ?? "";

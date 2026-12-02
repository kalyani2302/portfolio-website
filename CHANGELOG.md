# Karwaan Website Changelog

The portfolio website of Kalyani Jakhete, from the first build to now.

- **Work started:** 19 November 2026
- **Last updated:** 1 December 2026
- **Current version:** 0.1.0 (not yet published online)

Changes are listed in the order they were made, oldest first. Some early decisions were later replaced, and those entries say so.

## The site today

| Page | Address | What it shows |
| --- | --- | --- |
| Home | `/` | Karwaan logo, greeting and personal introduction, with the contact links and the flamingo set in painted water below |
| Textile Design | `/work/textile` | One project head at a time: Print Design, Surface Design, Weave Design, Craft and Research |
| Fashion Communication | `/work/fashion` | One project head at a time: Styling, Photography, Branding, Editorial and Art Direction (only Styling has a project so far) |
| Project | `/work/<segment>/<project>` | Project head bar, then the project's details or its scrolling PDF pages |
| About Me | `/about/me` | Kalyani's introduction, with a painted sky above and painted water below |
| CV | `/about/cv` | Kalyani's one-page CV, which can be enlarged |
| Contact | `/contact` | A flamingo's neck from the top of the page, then email, phone, Instagram and LinkedIn |
| Flamingo story | `/flamingo-story` | Drinking flamingo with its story starting at its beak, opened from the flamingo on Home |

The header has **Kalyani Jakhete** on the left, and **Home**, **Work** (Textile Design, Fashion Communication), **About** (About Me, CV) and **Contact** on the right. It stays on screen while scrolling. Phones use the same one-line layout, with slightly smaller text. The Karwaan logo appears only on the home page.

On Home, the footer has the email, phone and Instagram links, set in painted water. On About Me, it's just painted water, using a different painting. On every other page, the links sit below a trail of flamingo footprints, with the copyright line. Contact's footer has only the footprints and the copyright line.

The project head bar is fully persistent on the Work pages. On project pages it hides when you scroll down and returns when you scroll up.

## Change history

### 1. First build

- Built the site with React and Vite, using the Karwaan design system's tokens, fonts and components.
- Followed the design system's **Phase 1 (plain)** rules: no images, icons or decorative graphics.
- Created pages from the sitemap: Home, Work, individual projects, About and Contact, plus a "page not found" page.
- Added the site-wide **Textile Design / Fashion Communication** mode switch. *(Later moved, see 2.)*
- Set up the Textile categories: Print Design, Weaving and Jacquard, Craft and Research, Textile Applications. *(Later changed, see 19.)*
- Set up the Fashion categories: Styling, Photography, Branding, Editorial and Art Direction.
- Added first project entries: Ankur, Vasundhara, Journey to the Moon Within, Ganga and Sashiko Reversible Jacket, plus four Fashion placeholders.
- Gave project pages the sitemap's structure: Concept, Research, Process, Development, Final Outcome.
- Made the layout work on tablets and phones, with keyboard focus styles and a "Skip to content" link.
- Kept all site text in one editable file, `src/content.js`.

### 2. Modes moved to Work, new landing text

- Removed the mode switch from the header, so the modes exist only in the Work section.
- Home, About and Contact now always use the default background.
- Replaced the home introduction with Kalyani's four-paragraph text, beginning "I've flown across cities and places…".
- Replaced the home page's mode panels with plain Work, About and Contact links. *(Later removed, see 6.)*
- Changed the main button to "Follow my footprints". *(Later removed, see 6.)*

### 3. Single-file share copy

- Added `npm run build:share`, which packs the whole site into `share/Karwaan-preview.html`.
- The file can be sent to someone and opened with a double-click, with no hosting or internet needed.
- Moved the fonts into the source folder so they can be packed in.
- Left the Futura font files out of the share copy because they aren't licensed to pass on. Headings there use Futura if the viewer's computer has it, otherwise Jost.

### 4. Work chooser page with footsteps *(later removed, see 12)*

- Turned `/work` into an "Explore my work" page with two shaped options and a trail of footsteps.
- Gave each segment its own address: `/work/textile` and `/work/fashion`.
- Moved projects inside their segment, for example `/work/textile/ankur`.
- Added "Back to Textile Design" style links on project pages.

### 5. Footsteps recoloured *(later removed, see 12)*

- Changed the footsteps from soft pink to terracotta, matching the reference design.

### 6. Home page simplified

- Removed all Work references from Home: featured projects, navigation panels and the "Follow my footprints" button.
- Home now holds only the introduction and contact details. *(Contact details later removed, see 32.)*
- Added a shared contact list used by both Home and Contact.

### 7. Real contact details

- Email set to kalyanijakhete@gmail.com.
- Phone added: 7020852707, tappable on phones and dialling with the +91 country code.
- Instagram set to @kalyani_jakhete.
- LinkedIn shows "Coming soon" with no link until the profile exists. *(Link later added, see 56.)*
- The footer shows email, phone and Instagram.

### 8. Background colour

- Changed the main background to **#FFFDFA**.
- Changed the Textile Design pages to **#FFFDFA** as well, replacing the beige #FDF3E6.
- Fashion Communication pages keep their mint **#F3FDF7**.

### 9. Work dropdown in the header

- Added a dropdown under **Work** with Textile Design and Fashion Communication.
- Rebuilt the header inside the website, using the design system's styles, because its NavBar component has no dropdown support.
- Fixed a small alignment issue so all nav links sit on the same line.

### 10. Saisei project added from PDF

- Added the project **Saisei (再生), Rebirth / Regeneration**, replacing the "Sashiko Reversible Jacket" placeholder.
- Its 7 PDF pages now appear as a scrolling sequence at `/work/textile/saisei`.
- Pages are converted to fast-loading web images, so visitors don't download the 12.7 MB PDF. Lower pages load only as you scroll.
- Clicking or tapping a page opens a full-screen, high-resolution view.
- Added page descriptions and the PDF's text for screen readers.
- Added `npm run pages -- <file> <name>` so future PDF projects can be converted the same way.
- This is the site's first use of imagery (design system Phase 2).

### 11. Preview

- Opened the live preview in the Browser pane on request. No site changes.

### 12. Work landing page removed

- Removed the "Explore my work" page, along with its footsteps and shaped options.
- **Work** in the header is now only a menu leading to the two segments.
- The menu works by mouse hover, click, keyboard and touch, so phone visitors can use it too.
- Old `/work` links now go to Textile Design.
- Removed the "All work" link from the segment pages.

### 13. Header, footer and greeting

- Greeting changed to capitals: **HI, THIS IS**.
- Header name changed from "Karwaan" to **Kalyani Jakhete**.
- Footer name changed from "Karwaan" to **Kalyani Jakhete**. The "© 2026 Kalyani Jakhete" line stays.

### 14. Email links open a draft

- Email links and "Write to me" buttons now start a new email to Kalyani.
- On computers, a Gmail draft opens in a new tab. If the tab is blocked, the default mail app is used.
- On phones and tablets, the device's mail app opens.

### 15. About section split

- Added a dropdown under **About** with **About Me** and **CV**.
- Replaced the single About page with two pages: `/about/me` and `/about/cv`.
- About Me holds the bio and philosophy. *(Later replaced, see 60.)*
- The CV page is ready to show a PDF or image, with enlarging. The old typed placeholder CV was removed.
- Old `/about` links now go to About Me.
- The conversion command now accepts PNG, JPG and WebP as well as PDF.

### 16. Typography refinements

- Header name set to bold at 15px, the same size as the nav links.
- "HI, THIS IS" made smaller than the name: 32px against 64px on desktop, 24px against 44px on phones.

### 17. Persistent top nav

- The top nav now stays visible while scrolling on every page.
- A thin soft-pink line appears beneath it once the page is scrolled.
- Category links now stop just below the bar so headings aren't hidden. *(Those links were later replaced by the project head bar, see 20.)*

### 18. Changelog created

- Added this `CHANGELOG.md`, covering the work up to the persistent top nav.

### 19. Work page pilot

- Built a standalone pilot of a new Work page from Kalyani's sketch, without changing the main site.
- Put the four project heads in one persistent bar, showing only the selected head's projects as full-width cards.
- Tried a small list of project names under the bar, then removed it so the cards sit directly below the bar.
- Changed the Textile heads to **Print Design, Surface Design, Weave Design, Craft and Research**.
- Moved Vasundhara to Weave Design and Saisei to Surface Design. Ankur and Ganga stay in Craft and Research, and Journey to the Moon Within stays in Print Design.

### 20. New Work page on the main site

- Rebuilt the Textile Design and Fashion Communication pages to match the approved pilot.
- The Textile / Fashion switch sits at the top, with the project head bar pinned under the main nav.
- Only the selected head's projects show, as full-width cards that open their project pages.
- Each head has its own link, for example `/work/textile?head=weave-design`.
- The site remembers the last head chosen in each segment during a visit.
- Project back links now return to the right head, for example "Back to Surface Design".
- On phones, the head bar scrolls sideways and keeps the selected head in view.

### 21. Project head bar on project pages

- Added the project head bar to all project pages, showing the heads of that project's own segment.
- The project's head is underlined in terracotta, and each head links to its projects on the Work page.
- The bar is semi-persistent: it slides away on scroll down and returns on any scroll up.
- It also returns when reached by keyboard and stays visible while focused.

### 22. Working folder cleanup

- Moved to the Trash: the Work page pilot, the old `dist/` build, `.DS_Store`, and the unused `tokens.json` and `index.d.ts` copies.
- Removed unused styles (`.muted`, `.split-head`, `.t-h3`) and unused content fields (`featured`, `school`, `number`, `word` and the mode intros).
- Kept the share file, the `reference/` images and the three unused font files.

### 23. Karwaan logo

- Added the Karwaan logo to the header, centred between the name and the nav links on desktop. *(Later moved to Home, see 33.)*
- Cropped the logo and made its background transparent so it works on both the main and mint backgrounds.
- The logo links to the home page. It is 56px tall on desktop and 40px on phones, and the header height is unchanged.
- On phones, the logo sits at the right of the top row, as Kalyani confirmed.

### 24. Gulmohar project added from PDF

- Added the project **Gulmohar**, with the subheading **Print Design**, under Print Design.
- Its 14 PDF pages appear as a scrolling sequence at `/work/textile/gulmohar`, in the same format as Saisei.
- Added page descriptions and the PDF's text for screen readers.
- The year (2026) is a placeholder until confirmed.

### 25. Quiet Fields project added from PDF

- Added the project **Quiet Fields**, with the subheading **Wallpaper Design**, under Print Design.
- Its 31 PDF pages appear as a scrolling sequence at `/work/textile/quiet-fields`, in the same format as Saisei and Gulmohar.
- Added page descriptions and the PDF's text for screen readers.
- The year (2026) is a placeholder until confirmed.

### 26. Watercolour on the home page

- Added Kalyani's pink and peach watercolour across the top quarter of the screen, on the home page only. *(Later extended, see 27.)*
- It fades smoothly into the background colour and scrolls away with the page.
- The header shows a matching piece that moves with the page, so there's no visible edge between them.

### 27. Watercolour extended

- The watercolour now stays at full strength down to the "Welcome to Karwaan" line, then fades out before the introduction's paragraphs. *(Later shortened, see 30.)*
- The fade follows that line's position on computers, tablets and phones, instead of being a quarter of the screen.

### 28. Project card fonts swapped

- On all Work page cards, the project name is now in Playfair italic and the subheading is in Futura.
- The subheading is now 12px, the same size as the year. The colours are unchanged.

### 29. Placeholder projects removed

- Removed all eight placeholder projects, along with their pages: Ankur, Vasundhara, Journey to the Moon Within, Ganga and the four Fashion Communication placeholders.
- The site now shows only the real projects: **Gulmohar** and **Quiet Fields** (Print Design) and **Saisei** (Surface Design).
- Sections without projects show "Projects coming soon." "Next project" links only move between the three real projects.

### 30. Watercolour shortened

- The watercolour now fades out by the "Welcome to Karwaan" line, instead of starting to fade there.
- It stays at full strength behind the header, then fades in the space above that line.
- Fixed a faint line under the header that could appear at some zoom levels.

### 31. Lotus painting below the footer

- Added the watercolour water and lotuses below the footer, across the full width of the page, on the home page only.
- Trimmed the empty space above the water and made the white background transparent, so it blends with the site's background.
- On phones, the painting is cropped from the left so the lotuses stay visible.

### 32. Contact details removed from Home

- Removed the "Let's connect" section from the home page, including its contact details and "Write to me" button.
- The footer now comes straight after the introduction. Its email, phone and Instagram links are unchanged, and so is the Contact page.

### 33. Logo moved to Home

- Removed the Karwaan logo from the header on every page. The name stays on the left and the links on the right.
- The logo now appears only once, above the "Welcome to Karwaan" line on the home page.
- It's larger than before: 96px tall on computers and tablets, and 72px on phones. The line and the watercolour's fade haven't moved.

### 34. Footer name removed, logo made smaller

- Removed the name "Kalyani Jakhete" from the left of the footer on every page. The "© 2026 Kalyani Jakhete" line stays.
- Made the home page logo slightly smaller: 80px tall on computers and tablets (was 96px), and 60px on phones (was 72px).

### 35. Logo smaller and closer to the welcome line

- Made the home page logo smaller again: 68px tall on computers and tablets (was 80px), and 52px on phones (was 60px).
- Halved the gap between the logo and the "Welcome to Karwaan" line: 12px on computers and tablets (was 24px), and 8px on phones (was 16px).

### 36. Home footer set in the water

- On the home page only, removed the footer's divider line and copyright line.
- Moved the email, phone and Instagram links into the painted water, to the left of the lotuses. On phones, the water continues below the lotuses and the links sit there.
- These links are charcoal on the home page, because terracotta is hard to read against the water.
- All other pages keep the same footer: divider line, terracotta links and copyright line. *(Divider line later replaced, see 54. About Me later changed, see 55.)*

### 37. Flamingo in the home footer

- Added a sleeping flamingo to the home page footer, standing in the water to the right of the lotuses.
- It wakes up when hovered over, tapped, or selected with the keyboard. Its feet stay in the same spot when the picture changes.
- When awake, it shows a thought bubble: "Curious why I'm here? I've got a story to tell!" The whole bubble links to a new page, `/flamingo-story`. *(Split into two bubbles, see 38.)*
- That page is a placeholder until the story is written.

### 38. Two flamingo bubbles

- The sleeping flamingo now always shows a thought bubble, "Curious why I'm here?", so people know to hover over it or tap it. Hovering over or tapping the bubble also wakes the flamingo.
- The awake flamingo has a speech bubble instead, "I've got a story to tell!", with a tail pointing to its beak. It links to `/flamingo-story`.
- The text in the bubbles isn't underlined. The speech bubble's text is terracotta to show that it's a link.

### 39. Home header line and dropdowns

- On the home page only, removed the line that appeared under the header when scrolling, as it cut through the watercolour. Content now fades out softly as it passes under the header.
- On the home page only, made the Work and About dropdowns see-through, so the watercolour shows behind them. A slight blur keeps them easy to read.

### 40. Bigger flamingos

- Made both flamingos about 12% bigger. Their feet still line up when they swap.
- On phones, added 24px above the water, so the flamingo and its bubbles stay clear of the last paragraph.

### 41. Flamingo bubble styling

- Made the speech bubble as rounded as the thought bubble, and moved its tail in slightly to meet the curved end.
- Changed the thought bubble's text, "Curious why I'm here?", from charcoal to soft pink, matching the bubble's outline.

### 42. Narrower flamingo bubbles

- Split the text in both bubbles over two lines, so they're narrower and stay in the corner beside the flamingo. The text size is unchanged, and the ends are still fully round.

### 43. Smaller phone introduction, bigger flamingos

- On phones only, made the home page introduction smaller: 15px (was 17px), with balanced line lengths. It's still 19px on computers and tablets.
- Made both flamingos 20% bigger on every screen size, and moved their feet slightly lower in the water to clear the lily pad. The bubbles are the same size and stay level with the awake flamingo's beak.
- Added space above the water so the flamingo and its bubbles stay clear of the introduction: 60px on phones (was 24px), and 40px on tablets and small windows (was none).

### 44. Agninidra project added from PDF

- Added the project **Agninidra**, with the subheading **Weave Design**. It's the first project under Weave Design.
- Its 10 PDF pages appear as a scrolling sequence at `/work/textile/agninidra`, in the same format as the other projects.
- Added page descriptions and the PDF's text for screen readers.
- The year (2026) is a placeholder until confirmed.

### 45. Jhappi project added from PDF

- Added the project **Jhappi**, with the subheading **Fabric Manipulation**, under Surface Design.
- Its 6 PDF pages appear as a scrolling sequence at `/work/textile/jhappi`, in the same format as the other projects.
- Added page descriptions and the PDF's text for screen readers.
- The year (2026) is a placeholder until confirmed.

### 46. One-line header on phones

- On phones, moved the Home, Work, About and Contact links to the right of the header, on the same line as the name, as on laptops.
- The header text and the gaps between links now scale with the screen so everything fits. The text is about 13px on most phones, and never smaller than 12px (was 15px). Larger screens are unchanged.
- The phone header is now 57px tall (was 89px). The watercolour and the project head bar have moved up to match.
- On phones, the Work and About menus now open towards the left, so they stay on screen.

### 47. Flamingo story page layout

- Laid out `/flamingo-story` from Kalyani's sketch, using the watercolour of the flamingo drinking. The flamingo runs off the left edge of the page.
- On laptops, the story starts under the beak and spreads out like a ripple: short lines, then long ones, then short again. The water and reflection fade out behind it so it's easy to read.
- On phones, tablets and windows under 1160px wide, the story sits below the flamingo and all the water below it stays visible.
- Trimmed the painting and made its white background transparent, so it blends with the site's background.
- Removed the visible title and "Back to Home" link, which aren't in the sketch. The title is still there for screen readers.
- The text is a placeholder until the story is added. *(Story added and layout changed, see 48.)*

### 48. Flamingo's story added

- Added Kalyani's story to `/flamingo-story`, replacing the placeholder text.
- Made the flamingo 40% smaller on every screen size.
- In landscape windows at least 521px wide, the tip of the beak is now 54% of the way down the screen, a little below the middle.
- The story now starts just under the beak on all screens at least 521px wide. On phones, only the greeting starts there, and the rest goes below the water.
- On screens at least 1280px wide, the story's text scales with its width, so the lines should break in the same places and keep the ripple shape. From 861px to 1279px, the lines widen from the beak but don't shorten again at the end. Narrower screens don't use the ripple shape.
- The water and reflection now fade out behind the story on every screen size.
- *(Layout, sizes and text colour later changed, see 49.)*

### 49. Story follows the flamingo's neck

- The story now starts where the neck leaves the body, then follows the neck and head down to the beak. The outline was traced from the painting, so it fits at any size. This replaces the ripple shape.
- Justified the text so it has a straight right edge. On phones, the paragraph beside the head isn't justified, because the space is too narrow and left wide gaps between words.
- On small screens, long words in that paragraph can split between lines. Short endings such as "Let's go!" stay together.
- Made the story text slightly smaller: 15–17px on screens at least 861px wide (was about 16–19px), and 14px on smaller screens (was 15px).
- Changed the story text to aqua blue (#177E89), a richer, darker version of the painted water. Its contrast with the background is 4.7:1, so it's easy to read.
- Made the flamingo 35% bigger on every screen size. On laptops, its beak is still 54% of the way down the screen. On smaller landscape screens, the beak can be lower so the flamingo fits below the header.
- Faded out the water to the right of the beak so it isn't behind the text. The ripple around the beak is still there.
- *(Text position, justification, colour and water later changed, see 50.)*

### 50. Story starts at the beak again

- The story now starts just under the tip of the beak and runs to the right of the water. Once the water ends, the lines start from the normal left edge. That edge lines up with the name in the header, except on very wide, short screens, where it lines up with the beak. This replaces the layout that followed the neck.
- Justified every paragraph on all screen sizes, including phones.
- Changed the story text to a deeper aqua (#0E5C6B, was #177E89). Its contrast with the background is now 7.5:1 (was 4.7:1).
- Brought back the water to the right of the beak, as the text now starts below it. The flamingo and text sizes haven't changed.
- *(Flamingo size and position, and text shape, later changed, see 51.)*

### 51. Story curves around the water

- Put "I'm a traveller." on its own line in larger Playfair Display. It uses semi-bold italic (600), the boldest Playfair on the site.
- On screens at least 521px wide, the flamingo now takes up 40% of the screen's width, from the left edge to the front of its head. This makes it bigger on laptops, but smaller on tablets and small windows. On phones, it's still about 59%.
- On the same screens, moved the flamingo up behind the header. On shorter screens, it moves up further and hides a little of its back, so there's more room for the story. The beak's position now depends on the screen's shape, instead of always being 54% of the way down on laptops.
- On this page, the header is see-through until the page is scrolled. On phones, the flamingo still starts below it. *(Header later changed, see 53.)*
- The story still starts at the beak, but its lines now follow the curve of the water, moving further left until they reach the normal left edge. The water fades out along the same curve.
- *("I'm a traveller." and paragraph spacing later changed, see 52.)*

### 52. Clearer story paragraphs

- "I'm a traveller." is now the same size as the rest of the story, in regular-weight Playfair italic instead of larger semi-bold italic. It's still on its own line.
- Added a full line of space between paragraphs, so each one stands apart: about 24–27px on screens at least 861px wide, and 22px on smaller screens (was 8px).
- On screens at least 861px wide, "you at the next stop!" stays together, so that paragraph doesn't end with just a word or two on its last line.

### 53. Story page header matches Home

- On `/flamingo-story`, the header now works like the one on Home. Removed the line that appeared under it when scrolling.
- The flamingo now stays visible through the header as the page scrolls, instead of being cut off by a solid band. The story's text fades out softly as it passes under the header.
- The Work and About dropdowns on this page are see-through with a slight blur, as on Home.
- On this page and Home, fixed a thin sliver of text that could show along the top edge of the screen at some zoom levels.

### 54. Flamingo footprint divider

- Replaced the line above the footer with a trail of watercolour flamingo footprints, on every page except Home. Home's footer is unchanged. *(About Me later changed, see 55.)*
- Removed the image's cream background. The footprints are slightly see-through, so each page's own background colour shows through.
- The trail is as wide as the old line. It shows 15 footprints on laptops, 10 on screens up to 960px wide and 7 on phones, so they don't get tiny. None are cut off. *(Sizes later changed, see 59.)*

### 55. About Me footer set in water

- Gave About Me a footer like Home's, using a new painting with lotuses at both ends. The contact links are set in the water, and there's no divider or copyright line. The flamingo stays only on Home.
- The links are centred in the clear water between the lotuses. They're charcoal, as on Home.
- Removed the painting's white background and trimmed the thin ends of the water, so it runs from edge to edge.
- On screens up to 720px wide, the larger lotus and its bud are on top. A second stretch of the same water below holds the links.
- Added 40px between the philosophy section and the footer, so the flower bud has some space above it.
- *(Links, philosophy section and phone layout later removed, see 60.)*

### 56. LinkedIn link

- On the Contact page, replaced LinkedIn's "Coming soon" with a "View profile" link, in the same style as the other contact details. It opens Kalyani's LinkedIn profile in a new tab.
- The footer links are unchanged: email, phone and Instagram. *(Later removed from Contact, see 58.)*

### 57. Shorter Contact heading

- Removed "or just say hi" from the Contact page heading, which is now just "Let's connect".

### 58. Contact footer without links

- Removed the email, phone and Instagram links from the Contact page's footer, as the page already lists them. The footprints and copyright line stay. Other pages' footers are unchanged.

### 59. Smaller footprint divider

- Made the footprints in the footer divider smaller on every page that has them. The trail is still as wide as the page content, so it now has more footprints. None are cut off.
- Laptops and desktops show 19 footprints (was 15), each about 20% smaller. Screens from 481px to 960px wide show 13 (was 10, or 7 up to 640px). Phones up to 480px wide show 10 (was 7), each about 30% smaller.
- Extended the image by repeating its first four footprints at the end, with the same spacing.

### 60. About Me reworked

- Replaced the old bio with Kalyani's new five-paragraph introduction. It comes straight after the small "About Me" label.
- Removed the "The Designer in Transit" heading and the green philosophy section. The "About Me" label looks the same, but it's now the page's main heading for screen readers and search engines.
- Removed the contact links from the footer. The lotus water stays. On screens up to 720px wide, it no longer has the second stretch of water that held the links.
- *(Text layout later changed, see 61.)*

### 61. About Me centred, with a flying flamingo

- Centred everything on About Me.
- Added a watercolour of a flying flamingo above the "About Me" label, like the logo above "Welcome to Karwaan" on Home. It's 380px wide, or 74% of the content width on phones. Its white background is removed.
- All the text is now 16px. The first paragraph was slightly larger.
- Added a line break after "Hello! I'm Kalyani," and made "Textile Design" bold at the same size.
- Reduced the space above and below the content to make room for the flamingo.
- *(Flamingo and the space above the label later replaced, see 62.)*

### 62. About Me sky

- Removed the flying flamingo from About Me, along with its image file.
- Added a watercolour sky at the top of the page, set up exactly like the one on Home. It's at full strength behind the header, then fades out by the "About Me" label. The label is at the same height as "Welcome to Karwaan" on Home. *(Label later made bigger, see 63.)*
- The header now works like Home's too. There's no line under it when scrolling, the sky shows through it, and the text fades out softly beneath it. The Work and About dropdowns are see-through with a slight blur.

### 63. Bigger About Me label

- Made the "About Me" label at the top of the page 10px bigger (22px, was 12px) and bold.
- Reduced the space above it by 12px, so the bottom of the label still lines up with the end of the sky. The sky hasn't changed.

### 64. From Waste to Worth project

- Added **From Waste to Worth** (Research), the first project under **Craft and Research**, with its own page made from the 15-page project PDF.
- The introduction, project details and page descriptions are based on the PDF. The year (2026) is a placeholder.
- Corrected the text extracted for screen readers, so the tables, diagrams and curved text match the PDF and read in the right order.
- "Next project" now goes from Agninidra to From Waste to Worth, and then to Gulmohar.

### 65. Gulmohar card image

- The Gulmohar card on the Work page now shows one of the collection's prints behind its text. The image is blurred, with a soft 70% layer of the page colour over it, so the text stays easy to read.
- On cards with an image, the "Print Design" subheading is a deeper terracotta, as the usual one is too faint against the image. It has a contrast of at least 4.8:1, and the other text at least 9:1.
- Other projects can have a card image too, by adding a "cover" image in `src/content.js`.
- *(Layer later made 75%, see 68.)*

### 66. Contact details in two columns

- On the Contact page, arranged email, phone, Instagram and LinkedIn in two columns across the page, with each label above its link. This fills the empty space on the right. Phones keep a single column, as two columns would break the email address across lines.
- Removed the line above the contact details.
- Removed the "Write to me" button, as the email link does the same job.
- Added a closing line below the contact details: "If my journey spoke to you, let's connect." It's in the same style as the line under the heading.

### 67. Contact flamingo

- Added a watercolour flamingo neck to the top of the Contact page. It comes down from the top edge, and its beak ends just above the middle of "connect" in "Let's connect". Removed the image's white background and the strip of water below the beak.
- The beak tip is 8px above the word on laptops and tablets, and about 5px above it on phones. It stays over the middle of the word at every screen width. The flamingo is 200px wide on laptops and tablets, and 140px on phones.
- Moved the heading down to make room for the neck.
- The header now works like Home's on this page. There's no line under it when scrolling, the flamingo shows through it, and the Work and About dropdowns are see-through.

### 68. Quiet Fields card image

- The Quiet Fields card on the Work page now shows the collection's painting of a boat among lotuses, blurred behind its text, like the Gulmohar card.
- This painting is darker, so the layer of page colour over card images is now 75% (was 70%) on every card with an image. The subheading has a contrast of at least 4.6:1, and the other text at least 8.8:1.
- *(Blur and layer later changed, see 69.)*

### 69. Card images shown more clearly

- Card images on the Work page are no longer blurred, so more of each design shows.
- The layer of page colour over them is now 60% (was 75%). That's as light as it can go while the text stays readable over the busiest parts of the Gulmohar and Quiet Fields images, with a contrast of at least 5.4:1.
- On these cards, the subheading is now charcoal like the rest of the text, as terracotta was too faint against the sharper images.
- Hovering over a card with an image, or selecting it with the keyboard, fades the layer away and zooms in slightly, so the whole design is visible. The year and description fade out, and the title moves up into the top-left corner on a small white see-through label, where the subheading turns terracotta. On the label, the title has a contrast of at least 9.7:1 and the subheading at least 5.1:1.
- Touch screens have no hover, so on phones and tablets the card stays as it is until it's tapped. If motion is turned off on the device, the zoom and the title's movement are skipped.
- *(Replaced by a corner panel, see 70.)*

### 70. Card images with a corner panel

- Cards with an image now show the whole design, with no layer over it. The title, subheading, year and a short description sit on a panel in the bottom-left corner instead. The panel is a see-through layer of the page colour (82%) that blurs the image just behind it, so the text is easy to read: at least 9.6:1 contrast for the title and text, and 5.1:1 for the terracotta subheading.
- Added a short description for each card, as the full summaries were too long for the panel: "Hand-drawn prints from a childhood corner beneath two Gulmohar trees." and "Wallpapers inspired by India's golden fields and quiet waters." They're the "short" entries in `src/content.js`. Cards without one use the full summary.
- Turned the Quiet Fields card image on its side, so the boat lies across the card and is fully visible above the panel.
- Cards with an image are now 260–320px tall, depending on the screen width. On phones, the whole image shows at the top of the card, with the panel below it instead of over it, so the boat and the print aren't hidden.
- On hover or keyboard focus, the image zooms in slightly, the border turns terracotta and an arrow appears after the title. Hover now works with a mouse on every device, including touch-screen laptops and the preview browser, where it didn't before.
- *(Moved into the design system and used for every project, see 71.)*

### 71. Cover cards for every project, in the design system

- Every project's card on the Work page now shows a cover image with a panel in the bottom-left corner, like Gulmohar and Quiet Fields:
  - **Saisei:** the three photos of the reversible jacket by the sea.
  - **Jhappi:** the three photos of the Dalmatians in the final petwear.
  - **Agninidra:** the experimental woven swatch.
  - **From Waste to Worth:** the final natural dye shade card.
- Each image is cropped from the project's own PDF pages. On wide cards, the Saisei and Jhappi images keep the faces in view.
- Added a short description for each of these four cards, as the full summaries were too long for the panel. They're the "short" entries in `src/content.js`.
- On hover or keyboard focus, the project title now turns terracotta, as well as the zoom, border and arrow. Plain text cards without an image do the same.
- Made the panel slightly stronger, 85% (was 82%), so the terracotta title stays readable on hover over all six images: at least 3.1:1 contrast, which large text like this needs. The other text has at least 5.4:1.
- Added the card to the design system as **CoverCard**, with its styles in `src/design-system/bundle.css`. The Work page now uses it, and the card's old styles have been removed from `src/site.css`. Only the site's own copy of the design system has changed.
- A project without a cover image still gets a plain text card.

### 72. New card images for Agninidra and From Waste to Worth

- **Agninidra:** the card now shows the Experimental Swatch on the left and the armchair mockup upholstered in it on the right, on white (both from the Experimental Swatch page). The chair was lifted off the page without the sneakers mockup that overlaps its legs.
- **From Waste to Worth:** the card now shows the eco-printed pouches in the centre of the frame, on the project's cream background (from the Eco-printing page). The word "PROCESS" is printed over the pouches' tops on that page, so the top edge fades softly into the cream instead.
- Both images are laid out so the whole swatch, bag or pouches stay in view on wide cards and on phones. All the panel text stays readable over them, with the same contrast as the other cards.
- Removed the From Waste to Worth `coverPosition` setting, which the new image doesn't need.

### 73. Work cards look the same on laptops as on phones

- On every screen, each project card now looks like the phone version: the image across the top at a wide shape, with the title, subheading, year and short description in a panel below it. The panel no longer sits over the image on laptops.
- The cards are about phone width and sit side by side: three across on a laptop, two on a tablet, one on a phone.
- On hover the image still zooms gently, the border and title turn terracotta and the arrow appears.
- Plain text cards (for a project without a cover image) use the phone sizes on every screen too.
- The change is in the design system's CoverCard (`src/design-system/bundle.css`) and the card grid in `src/site.css`.

### 74. Enough project

- Added **Enough** (Styling project), the first Fashion Communication project, under **Styling**, with its own page made from the 11-page project PDF.
- Its card on the Work page is a cover card like the Textile Design ones. The image is cropped from the cover portrait, without the title printed on it: closed eyes painted red, a red bindi, and the hair and nose.
- The introduction, project details and page descriptions are based on the PDF. The year (2026) is a placeholder.
- Tidied the text extracted for screen readers, so it reads in the right order.
- "Next project" only moves between projects in the same mode. As Enough is the only Fashion Communication project so far, its page has no "Next project" yet.
- The details list the photography (Kalyani Jakhete) and lighting and assistance (Aniket Upsham) credits from the PDF.

### 75. CV added

- Added Kalyani's one-page CV to the CV page, replacing "My CV will be here soon". It can be clicked to enlarge, like the project pages.
- Rewrote the text extracted for screen readers in reading order, as the CV's two-column layout came out jumbled. The language levels, shown as dots on the CV, are included as numbers out of 5.

### 76. Project years confirmed

- Set each project's year, replacing the placeholders: Gulmohar 2024, Quiet Fields 2025, Agninidra 2025, From Waste to Worth 2025, Enough 2025, Jhappi 2026 and Saisei 2026 (was 2025). The years show on the Work page cards, in each project's details and on "Next project" links.

### 77. "My resume" heading on the CV page

- Replaced the small "CV" label and the large "Curriculum vitae" heading with one heading, "My resume", in the same larger, bold label style as "About me", centred above the resume.
- The header menu still says "CV".

## Still to do

**Content from Kalyani**
- [ ] Confirm the title of `/flamingo-story` ("Why the flamingo?"), which is only there for screen readers.
- [ ] Add Fashion Communication projects for Photography, Branding, and Editorial and Art Direction (Styling has Enough).
- [ ] Confirm that +91 is the right country code for the phone number.

**Design**

**Before publishing**
- [ ] Replace the Futura font files with a licensed web version, or remove them so Jost takes over.
- [ ] Set up the host to send every page address to `index.html`.
- [ ] Review the security warnings reported by `npm install`.
- [ ] Update the design system if #FFFDFA should become its official background. It still lists #FDF3E6.
- [ ] Add the logo to the design system, which still has no logo file.
- [ ] Decide whether to remove the unused font files (Playfair Display 500 and 600, Glacial Indifference Italic).

## Useful commands

```bash
npm run dev
```

Runs the site locally at http://localhost:5173.

```bash
npm run build
```

Builds the site for publishing into `dist/`.

```bash
npm run build:share
```

Creates the single-file copy at `share/Karwaan-preview.html`.

```bash
npm run pages -- ~/Downloads/file.pdf project-name
```

Converts a PDF or image into web pages for a project. Use `cv` as the name for the CV.

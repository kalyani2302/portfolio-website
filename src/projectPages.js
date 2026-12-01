// Page images made from project PDFs by `npm run pages -- <pdf> <slug>`.
// Files live in src/assets/projects/<slug>/; Vite bundles whatever is there.

const images = import.meta.glob("./assets/projects/*/page-*.webp", { eager: true, query: "?url", import: "default" });
const texts = import.meta.glob("./assets/projects/*/text.json", { eager: true, import: "default" });

/** Pages for a project, in order: [{ src, srcLarge, text }], plus the page size. */
export function getPages(slug) {
  const dir = `./assets/projects/${slug}/`;
  const meta = texts[`${dir}text.json`];
  if (!meta) return null;
  const pages = meta.pages.map((text, i) => {
    const n = String(i + 1).padStart(2, "0");
    return {
      src: images[`${dir}page-${n}-1600.webp`],
      srcLarge: images[`${dir}page-${n}-2800.webp`],
      text,
    };
  });
  return { width: meta.width, height: meta.height, pages };
}

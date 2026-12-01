// Turn a PDF (or a single image) into web images the site can show as a scrolling sequence.
//
//   npm run pages -- <path/to/file.pdf|png|jpg|webp> <slug>
//
// The CV page uses the slug "cv".
//
// Writes src/assets/projects/<slug>/:
//   page-01-1600.webp, page-01-2800.webp, …   (each page at two widths)
//   text.json                                   (each page's text, for screen readers)
// PDFs need Poppler (pdftoppm, pdftotext): brew install poppler
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

const WIDTHS = [1600, 2800];
const [pdfArg, slug] = process.argv.slice(2);

if (!pdfArg || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: npm run pages -- <path/to/file.pdf|png|jpg|webp> <slug>   (slug: lowercase letters, numbers, dashes)");
  process.exit(1);
}
const pdf = resolve(pdfArg);
if (!existsSync(pdf)) {
  console.error(`File not found: ${pdf}`);
  process.exit(1);
}
const isPdf = /\.pdf$/i.test(pdf);
if (!isPdf && !/\.(png|jpe?g|webp)$/i.test(pdf)) {
  console.error("Use a PDF, PNG, JPG or WebP file.");
  process.exit(1);
}
for (const tool of isPdf ? ["pdftoppm", "pdftotext"] : []) {
  try {
    execFileSync(tool, ["-v"], { stdio: "ignore" });
  } catch {
    console.error(`${tool} isn't installed. Install Poppler first:  brew install poppler`);
    process.exit(1);
  }
}

const out = resolve("src/assets/projects", slug);
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f)); // replace any earlier version

const tmp = mkdtempSync(join(tmpdir(), "karwaan-pages-"));
try {
  // 1. Render every page at high resolution.
  if (isPdf) execFileSync("pdftoppm", ["-r", "250", "-png", pdf, join(tmp, "page")]);
  const renders = isPdf
    ? readdirSync(tmp).filter((f) => f.endsWith(".png")).sort().map((f) => join(tmp, f))
    : [pdf];

  // 2. Resize to web widths as WebP; 3. pull out each page's text.
  const text = [];
  for (const [i, file] of renders.entries()) {
    const n = String(i + 1).padStart(2, "0");
    for (const w of WIDTHS) {
      await sharp(file)
        .rotate() // respect photo orientation
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(join(out, `page-${n}-${w}.webp`));
    }
    const pageText = isPdf
      ? execFileSync("pdftotext", ["-f", String(i + 1), "-l", String(i + 1), pdf, "-"], { encoding: "utf8" })
      : "";
    text.push(
      pageText
        .replace(/\f/g, "")
        .replace(/[ \t]+/g, " ")
        .replace(/([^\n])\n(?!\n)/g, "$1 ") // join wrapped lines into paragraphs
        .replace(/\n{2,}/g, "\n\n")
        .trim()
    );
    console.log(`page ${n} done`);
  }
  const { width, height } = await sharp(join(out, "page-01-2800.webp")).metadata();
  writeFileSync(join(out, "text.json"), JSON.stringify({ width, height, pages: text }, null, 2) + "\n");
  console.log(`\n${renders.length} pages written to ${out}`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

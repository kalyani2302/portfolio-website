import { useRef, useState } from "react";
import { getPages } from "../projectPages.js";
import PageViewer from "./PageViewer.jsx";

// A project PDF shown as a scrolling sequence of page images.
// Clicking (or tapping) a page opens it full-screen in PageViewer.
export default function ProjectPages({
  slug,
  alts = [],
  title,
  label = `${title}: project pages`,
  className = "",
  sizes = "(max-width: 1280px) 100vw, 1200px",
}) {
  const doc = getPages(slug);
  const [open, setOpen] = useState(null); // index of the page in the viewer
  const buttons = useRef([]);
  if (!doc) return null;
  const { pages, width, height } = doc;

  const close = () => {
    const i = open;
    setOpen(null);
    requestAnimationFrame(() => buttons.current[i]?.focus());
  };

  return (
    <section className={`doc ${className}`} aria-label={label}>
      <ol className="doc-pages">
        {pages.map((pg, i) => {
          const alt = alts[i] || `${title}, page ${i + 1}`;
          const textId = `doc-${slug}-text-${i + 1}`;
          return (
            <li key={i} className="doc-pages__item">
              <figure className="doc-page">
                <button
                  type="button"
                  className="doc-page__open"
                  ref={(el) => (buttons.current[i] = el)}
                  onClick={() => setOpen(i)}
                  aria-describedby={pg.text ? textId : undefined}
                >
                  <img
                    src={pg.src}
                    srcSet={`${pg.src} 1600w, ${pg.srcLarge} 2800w`}
                    sizes={sizes}
                    width={width}
                    height={height}
                    alt={alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="sr-only"> (page {i + 1} of {pages.length}, open enlarged)</span>
                </button>
                {pg.text && (
                  <div id={textId} className="sr-only">
                    {pg.text.split("\n\n").map((t, k) => <p key={k}>{t}</p>)}
                  </div>
                )}
              </figure>
            </li>
          );
        })}
      </ol>
      {open !== null && (
        <PageViewer
          page={pages[open]}
          alt={alts[open] || `${title}, page ${open + 1}`}
          index={open}
          total={pages.length}
          width={width}
          height={height}
          onClose={close}
        />
      )}
    </section>
  );
}

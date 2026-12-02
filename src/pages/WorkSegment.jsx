import { useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { CoverCard, Highlight, ModeSwitch } from "../design-system/index.js";
import { modes, projectsFor } from "../content.js";
import { useCentredHead } from "../useCentredHead.js";
import NotFound from "./NotFound.jsx";

// Remembers the last head chosen in each segment while the visitor is on the site.
const lastHead = {};

// One segment of Work: a persistent bar of its four project heads, and the selected head's projects.
export default function WorkSegment() {
  const { segment } = useParams();
  if (!modes[segment]) return <NotFound />;
  return <Segment key={segment} mode={modes[segment]} />;
}

function Segment({ mode }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const heads = mode.categories;
  const isHead = (id) => heads.some((c) => c.id === id);
  const requested = params.get("head");
  const head = isHead(requested) ? requested : isHead(lastHead[mode.id]) ? lastHead[mode.id] : heads[0].id;
  const items = projectsFor(mode.id).filter((p) => p.category === head);

  const bar = useRef(null);
  const barTop = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    lastHead[mode.id] = head;
  }, [mode.id, head]);

  // If the bar is pinned when the head changes, start the new projects right beneath it.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10);
    const pinnedAt = barTop.current.getBoundingClientRect().top + window.scrollY - navHeight;
    if (window.scrollY > pinnedAt) window.scrollTo({ top: pinnedAt, behavior: "instant" });
  }, [head]);

  useCentredHead(bar, head);

  const select = (id) => {
    if (id !== head) setParams({ head: id });
  };

  const onKeyDown = (e) => {
    const i = heads.findIndex((c) => c.id === head);
    const to = {
      ArrowRight: (i + 1) % heads.length,
      ArrowLeft: (i - 1 + heads.length) % heads.length,
      Home: 0,
      End: heads.length - 1,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(heads[to].id);
    document.getElementById(`tab-${heads[to].id}`)?.focus();
  };

  return (
    <div className="work-page">
      <div className="work-wrap">
        <h1 className="sr-only">Work: {mode.label}</h1>
        <div className="work-modes">
          <ModeSwitch mode={mode.id} onChange={(next) => navigate(`/work/${next}`)} label="Creative mode" />
        </div>
      </div>

      <div ref={barTop} />
      <div className="work-heads">
        <div ref={bar} className="work-heads__list" role="tablist" aria-label="Project heads" onKeyDown={onKeyDown}>
          {heads.map((c) => (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              type="button"
              role="tab"
              className="work-head"
              aria-selected={c.id === head}
              aria-controls="work-panel"
              tabIndex={c.id === head ? 0 : -1}
              onClick={() => select(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="work-wrap">
        <section id="work-panel" className="work-panel" role="tabpanel" aria-labelledby={`tab-${head}`}>
          {items.length ? (
            <div className="work-cards">
              {items.map((p) =>
                p.cover ? (
                  // The design system's CoverCard: the whole design, and a panel in the bottom-left corner
                  <CoverCard
                    key={p.slug}
                    href={`/work/${p.mode}/${p.slug}`}
                    tone={mode.tone}
                    image={p.cover}
                    imagePosition={p.coverPosition}
                    title={p.title}
                    subtitle={p.subtitle}
                    year={p.year}
                    description={p.short ?? p.summary}
                  />
                ) : (
                  <a key={p.slug} href={`/work/${p.mode}/${p.slug}`} className={`work-card work-card--${mode.tone}`}>
                    <div>
                      <p className="kw-eyebrow">{p.year}</p>
                      <h2 className="work-card__title">
                        <span className="work-card__name">{p.title}</span>
                        <Highlight className="work-card__sub">{p.subtitle}</Highlight>
                      </h2>
                    </div>
                    <p className="work-card__desc">{p.summary}</p>
                  </a>
                )
              )}
            </div>
          ) : (
            <p className="work-empty">Projects coming soon.</p>
          )}
        </section>
      </div>
    </div>
  );
}

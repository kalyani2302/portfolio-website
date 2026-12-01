import { useEffect, useRef, useState } from "react";
import { modes } from "../content.js";
import { useCentredHead } from "../useCentredHead.js";

// The project head bar on a project page, showing the heads of that project's segment.
// Semi-persistent: it slides away when scrolling down and returns on any scroll up.
export default function ProjectHeads({ project }) {
  const mode = modes[project.mode];
  const bar = useRef(null);
  const root = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [pinned, setPinned] = useState(false);

  useCentredHead(bar, project.category);

  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0);
    const onScroll = () => {
      // Ignore the rubber-band bounce at the top and bottom of the page on phones.
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(maxY, 0));
      setPinned(y > 0);
      if (y < lastY) setHidden(false);
      else if (y > lastY && y > root.current.offsetHeight && !root.current.contains(document.activeElement)) {
        setHidden(true);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={root}
      className={`work-heads project-heads${hidden ? " is-hidden" : ""}${pinned ? " is-pinned" : ""}`}
      aria-label={`${mode.label} project heads`}
      onFocus={() => setHidden(false)} // keyboard users can always reach it
    >
      <div ref={bar} className="work-heads__list">
        {mode.categories.map((c) => (
          <a
            key={c.id}
            href={`/work/${mode.id}?head=${c.id}`}
            className="work-head"
            aria-current={c.id === project.category ? "true" : undefined}
          >
            {c.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

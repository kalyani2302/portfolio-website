import { useEffect, useRef, useState } from "react";
import { STORY_PATH } from "./index.js";
import sleeping from "./sleeping.webp";
import awake from "./awake.webp";
import "./flamingo.css";

// Asleep until it's hovered (mouse), tapped (touch) or pressed with Enter or Space (keyboard).
// Awake, it shows a thought bubble that links to its story. Both pictures share one frame with
// the standing foot in the same spot, so the bird doesn't jump when it wakes.
export default function Flamingo() {
  const [isAwake, setAwake] = useState(false);
  const wrap = useRef(null);
  const bird = useRef(null);
  const hovering = useRef(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // A click or tap anywhere else sends it back to sleep.
  useEffect(() => {
    if (!isAwake) return;
    const onDown = (e) => {
      if (!wrap.current.contains(e.target)) setAwake(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [isAwake]);

  return (
    <div
      ref={wrap}
      className={`flamingo${isAwake ? " is-awake" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        hovering.current = true;
        setAwake(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        // A short wait, so the pointer can cross the gap between the bird and its bubble.
        timer.current = setTimeout(() => setAwake(false), 300);
      }}
      onBlur={(e) => {
        if (!hovering.current && !wrap.current.contains(e.relatedTarget)) setAwake(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isAwake) {
          setAwake(false);
          bird.current.focus();
        }
      }}
    >
      <button
        ref={bird}
        type="button"
        className="flamingo__bird"
        aria-label="Flamingo"
        aria-expanded={isAwake}
        aria-controls="flamingo-thought"
        // With a mouse it's already awake from hovering, so a click keeps it awake.
        onClick={() => (hovering.current ? setAwake(true) : setAwake((a) => !a))}
      >
        <img className="flamingo__img flamingo__img--asleep" src={sleeping} width="404" height="900" alt="" />
        <img className="flamingo__img flamingo__img--awake" src={awake} width="404" height="900" alt="" />
      </button>
      <div className="flamingo__thought" id="flamingo-thought">
        <a className="flamingo__link" href={STORY_PATH}>Curious why I'm here? I've got a story to tell!</a>
      </div>
    </div>
  );
}

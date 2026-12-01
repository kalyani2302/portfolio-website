import { useEffect, useRef, useState } from "react";
import { STORY_PATH } from "./index.js";
import sleeping from "./sleeping.webp";
import awake from "./awake.webp";
import "./flamingo.css";

// Asleep, it has a thought bubble, so people know to try it. It wakes when the bird or that bubble
// is hovered (mouse) or tapped (touch), or with Enter or Space (keyboard). Awake, it has a speech
// bubble that links to its story. Both pictures share one frame with the standing foot in the same
// spot, so the bird doesn't jump when it wakes.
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
        aria-label="Flamingo: Curious why I'm here?"
        aria-expanded={isAwake}
        aria-controls="flamingo-speech"
        // With a mouse it's already awake from hovering, so a click keeps it awake.
        onClick={() => (hovering.current ? setAwake(true) : setAwake((a) => !a))}
      >
        <img className="flamingo__img flamingo__img--asleep" src={sleeping} width="404" height="900" alt="" />
        <img className="flamingo__img flamingo__img--awake" src={awake} width="404" height="900" alt="" />
        <span className="flamingo__bubble flamingo__thought">Curious why <br />I'm here?</span>
      </button>
      <div className="flamingo__bubble flamingo__speech" id="flamingo-speech">
        <a className="flamingo__link" href={STORY_PATH}>I've got a <br />story to tell!</a>
      </div>
    </div>
  );
}

import { useEffect } from "react";

// Keeps the selected project head visible when its bar scrolls sideways on phones.
export function useCentredHead(barRef, selected) {
  useEffect(() => {
    const centre = () => {
      const box = barRef.current;
      const head = box?.querySelector('[aria-selected="true"], [aria-current="true"]');
      if (!head) return;
      const offset = head.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
      box.scrollLeft = offset - (box.clientWidth - head.offsetWidth) / 2;
    };
    centre();
    document.fonts?.ready.then(centre); // label widths change once the fonts load
    window.addEventListener("resize", centre);
    return () => window.removeEventListener("resize", centre);
  }, [barRef, selected]);
}

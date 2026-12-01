import { useEffect, useRef } from "react";

// Full-screen view of one project page at high resolution. Scrollable and pinch-zoomable;
// Close button or Escape shuts it. The page behind doesn't scroll while it's open.
export default function PageViewer({ page, alt, index, total, width, height, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={`Page ${index + 1} of ${total}`}
      onCancel={(e) => {
        e.preventDefault(); // Escape: close through React so focus is restored
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // click on the backdrop area
      }}
    >
      <div className="viewer__bar">
        <p className="kw-eyebrow viewer__count">Page {index + 1} of {total}</p>
        <button type="button" className="kw-btn kw-btn--primary viewer__close" onClick={onClose} autoFocus>
          Close
        </button>
      </div>
      <div className="viewer__scroll">
        <img className={`viewer__img${height > width ? " viewer__img--portrait" : ""}`} src={page.srcLarge} width={width} height={height} alt={alt} />
      </div>
    </dialog>
  );
}

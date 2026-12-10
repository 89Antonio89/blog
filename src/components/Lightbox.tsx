import { useEffect } from "react";

export interface LightboxItem {
  src: string;
  title: string;
  detail?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChange,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChange]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const current = items[activeIndex];
  const prev = () => onChange((activeIndex - 1 + items.length) % items.length);
  const next = () => onChange((activeIndex + 1) % items.length);

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-stage">
          <img src={current.src} alt={current.title} />
        </div>

        <div className="lightbox-bar">
          <div>
            <div className="lightbox-caption">{current.title}</div>
            {current.detail && (
              <div className="mono-label" style={{ marginTop: "0.2rem" }}>
                {current.detail}
              </div>
            )}
          </div>

          <div className="lightbox-controls">
            <span className="mono-label">
              {activeIndex + 1} / {items.length}
            </span>
            <button type="button" className="lightbox-btn" onClick={prev}>
              ← Prev
            </button>
            <button type="button" className="lightbox-btn" onClick={next}>
              Next →
            </button>
            <button type="button" className="lightbox-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

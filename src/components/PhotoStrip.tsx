import { galleryPhotos, PhotoItem } from "../data/profile";

interface PhotoStripProps {
  onSelect: (items: { src: string; title: string; detail?: string }[], index: number) => void;
}

export function PhotoStrip({ onSelect }: PhotoStripProps) {
  const lightboxItems = galleryPhotos.map((photo: PhotoItem) => ({
    src: photo.src,
    title: photo.caption,
    detail: "Personal archive",
  }));

  return (
    <section className="section" id="frames" aria-labelledby="frames-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">03 / Life in Frames</span>
            <h2 id="frames-heading" className="section-title">
              Snapshots outside the editor.
            </h2>
          </div>
          <p className="section-intro">
            A few frames from life around Porto, travel, and downtime away from
            the screen. Click any photo to view it larger.
          </p>
        </div>

        <div className="photo-strip">
          {galleryPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="photo-card"
              onClick={() => onSelect(lightboxItems, index)}
              aria-label={`Open ${photo.caption}`}
            >
              <div className="photo-card-frame">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
              <div className="photo-card-meta">
                <span>{photo.index}</span>
                <span>↗</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function CollectionCard({ item, index = 0 }) {
  const hasOverlayArtwork = Boolean(item.overlayArtwork);

  return (
    <a
      className="collection-card"
      href="#bestsellers"
      data-reveal="zoom"
      data-delay={index}
    >
      <div
        className={`collection-image-wrap${hasOverlayArtwork ? " has-overlay-artwork" : ""}`}
      >

        {!hasOverlayArtwork && (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
          />
        )}

        <div
          className={`collection-overlay${hasOverlayArtwork ? ` collection-overlay-artwork-${item.overlayArtwork}` : ""}`}
          aria-hidden="true"
        />

        {!hasOverlayArtwork && (
          <span className="collection-number">
            0{index + 1}
          </span>
        )}

        {!hasOverlayArtwork && (
          <span className="collection-arrow">↗</span>
        )}

      </div>

      <div className="collection-card-copy">
        <span>{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
      </div>

    </a>
  );
}

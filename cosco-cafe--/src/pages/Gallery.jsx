import React, { useEffect, useState } from "react";

const galleryItems = [
  {
    title: "Coffee Moments",
    subtitle: "A Perfect Little Escape",
    category: "Coffee",
    image: "photo-1495474472287-4d71bcdd2085",
    description: "Discover the art of freshly brewed coffee."
  },
  {
    title: "Sweet Indulgence",
    subtitle: "Made With Love",
    category: "Desserts",
    image: "photo-1606313564200-e75d5e30476c",
    description: "Little treats that make every moment special."
  },
  {
    title: "Cafe Stories",
    subtitle: "Moments Worth Remembering",
    category: "Ambience",
    image: "photo-1445116572660-236099ec97a0",
    description: "A cozy corner for conversations and memories."
  },
  {
    title: "The Art Of Coffee",
    subtitle: "Every Cup Has A Story",
    category: "Coffee",
    image: "photo-1509042239860-f550ce710b93",
    description: "A beautiful experience in every single sip."
  },
  {
    title: "Freshly Baked",
    subtitle: "A Taste Of Happiness",
    category: "Desserts",
    image: "photo-1499636136210-6f4ee915583e",
    description: "Fresh bakes and irresistible flavours."
  },
  {
    title: "Golden Evenings",
    subtitle: "Stay A Little Longer",
    category: "Ambience",
    image: "photo-1554118811-1e0d58224f24",
    description: "Good food, warm lights and beautiful vibes."
  },
  {
    title: "A Table To Share",
    subtitle: "Gather Around Something Good",
    category: "Food",
    image: "photo-1504674900247-0877df9cc836",
    description: "Comforting plates made for sharing."
  },
  {
    title: "Brunch At COSCO",
    subtitle: "Slow Mornings, Beautiful Plates",
    category: "Food",
    image: "photo-1547592180-85f173990554",
    description: "A fresh and colourful start to the day."
  }
];

const categories = ["All", "Coffee", "Desserts", "Food", "Ambience"];

function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);
  const currentItem = filteredItems[activeIndex];
  const slideCount = filteredItems.length;

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || slideCount < 2) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion, slideCount]);

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % slideCount);
  };

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + slideCount) % slideCount);
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const pauseOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };

  return (
    <main className="luxury-gallery-page">
      <section className="luxury-gallery-intro">
        <p className="luxury-gallery-eyebrow">
          <span aria-hidden="true">✦</span> A VISUAL JOURNEY <span aria-hidden="true">✦</span>
        </p>
        <h1>
          Moments <em>at COSCO.</em>
        </h1>
        <p className="luxury-gallery-intro-copy">
          A collection of beautiful moments, coffee and memories.
        </p>
      </section>

      <section
        className="luxury-gallery-showcase"
        aria-label="COSCO Café photo gallery"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={pauseOnBlur}
      >
        <div className="luxury-gallery-stage" aria-live="off">
          {filteredItems.map((item, index) => {
            const total = filteredItems.length;
            let offset = index - activeIndex;

            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const distance = Math.abs(offset);
            const isActive = index === activeIndex;

            return (
              <button
                type="button"
                key={item.title}
                className={`luxury-gallery-card${isActive ? " luxury-gallery-card-active" : ""}`}
                style={{
                  "--card-x": `${offset * 78}%`,
                  "--card-depth": `${distance * -135}px`,
                  "--card-rotation": `${offset * -10}deg`,
                  "--card-scale": `${1 - distance * 0.13}`,
                  "--card-opacity": isActive ? 1 : distance === 1 ? 0.68 : 0,
                  zIndex: total - distance
                }}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                aria-hidden={distance > 1}
                disabled={distance > 1}
                tabIndex={distance > 1 ? -1 : 0}
              >
                <img
                  src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1100&q=85`}
                  alt=""
                  loading={distance === 0 ? "eager" : "lazy"}
                />
                <span className="luxury-gallery-card-shade" aria-hidden="true" />
                <span className="luxury-gallery-card-content">
                  <span className="luxury-gallery-card-category">
                    COLLECTION <i>/</i> {item.category.toUpperCase()}
                  </span>
                  <strong>{item.title}</strong>
                  <span className="luxury-gallery-card-subtitle">{item.subtitle}</span>
                  {isActive && (
                    <span className="luxury-gallery-card-discover">
                      DISCOVER MOMENT <span aria-hidden="true">↗</span>
                    </span>
                  )}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            className="luxury-gallery-arrow luxury-gallery-arrow-previous"
            onClick={showPrevious}
            aria-label="Previous gallery image"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="luxury-gallery-arrow luxury-gallery-arrow-next"
            onClick={showNext}
            aria-label="Next gallery image"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      {currentItem && (
        <section className="luxury-gallery-details" aria-live="polite">
          <div className="luxury-gallery-current">
            <span className="luxury-gallery-label">CURRENT COLLECTION</span>
            <h2>{currentItem.category}</h2>
            <p>{currentItem.description}</p>
          </div>

          <div className="luxury-gallery-pagination" aria-label="Choose gallery image">
            {filteredItems.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={index === activeIndex ? "luxury-gallery-dot-active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to image ${index + 1}: ${item.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
            <span className="luxury-gallery-counter">
              <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
              <span>/</span>
              {String(slideCount).padStart(2, "0")}
            </span>
          </div>

          <div className="luxury-gallery-filters">
            <span className="luxury-gallery-label">EXPLORE COLLECTION</span>
            <div className="luxury-gallery-filter-list" aria-label="Filter gallery">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "luxury-gallery-filter-active" : ""}
                  onClick={() => selectCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <p className="luxury-gallery-signoff">
        <span>GOOD FOOD.</span>
        <span>GOOD MOOD.</span>
        <span>ALWAYS. ♡</span>
      </p>
    </main>
  );
}

export default GalleryPage;

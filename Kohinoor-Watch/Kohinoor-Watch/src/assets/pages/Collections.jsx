
import { useEffect, useState } from "react";
import AnnouncementBar from "../../components/AnnouncementBar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./Collection.css";

const watches = [
  {
    id: 1,
    name: "The Royal Burgundy",
    category: "Classic",
    price: "₹12,999",
    image: "/image/2m.png",
    imageFit: "contain",
    imageAlt: "Classic Kohinoor watch on burgundy velvet",
    description: "Elegance that never fades.",
    badge: "BESTSELLER",
  },
  {
    id: 2,
    name: "The Midnight Chronograph",
    category: "Sport",
    price: "₹15,499",
    image: "/image/bg1.jpeg",
    imageFit: "scene",
    imageAlt: "Kohinoor watch displayed on velvet and marble",
    description: "Built for every ambition.",
    badge: "NEW",
  },
  {
    id: 3,
    name: "The Golden Heritage",
    category: "Luxury",
    price: "₹18,999",
    image: "/image/1.png",
    imageFit: "contain",
    imageAlt: "Gold Kohinoor watch on a marble display",
    description: "A statement of prestige.",
    badge: "PREMIUM",
  },
  {
    id: 4,
    name: "The Royal Edition",
    category: "Luxury",
    price: "₹21,999",
    image: "/image/2m.png",
    imageFit: "contain",
    imageAlt: "Representative Kohinoor watch image",
    description: "Designed to be remembered.",
    badge: "EXCLUSIVE",
  },
  {
    id: 5,
    name: "The Silver Prestige",
    category: "Classic",
    price: "₹16,999",
    image: "/image/bg1.jpeg",
    imageFit: "scene",
    imageAlt: "Representative Kohinoor watch image",
    description: "Quiet refinement for every occasion.",
    badge: "CLASSIC",
  },
  {
    id: 6,
    name: "The Imperial Chronograph",
    category: "Sport",
    price: "₹24,999",
    image: "/image/1.png",
    imageFit: "contain",
    imageAlt: "Representative Kohinoor watch image",
    description: "Precision with a commanding presence.",
    badge: "LIMITED",
  },
];

const categories = ["All Watches", "Classic", "Sport", "Luxury"];

export default function Collection({ cartCount = 0, onAddToCart }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All Watches");
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % watches.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + watches.length) % watches.length
    );
  };

  useEffect(() => {
    if (
      isCarouselPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % watches.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isCarouselPaused]);

  const filteredWatches =
    activeCategory === "All Watches"
      ? watches
      : watches.filter((watch) => watch.category === activeCategory);

  const handleCarouselMouseLeave = (event) => {
    if (!event.currentTarget.contains(document.activeElement)) {
      setIsCarouselPaused(false);
    }
  };

  const handleCarouselBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsCarouselPaused(false);
    }
  };

  const getPosition = (index) => {
    let difference = index - activeIndex;

    if (difference > watches.length / 2) {
      difference -= watches.length;
    }

    if (difference < -watches.length / 2) {
      difference += watches.length;
    }

    return difference;
  };

  return (
    <div className="collection-page">
      <AnnouncementBar />
      <Navbar
        cartCount={cartCount}
        isInnerPage
        isCollectionsPage
      />

      <main>
        <section
          className="collection-hero"
          aria-labelledby="collection-hero-title"
        >
          <div className="collection-hero-overlay" aria-hidden="true" />

          <div className="collection-hero-content">
            <span className="collection-eyebrow">
              DISCOVER KOHINOOR
            </span>

            <h1 id="collection-hero-title">
              Timeless
              <br />
              <em>Collections</em>
            </h1>

            <p>
              Discover our exquisite range of watches, where tradition meets
              innovation.
            </p>

            <a href="#watch-showcase" className="collection-button">
              Explore Collection <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-decoration" aria-hidden="true">K</div>
        </section>

        <section
          className="watch-showcase"
          id="watch-showcase"
          aria-labelledby="watch-showcase-title"
        >
          <div className="section-heading" data-reveal="up">
            <span>THE ART OF TIME</span>
            <h2 id="watch-showcase-title">Our Signature Watches</h2>
            <p>Crafted for elegance. Designed for generations.</p>
          </div>

          <div
            className="carousel-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Signature watch carousel"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={handleCarouselMouseLeave}
            onFocusCapture={() => setIsCarouselPaused(true)}
            onBlurCapture={handleCarouselBlur}
          >
            <button
              className="carousel-arrow prev-arrow"
              type="button"
              onClick={prevSlide}
              aria-label="Previous watch"
            >
              ‹
            </button>

            <div className="carousel-track">
              {watches.map((watch, index) => {
                const position = getPosition(index);

                return (
                  <button
                    key={watch.id}
                    className={`watch-slide ${
                      position === 0 ? "active" : ""
                    }`}
                    type="button"
                    style={{
                      "--position": position,
                      "--distance": Math.abs(position),
                      zIndex: 10 - Math.abs(position),
                    }}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${watch.name}`}
                    aria-pressed={position === 0}
                  >
                    <div className="slide-image">
                      <img
                        src={watch.image}
                        alt={watch.imageAlt}
                        data-fit={watch.imageFit}
                        draggable="false"
                      />
                    </div>

                    <div className="slide-info">
                      <span>{watch.category} COLLECTION</span>
                      <h3>{watch.name}</h3>
                      <p>{watch.description}</p>
                      <strong>{watch.price}</strong>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              className="carousel-arrow next-arrow"
              type="button"
              onClick={nextSlide}
              aria-label="Next watch"
            >
              ›
            </button>
          </div>

          <div
            className="carousel-pagination"
            role="group"
            aria-label="Choose a watch"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={handleCarouselMouseLeave}
            onFocusCapture={() => setIsCarouselPaused(true)}
            onBlurCapture={handleCarouselBlur}
          >
            {watches.map((watch, index) => (
              <button
                key={watch.id}
                className={activeIndex === index ? "selected" : ""}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${watch.name}`}
                aria-pressed={activeIndex === index}
              />
            ))}
          </div>

          <div className="active-watch-details" aria-live="polite">
            <span>NOW SHOWING · {watches[activeIndex].category} COLLECTION</span>
            <h3>{watches[activeIndex].name}</h3>
            <p>{watches[activeIndex].description}</p>
            <strong>{watches[activeIndex].price}</strong>
          </div>
        </section>

        <section className="product-collection" id="all-watches">
          <div className="section-heading dark-heading" data-reveal="up">
            <span>OUR COLLECTIONS</span>
            <h2>Explore Our Signature Watches</h2>
          </div>

          <div className="category-filters" aria-label="Filter watches">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "filter-active" : ""
                }
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredWatches.map((watch) => (
              <article className="product-card" key={watch.id}>
                <div className="product-image">
                  <span className="product-badge">{watch.badge}</span>

                  <img
                    src={watch.image}
                    alt={watch.imageAlt}
                    data-fit={watch.imageFit}
                    loading="lazy"
                  />

                  <button
                    className="quick-add"
                    type="button"
                    onClick={() => onAddToCart(watch)}
                    aria-label={`Add ${watch.name} to demo bag`}
                  >
                    +
                  </button>
                </div>

                <div className="product-info">
                  <span>{watch.category} COLLECTION</span>
                  <h3>{watch.name}</h3>
                  <div className="product-bottom">
                    <strong>{watch.price}</strong>
                    <button
                      type="button"
                      onClick={() => onAddToCart(watch)}
                    >
                      ADD TO BAG
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </section>

      </main>
      <Footer isInnerPage />
    </div>
  );
}

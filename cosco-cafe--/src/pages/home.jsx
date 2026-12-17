
import React, { useEffect, useRef, useState } from "react";
import { Menu } from "./menu";

function Hero() {
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hero || !background || reducedMotion) return undefined;

    let animationFrame = 0;

    const updateBackground = () => {
      animationFrame = 0;
      const progress = Math.min(
        1,
        Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight)
      );

      background.style.setProperty("--hero-zoom", (1 + progress * 0.45).toFixed(3));
      background.style.setProperty("--hero-pan-x", `${progress * 10}%`);
      background.style.setProperty("--hero-pan-y", `${progress * -5}%`);
    };

    const scheduleBackgroundUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateBackground);
    };

    updateBackground();
    window.addEventListener("scroll", scheduleBackgroundUpdate, { passive: true });
    window.addEventListener("resize", scheduleBackgroundUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleBackgroundUpdate);
      window.removeEventListener("resize", scheduleBackgroundUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-background" ref={backgroundRef} aria-hidden="true">
        <div className="hero-coffee-pour">
          <svg viewBox="0 0 120 150" fill="none">
            <path className="coffee-stream" d="M60 4C56 26 63 42 60 72" />
            <path
              className="coffee-cup"
              d="M34 88h50l-5 40c-14 8-29 8-42 0l-3-40Zm50 10h8a12 12 0 0 1 0 24h-11"
            />
            <path className="coffee-fill" d="M38 99h42l-3 27c-12 6-24 6-36 0l-3-27Z" />
            <path className="coffee-ripple" d="M39 99c10 5 30 5 40 0" />
          </svg>
        </div>
      </div>

      <div className="hero-overlay">
        <div className="hero-content">
          <p className="eyebrow">GOOD COFFEE · GOOD MOOD</p>

          <h1>
            A Little Place
            <br />
            <i>to Slow Down.</i>
          </h1>

          <p className="hero-description">
            Sip. Relax. Repeat.
            <br />
            Welcome to COSCO Café.
          </p>

          <div className="hero-buttons">
            <a href="/menu" className="btn btn-light explore-menu-btn">
              <span className="btn-label">Explore Menu</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>

            <a href="/reserve" className="btn btn-outline">
              Book a Table
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

function Speciality() {
  const sectionRef = useRef(null);
  const [motionReady, setMotionReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
      setMotionReady(true);
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.18 }
    );

    observer.observe(section);
    setMotionReady(true);

    return () => observer.disconnect();
  }, []);

  const items = [
    ["☕︎", "Premium Coffee", "Brewed to perfection"],
    ["🥐︎", "Delicious Bakes", "Freshly baked daily"],
    ["♙", "Cozy Ambience", "Relax & unwind"],
    ["♡", "Good Vibes", "Always happy"]
  ];

  return (
    <section
      ref={sectionRef}
      className={`speciality section${motionReady ? " motion-ready" : ""}${isVisible ? " is-visible" : ""}`}
    >
      <div className="speciality-copy">
        <div className="section-heading">
          <span>OUR SPECIALITY</span>
          <h2>More Than Just Coffee</h2>
          <h3>A Mood ♡</h3>

          <p>
            From aromatic coffee to delicious desserts,
            <br />
            every bite is made with love.
          </p>
        </div>

        <div className="speciality-grid">
          {items.map((item) => (
            <div className="speciality-card" key={item[1]}>
              {item[0] && <span>{item[0]}</span>}
              <h4>{item[1]}</h4>
              <p>{item[2]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="speciality-visual">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700"
          alt="Freshly served latte"
        />

        <span className="circle-label">
          GOOD COFFEE · GOOD MOOD
        </span>

        <b>✦</b>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section className="story section" id="story">
      <img
        src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1100"
        alt="Cozy cafe interior"
      />

      <div className="story-content">
        <span>OUR STORY</span>

        <h2>
          A Cozy Corner
          <br />
          for Dreamers ♡
        </h2>

        <p>
          At COSCO, we believe in slow sips, warm smiles
          and good conversations. Our café is a little
          escape from the busy world — a place to relax,
          recharge and feel at home.
        </p>

        <a href="/story" className="dark-btn">
          Know More →
        </a>
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section className="promo">
      <div>
        <h2>More Than Just a Café</h2>
        <p>A cosy space, great coffee and even better vibes.</p>

        <a href="/reserve" className="btn btn-light">
          Book a Table →
        </a>
      </div>

    </section>
  );
}

function Reviews() {
  const reviews = [
    [
      "Ananya Sharma",
      "photo-1494790108377-be9c29b29330",
      "COSCO is my happy place! The coffee and ambience are just perfect."
    ],
    [
      "Rohan Mehta",
      "photo-1500648767791-00dcc994a43e",
      "Amazing experience! Definitely coming back."
    ],
    [
      "Diya Kapoor",
      "photo-1534528741775-53994a69daeb",
      "Aesthetic cafe with the best coffee in town!"
    ]
  ];

  return (
    <section className="reviews section">
      <div className="section-heading">
        <span>WHAT OUR CUSTOMERS SAY</span>
        <h2>Loved by Coffee Lovers ♡</h2>
        <p>Good coffee. Great vibes.</p>
      </div>

      <div className="review-grid">
        {reviews.map(([name, photo, review]) => (
          <div className="review-card" key={name}>
            <span className="quote">“</span>

            <img
              className="review-avatar"
              src={`https://images.unsplash.com/${photo}?w=100`}
              alt={name}
            />

            <h4>{name}</h4>
            <div className="stars">★★★★★</div>
            <p>{review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Instagram() {
  const images = [
    "photo-1509042239860-f550ce710b93",
    "photo-1445116572660-236099ec97a0",
    "photo-1606313564200-e75d5e30476c",
    "photo-1461023058943-07fcbe16d735",
    "photo-1554118811-1e0d58224f24",
    "photo-1495474472287-4d71bcdd2085"
  ];

  return (
    <section className="instagram section" id="gallery">
      <div className="section-heading">
        <span>FOLLOW OUR JOURNEY</span>
        <h2>On Instagram ♡</h2>
        <p>Coffee. Moments. You.</p>
      </div>

      <div className="instagram-grid">
        {images.map((image) => (
          <img
            key={image}
            src={`https://images.unsplash.com/${image}?w=400`}
            alt="COSCO cafe moments"
          />
        ))}
      </div>

      <a
        className="instagram-follow"
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
      >
        ◎ Follow Us →
      </a>
    </section>
  );
}

function HomePage() {
  return (
    <main className="home-page">
      <Hero />
      <Speciality />
      <OurStory />
      <Menu />
      <Promo />
      <Reviews />
      <Instagram />
    </main>
  );
}

export default HomePage;

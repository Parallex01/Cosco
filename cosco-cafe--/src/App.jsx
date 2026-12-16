
import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const products = [
  {
    name: "Iced Caramel Latte",
    price: 180,
    category: "Coffee",
    description: "Chilled coffee with caramel goodness.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    name: "Classic Cappuccino",
    price: 150,
    category: "Coffee",
    description: "Rich espresso with velvety milk foam.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600"
  },
  {
    name: "Chocolate Brownie",
    price: 160,
    category: "Desserts",
    description: "Fudgy chocolate bliss.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
  },
  {
    name: "Strawberry Cheesecake",
    price: 200,
    category: "Desserts",
    description: "Creamy delight with fresh strawberries.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"
  },
  {
    name: "Matcha Latte",
    price: 170,
    category: "Beverages",
    description: "Smooth, earthy and refreshing.",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600"
  },
  {
    name: "Choco Chip Cookies",
    price: 120,
    category: "Snacks",
    description: "Soft cookies with chocolate chips.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
  },
  {
    name: "Cold Coffee",
    price: 140,
    category: "Coffee",
    description: "Chilled coffee, perfectly blended.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600"
  },
  {
    name: "Blueberry Muffin",
    price: 130,
    category: "Bakes",
    description: "Soft muffin with real blueberries.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600"
  }
];

const categories = [
  "All", "Coffee", "Bakes", "Snacks", "Desserts", "Beverages"
];

function Navbar({ currentPage = "home" }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 40);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar);
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <nav className={`navbar navbar-overlay${scrolled ? " navbar-scrolled" : ""}`}>
      <a href="/" className="logo">
        <svg className="logo-cup" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M10 20h25v11a9 9 0 0 1-9 9h-7a9 9 0 0 1-9-9V20Z" />
          <path d="M35 23h3a5 5 0 0 1 0 10h-4M7 43h34" />
          <path className="logo-steam steam-one" d="M17 15c-3-3 3-4 0-8" />
          <path className="logo-steam steam-two" d="M26 15c-3-3 3-4 0-8" />
        </svg>
        <div>
          <h2>COSCO</h2>
          <small>CAFÉ</small>
        </div>
      </a>

      <div className="nav-links">
        <a href="/" className={currentPage === "home" ? "nav-current" : ""}>Home</a>
        <a href="/menu" className={currentPage === "menu" ? "nav-current" : ""}>Menu</a>
        <a href="/story" className={currentPage === "story" ? "nav-current" : ""}>Our Story</a>
        <a href="/#gallery">Gallery</a>
        <a href="/contact" className={currentPage === "contact" ? "nav-current" : ""}>Contact</a>
      </div>

      <div className="nav-actions">
        <a className="nav-search" href="/menu" aria-label="Explore the menu">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        </a>
        <a href="/reserve" className="nav-booking">Book a Table <span>→</span></a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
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

          <div className="hero-features">
            <span>☕ Premium Coffee</span>
            <span>♧ Fresh Bakes</span>
            <span>♡ Cozy Ambience</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CursorEffects() {
  const glowRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const trail = trailRef.current;
    const supportsPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!glow || !trail || !supportsPointer || reducedMotion) return undefined;

    let lastX = null;
    let lastY = null;
    let lastSpawnTime = 0;
    const moveGlow = (event) => {
      if (event.pointerType !== "mouse") return;
      glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      glow.classList.add("is-active");

      const now = performance.now();
      const distance = lastX === null
        ? Infinity
        : Math.hypot(event.clientX - lastX, event.clientY - lastY);
      if (now - lastSpawnTime < 55 || distance < 18) return;

      const bean = document.createElement("span");
      bean.className = "cursor-bean";
      bean.style.left = `${event.clientX}px`;
      bean.style.top = `${event.clientY}px`;
      bean.style.setProperty("--bean-angle", `${Math.random() * 100 - 50}deg`);
      bean.addEventListener("animationend", () => bean.remove(), { once: true });
      trail.appendChild(bean);
      if (trail.childElementCount > 18) trail.firstElementChild.remove();

      lastX = event.clientX;
      lastY = event.clientY;
      lastSpawnTime = now;
    };
    const hideGlow = () => {
      glow.classList.remove("is-active");
      lastX = null;
      lastY = null;
    };

    window.addEventListener("pointermove", moveGlow, { passive: true });
    window.addEventListener("pointerleave", hideGlow);
    return () => {
      window.removeEventListener("pointermove", moveGlow);
      window.removeEventListener("pointerleave", hideGlow);
    };
  }, []);

  return (
    <div className="cursor-effects" ref={trailRef} aria-hidden="true">
      <div className="cursor-glow" ref={glowRef} />
    </div>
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

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.18 });

    observer.observe(section);
    setMotionReady(true);
    return () => observer.disconnect();
  }, []);

  const items = [
    ["☕", "Premium Coffee", "Brewed to perfection"],
    ["♧", "Delicious Bakes", "Freshly baked daily"],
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
            <br /> every bite is made with love.
          </p>
        </div>

        <div className="speciality-grid">
          {items.map((item) => (
            <div className="speciality-card" key={item[1]}>
              <span>{item[0]}</span>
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
        <span className="circle-label">GOOD COFFEE · GOOD MOOD</span>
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
        <h2>A Cozy Corner<br />for Dreamers ♡</h2>
        <p>
          At COSCO, we believe in slow sips, warm smiles
          and good conversations. Our café is a little
          escape from the busy world — a place to relax,
          recharge and feel at home.
        </p>
        <a href="#contact" className="dark-btn">Know More →</a>
      </div>
    </section>
  );
}

function StoryPage() {
  const photos = [
    ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500", "Coffee and flowers at COSCO"],
    ["https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500", "Warmly lit COSCO cafe"],
    ["https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500", "A cup of freshly brewed coffee"]
  ];

  return (
    <main className="story-page">
      <section className="story-page-hero">
        <div className="story-photo-stack">
          {photos.map(([photo, alt]) => <img src={photo} alt={alt} key={photo} />)}
        </div>
        <div className="story-page-copy">
          <span className="story-eyebrow">OUR STORY</span>
          <h1>A Dream Turned<br />into a Café ♡</h1>
          <p className="story-script">A story of passion, care and coffee...</p>
          <p>
            COSCO Café wasn’t just a business for us — it was a dream. A dream
            born from countless conversations, a love for coffee, and a wish to
            create a little place where everyone feels welcome.
          </p>
          <p>
            The journey had its challenges, but your support, your smiles and
            your faith kept us going. Every cup we serve carries a little piece
            of that dream.
          </p>
          <p>
            Today, COSCO is a cozy corner for good food, great coffee and warm
            moments — made special because of you.
          </p>
          <p className="story-brush-note">Because of you, our dream lives on... ♡</p>
        </div>
        <div className="story-thanks-card">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900"
            alt="Latte and flowers on a cafe table"
          />
          <div className="story-thanks-note">
            <span>Thank you...</span>
            <span>for being a part of<br />our journey ♡</span>
          </div>
        </div>
      </section>
      <div className="story-page-tagline">♡ &nbsp; “Good Food. Good Mood. — Always.” &nbsp; ♡</div>
    </main>
  );
}

function Menu({ fullPage = false }) {
  const [active, setActive] = useState("All");

  const filteredProducts = active === "All"
    ? products
    : products.filter((item) => item.category === active);

  return (
    <section className={`menu-section section${fullPage ? " full-menu-page" : ""}`} id="menu">
      {!fullPage && (
        <div className="section-heading">
          <span>OUR MENU</span>
          <h2>Explore Our Menu</h2>
          <p>Sip. Snack. Indulge.</p>
        </div>
      )}

      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category}
            className={active === category ? "active" : ""}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {(fullPage ? filteredProducts : filteredProducts.slice(0, 5)).map((product) => (
          <div className="product-card" key={product.name}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              {!fullPage && <span className="favorite">★</span>}
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h4>{product.name}</h4>
              <p className="product-description">{product.description}</p>
              <div className="product-bottom">
                <span className="product-price">
                  <small>PRICE</small>
                  <strong>₹{product.price}</strong>
                </span>
                <button aria-label={`Add ${product.name} to cart`}>
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!fullPage && (
        <a href="/menu" className="dark-btn menu-btn">
          View Full Menu →
        </a>
      )}
    </section>
  );
}

function MenuPageHero() {
  return (
    <section className="menu-page-hero">
      <div className="menu-page-hero-copy">
        <span>OUR MENU</span>
        <h1>Good Food. Good Mood.</h1>
        <p>Freshly brewed, freshly baked, always in style.</p>
        <span className="menu-hero-flourish">♡</span>
      </div>
    </section>
  );
}

function MenuPagePromo() {
  return (
    <section className="menu-page-promo">
      <div>
        <h2>Craving something special?</h2>
        <p>Make a reservation and enjoy your favourites at COSCO.</p>
      </div>
      <a href="/reserve" className="btn btn-light">Book a Table →</a>
      <span className="menu-promo-signoff">See you soon ♡</span>
    </section>
  );
}

function ContactPageHero() {
  return (
    <section className="contact-page-hero">
      <div>
        <h1>Contact Us</h1>
        <p>Let’s stay connected ♡</p>
      </div>
    </section>
  );
}

function ContactDetails() {
  const details = [
    ["☎", "Call Us", "+91 98765 43210", "Mon – Sun: 8 AM – 11 PM", "tel:+919876543210"],
    ["⌖", "Visit Us", "123 Coffee Lane, Your City", "Near Central Park", "https://maps.google.com/?q=123+Coffee+Lane"],
    ["✉", "Email Us", "hello@coscocafe.com", "", "mailto:hello@coscocafe.com"],
    ["◎", "Follow Us", "@coscocafe", "Instagram · Facebook · YouTube", "https://instagram.com"]
  ];

  return (
    <section className="contact-details">
      <div className="contact-section-heading">
        <span>GET IN TOUCH</span>
        <h2>We’d love to hear from you!</h2>
        <p>Have a question, feedback or special request?</p>
      </div>
      <div className="contact-detail-list">
        {details.map(([icon, title, primary, secondary, href]) => (
          <a
            className="contact-detail-card"
            href={href}
            key={title}
            target={href.startsWith("https://") ? "_blank" : undefined}
            rel={href.startsWith("https://") ? "noreferrer" : undefined}
          >
            <span className="contact-detail-icon" aria-hidden="true">{icon}</span>
            <span>
              <strong>{title}</strong>
              <span>{primary}</span>
              {secondary && <small>{secondary}</small>}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function ContactMap() {
  return (
    <div className="contact-map" role="img" aria-label="Illustrated map showing COSCO Cafe near Central Park">
      <div className="map-street map-street-one" />
      <div className="map-street map-street-two" />
      <div className="map-park"><span>♣</span> Central Park</div>
      <div className="map-mall"><span>▣</span> City Mall</div>
      <div className="map-place-card">
        <strong>COSCO Café</strong>
        <span>123 Coffee Lane, Your City</span>
      </div>
      <div className="map-marker">●</div>
      <div className="map-location-tag">
        <strong>⌖ &nbsp;Our Location</strong>
        <span>123 Coffee Lane, Your City</span>
      </div>
      <span className="map-zoom" aria-hidden="true">＋<br />−</span>
    </div>
  );
}

function ContactMessageForm() {
  return (
    <section className="contact-message">
      <div className="contact-section-heading">
        <span>SEND US A MESSAGE</span>
        <h2>We’re here to help</h2>
      </div>
      <form action="mailto:hello@coscocafe.com" method="post" encType="text/plain">
        <div className="contact-form-row">
          <label>
            <span className="sr-only">Your name</span>
            <input name="name" type="text" placeholder="Your Name *" required />
          </label>
          <label>
            <span className="sr-only">Your email</span>
            <input name="email" type="email" placeholder="Your Email *" required />
          </label>
        </div>
        <label>
          <span className="sr-only">Subject</span>
          <input name="subject" type="text" placeholder="Subject" />
        </label>
        <label>
          <span className="sr-only">Your message</span>
          <textarea name="message" placeholder="Your Message..." required />
        </label>
        <button className="contact-submit" type="submit">➤ &nbsp; Send Message</button>
      </form>
    </section>
  );
}

function ContactPage() {
  return (
    <>
      <main className="contact-page">
        <ContactPageHero />
        <div className="contact-page-content">
          <ContactDetails />
          <ContactMap />
          <ContactMessageForm />
        </div>
        <div className="contact-signoff">♡ &nbsp; We can’t wait to hear from you! &nbsp; ♡</div>
      </main>
      <Footer />
    </>
  );
}

function ReservationPage() {
  const today = new Date();
  const minimumDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  return (
    <>
      <main className="reservation-page">
        <section className="reservation-hero">
          <div>
            <h1>Reserve a Table ♡</h1>
            <p>Let’s make your visit special at COSCO Café</p>
          </div>
        </section>

        <div className="reservation-content">
          <section className="reservation-intro">
            <div className="reservation-photo">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900"
                alt="A cozy cafe table set for a reservation"
              />
              <span>Reserved ♡</span>
            </div>
            <div className="reservation-benefits">
              <div><span>▦</span><strong>Easy Booking</strong></div>
              <div><span>♟</span><strong>Perfect for<br />Friends & Family</strong></div>
              <div><span>☆</span><strong>A Cozy<br />Experience</strong></div>
            </div>
            <p className="reservation-mood">Good Food. Good Mood. ♡</p>
          </section>

          <section className="reservation-form-card">
            <div className="reservation-form-heading">
              <span>TABLE RESERVATION INQUIRY</span>
              <h2>Plan a lovely visit</h2>
              <p>Fill in the details below and we’ll get back to you shortly. ♡</p>
            </div>
            <form action="mailto:hello@coscocafe.com" method="post" encType="text/plain">
              <div className="reservation-fields">
                <label className="reservation-field">
                  <span className="sr-only">Your name</span>
                  <span aria-hidden="true">♙</span>
                  <input name="name" type="text" placeholder="Your Name *" required />
                </label>
                <label className="reservation-field">
                  <span className="sr-only">Your phone number</span>
                  <span aria-hidden="true">☎</span>
                  <input name="phone" type="tel" placeholder="Your Phone Number *" required />
                </label>
                <label className="reservation-field">
                  <span className="sr-only">Date of visit</span>
                  <span aria-hidden="true">▦</span>
                  <input name="date" type="date" min={minimumDate} aria-label="Date of visit" required />
                </label>
                <label className="reservation-field">
                  <span aria-hidden="true">◷</span>
                  <select name="time" aria-label="Preferred time slot" defaultValue="" required>
                    <option value="" disabled>Preferred Time Slot *</option>
                    <option>8:00 AM – 10:00 AM</option>
                    <option>10:00 AM – 12:00 PM</option>
                    <option>12:00 PM – 2:00 PM</option>
                    <option>2:00 PM – 4:00 PM</option>
                    <option>4:00 PM – 6:00 PM</option>
                    <option>6:00 PM – 8:00 PM</option>
                    <option>8:00 PM – 11:00 PM</option>
                  </select>
                </label>
                <label className="reservation-field">
                  <span aria-hidden="true">♟</span>
                  <select name="guests" aria-label="Number of guests" defaultValue="" required>
                    <option value="" disabled>Number of Guests *</option>
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3–4 Guests</option>
                    <option>5–6 Guests</option>
                    <option>7 or more Guests</option>
                  </select>
                </label>
                <label className="reservation-field reservation-requests">
                  <span aria-hidden="true">✎</span>
                  <textarea name="requests" placeholder="Special Requests (Optional) — e.g. Birthday, Anniversary" />
                </label>
              </div>
              <button className="reservation-submit" type="submit">➤ &nbsp; Send Reservation Request</button>
              <p className="reservation-privacy">♟ &nbsp; Your information is safe with us. We’ll contact you soon.</p>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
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
      <div className="promo-features">
        <span>☕<small>Premium Coffee</small></span>
        <span>♧<small>Fresh Bakes</small></span>
        <span>♡<small>Cozy Ambience</small></span>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    ["Ananya Sharma", "photo-1494790108377-be9c29b29330", "COSCO is my happy place! The coffee and ambience are just perfect."],
    ["Rohan Mehta", "photo-1500648767791-00dcc994a43e", "Amazing experience! Definitely coming back."],
    ["Diya Kapoor", "photo-1534528741775-53994a69daeb", "Aesthetic cafe with the best coffee in town!"]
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

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>☕ COSCO</h2>
          <span>C A F É</span>
          <p>Sip. Snack. Indulge.</p>
          <p>◎  f  ◎  ♡</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/menu">Menu</a>
          <a href="/story">Our Story</a>
          <a href="/#gallery">Gallery</a>
          <a href="/contact">Contact</a>
        </div>

        <div>
          <h3>Visit Us</h3>
          <p>⌖ 123 Coffee Lane,<br />Your City</p>
          <p>◷ Mon - Sun: 8 AM - 11 PM</p>
        </div>

        <div>
          <h3>Newsletter</h3>
          <p>Get the latest updates & offers.</p>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your Email Address" required />
            <button type="submit">➤</button>
          </form>
        </div>
      </div>

      <div className="copyright">
        <span>© 2026 COSCO Café. All rights reserved.</span>
        <span>Made with ♡ for coffee lovers</span>
      </div>
    </footer>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "");
  const isMenuPage = currentPath === "/menu";

  if (currentPath === "/reserve") {
    return (
      <>
        <CursorEffects />
        <Navbar currentPage="reserve" />
        <ReservationPage />
      </>
    );
  }

  if (currentPath === "/story") {
    return (
      <>
        <CursorEffects />
        <Navbar currentPage="story" />
        <StoryPage />
        <Footer />
      </>
    );
  }

  if (currentPath === "/contact") {
    return (
      <>
        <CursorEffects />
        <Navbar currentPage="contact" />
        <ContactPage />
      </>
    );
  }

  if (isMenuPage) {
    return (
      <>
        <CursorEffects />
        <Navbar currentPage="menu" />
        <main className="menu-page">
          <MenuPageHero />
          <Menu fullPage />
          <MenuPagePromo />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <CursorEffects />
      <Navbar />
      <Hero />
      <Speciality />
      <OurStory />
      <Menu />
      <Promo />
      <Reviews />
      <Instagram />
      <Footer />
    </>
  );
}

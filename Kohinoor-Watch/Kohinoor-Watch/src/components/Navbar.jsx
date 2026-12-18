
import { useState } from "react";

export default function Navbar({
  cartCount = 0,
  isAboutPage = false,
  isCartPage = false,
  isCollectionsPage = false,
  isContactPage = false,
  isInnerPage = false
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const homePath = isInnerPage ? "/" : "";
  const aboutHref = isAboutPage ? "#about-page" : `${homePath}#about`;
  const collectionsHref = isCollectionsPage
    ? "#all-watches"
    : "/collections";
  const contactHref = isContactPage ? "#contact-page" : "/contact";
  const featuresHref = isInnerPage ? "/#features" : "#features";

  return (
    <header className="site-header">
      <nav className="navbar container">

        <a href={`${homePath}#home`} className="brand-logo" onClick={closeMenu}>
          <span className="brand-fallback">
            Kohinoor
            <small>Watches</small>
          </span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href={`${homePath}#home`} className="nav-link" onClick={closeMenu}>Home</a>
          <a
            href={collectionsHref}
            className="nav-link"
            aria-current={isCollectionsPage ? "page" : undefined}
            onClick={closeMenu}
          >
            Collections
          </a>
          <a
            href={aboutHref}
            className="nav-link"
            aria-current={isAboutPage ? "page" : undefined}
            onClick={closeMenu}
          >
            About
          </a>
          <a href={featuresHref} className="nav-link" onClick={closeMenu}>Features</a>
          <a
            href={contactHref}
            className="nav-link"
            aria-current={isContactPage ? "page" : undefined}
            onClick={closeMenu}
          >
            Contact
          </a>
        </div>

        <a
          href="/cart"
          className="bag-link"
          aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          aria-current={isCartPage ? "page" : undefined}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l1.2 13H3.8L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="bag-count">{cartCount}</span>
        </a>

      </nav>
    </header>
  );
}

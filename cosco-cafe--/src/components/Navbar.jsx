
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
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
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-current" : ""}>
          Home
        </NavLink>
        <NavLink to="/menu" end className={({ isActive }) => isActive ? "nav-current" : ""}>
          Menu
        </NavLink>
        <NavLink to="/story" end className={({ isActive }) => isActive ? "nav-current" : ""}>
          Our Story
        </NavLink>
        <NavLink to="/gallery" end className={({ isActive }) => isActive ? "nav-current" : ""}>
          Gallery
        </NavLink>
        <NavLink to="/contact" end className={({ isActive }) => isActive ? "nav-current" : ""}>
          Contact
        </NavLink>
      </div>

      <div className="nav-actions">
        <a className="nav-search" href="/menu" aria-label="Explore the menu">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        </a>

        <a href="/reserve" className="nav-booking">
          Book a Table <span>→</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

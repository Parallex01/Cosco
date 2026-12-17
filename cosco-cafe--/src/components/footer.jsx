
import React from "react";
import { cafeMapsUrl } from "../cafeLocation";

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
          <a href="/gallery">Gallery</a>
          <a href="/contact">Contact</a>
        </div>

        <div>
          <h3>Visit Us</h3>
          <a href={cafeMapsUrl} target="_blank" rel="noreferrer">
            ⌖ View COSCO Café on Google Maps
          </a>
          <p>◷ Mon - Sun: 8 AM - 11 PM</p>
        </div>

        <div>
          <h3>Newsletter</h3>
          <p>Get the latest updates & offers.</p>

          <form
            className="newsletter"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your Email Address"
              required
            />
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

export default Footer;

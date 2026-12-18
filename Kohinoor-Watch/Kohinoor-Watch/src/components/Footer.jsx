
const socialLinks = [
  { name: "X", href: "https://x.com/", type: "x" },
  { name: "LinkedIn", href: "https://www.linkedin.com/", type: "linkedin" },
  { name: "YouTube", href: "https://www.youtube.com/", type: "youtube" },
  { name: "Instagram", href: "https://www.instagram.com/", type: "instagram" },
  { name: "Facebook", href: "https://www.facebook.com/", type: "facebook" },
];

function SocialIcon({ type }) {
  if (type === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 1.2h3.7l-8.1 9.2L24 22h-7.4l-5.8-7.6L4.2 22H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zm-1.3 18.7h2L6.5 3.1H4.3z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.2 8.7H2V22h3.2zM3.6 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M22 13.9c0-4-2.1-5.8-4.9-5.8a4.2 4.2 0 0 0-3.8 2.1V8.7h-3.2V22h3.2v-6.6c0-1.7.3-3.4 2.5-3.4s2.2 2 2.2 3.5V22h3.2z" />
      </svg>
    );
  }

  if (type === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z" />
        <path className="social-icon-cutout" d="m9.6 15.4 6.2-3.4-6.2-3.4z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon-dot" cx="18" cy="6.5" r="1" />
      </svg>
    );
  }

  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.8v8z" />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 3.8A11.4 11.4 0 0 0 2.3 17.6L.8 23.2l5.7-1.5A11.4 11.4 0 0 0 20.2 3.8ZM12 20.4a9.3 9.3 0 0 1-4.7-1.3l-.3-.2-3.4.9.9-3.3-.2-.4A9.3 9.3 0 1 1 12 20.4Zm5.1-7c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.3 1 2.6 1.1 2.8a10.8 10.8 0 0 0 4.2 4.6 14 14 0 0 0 1.4.5c.6.2 1.1.2 1.5.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.3s-.2-.3-.4-.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
    </svg>
  );
}

export default function Footer({ isContactPage = false, isInnerPage = false }) {
  const homePath = isInnerPage ? "/" : "";
  const contactPath = isContactPage ? "#contact-details" : "/contact#contact-details";

  return (
    <footer className="site-footer" id="contact">

      <div className="footer-main container">

        <div className="footer-brand">
          <a href={`${homePath}#home`} className="footer-logo">
            Kohinoor
            <small>WATCHES</small>
          </a>

          <p>
            Own every second.
            <br />
            Wear your legacy.
          </p>
        </div>

        <div className="footer-column">
          <h3>The Company</h3>
          <a href={`${homePath}#about`}>About Us</a>
          <a href={`${homePath}#craftsmanship`}>How It&apos;s Made</a>
          <a href={`${homePath}#collections`}>Collection</a>
          <a href={`${homePath}#craftsmanship`}>Craftsmanship</a>
          <a href={`${homePath}#bestsellers`}>Product</a>
        </div>

        <div className="footer-column">
          <h3>Have a Question?</h3>
          <a href={contactPath}>FAQs</a>
          <a href={contactPath}>Contact Us</a>
          <a href={contactPath}>Help Center</a>
        </div>

        <div className="footer-column footer-social">
          <h3>Social Media</h3>

          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                key={social.type}
                className={`social-icon social-icon-${social.type}`}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon type={social.type} />
              </a>
            ))}
          </div>

          <div className="footer-contact-links">
            <a
              className="footer-contact-icon"
              href="https://wa.me/917351344304"
              aria-label="Message Kohinoor Watches on WhatsApp"
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon type="whatsapp" />
            </a>
            <a
              className="footer-contact-icon"
              href="tel:+917351344304"
              aria-label="Call Kohinoor Watches"
            >
              <SocialIcon type="phone" />
            </a>
            <a className="footer-phone-number" href="tel:+917351344304">
              +91 7351344304
            </a>
          </div>

          <p>For moments worth remembering.</p>
        </div>

      </div>

      <div className="footer-bottom container">
        <span>
          © {new Date().getFullYear()} KOHINOOR WATCHES.
          ALL RIGHTS RESERVED.
        </span>

        <span>CRAFTED FOR ELEGANCE.</span>
      </div>

    </footer>
  );
}

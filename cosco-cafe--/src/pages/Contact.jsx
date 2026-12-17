
import React from "react";
import Footer from "../components/footer";
import { cafeMapsUrl } from "../cafeLocation";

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
    [
      "☎",
      "Call Us",
      "+91 98765 43210",
      "Mon – Sun: 8 AM – 11 PM",
      "tel:+919876543210"
    ],
    [
      "⌖",
      "Visit Us",
      "COSCO Café",
      "Open our location in Google Maps",
      cafeMapsUrl
    ],
    [
      "✉",
      "Email Us",
      "hello@coscocafe.com",
      "",
      "mailto:hello@coscocafe.com"
    ],
    [
      "◎",
      "Follow Us",
      "@coscocafe",
      "Instagram · Facebook · YouTube",
      "https://instagram.com"
    ]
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
            <span
              className="contact-detail-icon"
              aria-hidden="true"
            >
              {icon}
            </span>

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
    <section className="contact-map" aria-label="COSCO Café location">
      <div className="map-location-card">
        <span className="map-location-pin" aria-hidden="true">⌖</span>
        <strong>Find COSCO Café</strong>
        <p>Open our exact location and get directions in Google Maps.</p>
        <a className="map-directions" href={cafeMapsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function ContactMessageForm() {
  return (
    <section className="contact-message">

      <div className="contact-section-heading">
        <span>SEND US A MESSAGE</span>
        <h2>We’re here to help</h2>
      </div>

      <form
        action="mailto:hello@coscocafe.com"
        method="post"
        encType="text/plain"
      >
        <div className="contact-form-row">

          <label>
            <span className="sr-only">Your name</span>
            <input
              name="name"
              type="text"
              placeholder="Your Name *"
              required
            />
          </label>

          <label>
            <span className="sr-only">Your email</span>
            <input
              name="email"
              type="email"
              placeholder="Your Email *"
              required
            />
          </label>

        </div>

        <label>
          <span className="sr-only">Subject</span>
          <input
            name="subject"
            type="text"
            placeholder="Subject"
          />
        </label>

        <label>
          <span className="sr-only">Your message</span>
          <textarea
            name="message"
            placeholder="Your Message..."
            required
          />
        </label>

        <button className="contact-submit" type="submit">
          ➤ &nbsp; Send Message
        </button>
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

        <div className="contact-signoff">
          ♡ &nbsp; We can’t wait to hear from you! &nbsp; ♡
        </div>

      </main>

      <Footer />
    </>
  );
}

export default ContactPage;

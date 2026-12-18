import { useEffect, useState } from "react";

import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import "./Contact.css";

// Add verified showroom details here when they are available.
const showroom = {
  address: "",
  mapEmbedUrl: "",
  directionsUrl: ""
};

function ContactIcon({ name }) {
  const paths = {
    phone: (
      <path d="M6.6 3.8 9 3.4l1.5 3.7-1.8 1.4a14.6 14.6 0 0 0 6.8 6.8l1.4-1.8 3.7 1.5-.4 2.4a2 2 0 0 1-2.2 1.7A16.7 16.7 0 0 1 4.9 6a2 2 0 0 1 1.7-2.2Z" />
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    location: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    )
  };

  return (
    <svg
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export default function Contact({ cartCount = 0 }) {
  const [formStatus, setFormStatus] = useState(null);

  useEffect(() => {
    document.title = "Contact Kohinoor Watches | Get in Touch";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      setFormStatus({
        type: "error",
        message: "Please complete each field with a valid email address."
      });
      return;
    }

    const email = new FormData(form).get("email").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid email address."
      });
      return;
    }

    setFormStatus({
      type: "notice",
      message:
        "Your details are valid, but this form is not connected to a messaging service. Nothing has been sent; please email support@kohinoorwatches.com."
    });
  };

  return (
    <div className="contact-page">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} isContactPage isInnerPage />

      <main>
        <section
          className="contact-hero"
          id="contact-page"
          aria-labelledby="contact-hero-title"
        >
          <div className="contact-hero-visual" aria-hidden="true" />
          <div className="contact-hero-copy" data-reveal="up">
            <span className="eyebrow">GET IN TOUCH</span>
            <h1 id="contact-hero-title">
              CONTACT
              <br />
              <span>US</span>
            </h1>
            <p>
              We&apos;re here to help you.
              <br />
              Reach out anytime.
            </p>
          </div>
          <a className="contact-scroll-link" href="#contact-details">
            <span aria-hidden="true">↓</span>
            <span>CONTINUE</span>
          </a>
        </section>

        <section
          className="contact-details"
          id="contact-details"
          aria-label="Contact details and message form"
        >
          <div className="contact-information" data-reveal="up">
            <span className="contact-kicker">WE&apos;RE HERE FOR YOU</span>
            <h2>Our Contact Details</h2>

            <div className="contact-detail-list">
              <div className="contact-detail">
                <ContactIcon name="phone" />
                <div>
                  <span className="contact-detail-label">PHONE</span>
                  <a href="tel:+919876565431">+91 98765 65431</a>
                  <span className="contact-detail-note">
                    Mon - Sat | 9:00 AM - 7:30 PM
                  </span>
                </div>
              </div>

              <div className="contact-detail">
                <ContactIcon name="email" />
                <div>
                  <span className="contact-detail-label">EMAIL</span>
                  <a href="mailto:support@kohinoorwatches.com">
                    support@kohinoorwatches.com
                  </a>
                  <span className="contact-detail-note">
                    We reply within 24 hrs.
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-wordmark" aria-hidden="true">
              KOHINOOR
            </div>
          </div>

          <div className="contact-form-panel" data-reveal="up">
            <span className="contact-kicker">A PERSONAL NOTE</span>
            <h2>Send Us a Message</h2>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-fields">
                <label className="contact-field">
                  <span>Your Name</span>
                  <input
                    autoComplete="name"
                    name="name"
                    placeholder="How should we address you?"
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Your Email</span>
                  <input
                    autoComplete="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="contact-field contact-field-wide">
                  <span>Subject</span>
                  <input
                    name="subject"
                    placeholder="What can we help you with?"
                    required
                  />
                </label>

                <label className="contact-field contact-field-wide">
                  <span>Your Message</span>
                  <textarea
                    name="message"
                    placeholder="Write your message here..."
                    rows="4"
                    required
                  />
                </label>
              </div>

              <div className="contact-form-actions">
                <button className="contact-submit" type="submit">
                  SEND MESSAGE <span aria-hidden="true">→</span>
                </button>
                <span className="contact-response-note">
                  We aim to reply within 24 hours.
                </span>
              </div>

              {formStatus && (
                <p
                  className={`contact-form-status is-${formStatus.type}`}
                  role={formStatus.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {formStatus.message}
                </p>
              )}
            </form>
          </div>
        </section>

        <section className="contact-find" aria-labelledby="contact-find-title">
          <div className="contact-find-inner">
            <div className="contact-find-copy" data-reveal="up">
              <span className="contact-kicker">A PLACE TO DISCOVER</span>
              <h2 id="contact-find-title">Find Us</h2>

              <div className="showroom-detail">
                <ContactIcon name="location" />
                <div>
                  <h3>Our Showroom</h3>
                  <p>
                    {showroom.address ||
                      "Our showroom address is being confirmed. Please contact our team before planning a visit."}
                  </p>
                </div>
              </div>

              <div className="showroom-detail">
                <ContactIcon name="clock" />
                <div>
                  <h3>Business Hours</h3>
                  <p>MON - SAT: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              {showroom.directionsUrl ? (
                <a
                  className="directions-button"
                  href={showroom.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GET DIRECTIONS <span aria-hidden="true">→</span>
                </a>
              ) : (
                <button
                  className="directions-button"
                  type="button"
                  disabled
                  title="Directions will be available once the showroom location is confirmed."
                >
                  GET DIRECTIONS <span aria-hidden="true">→</span>
                </button>
              )}
            </div>

            <div className="contact-map" data-reveal="up">
              {showroom.mapEmbedUrl ? (
                <iframe
                  title="Google Maps showing the Kohinoor Watches showroom"
                  src={showroom.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div
                  className="contact-map-placeholder"
                  role="img"
                  aria-label="Showroom map will appear after a verified location is added"
                >
                  <ContactIcon name="location" />
                  <span>SHOWROOM LOCATION TO BE CONFIRMED</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer isContactPage isInnerPage />
    </div>
  );
}

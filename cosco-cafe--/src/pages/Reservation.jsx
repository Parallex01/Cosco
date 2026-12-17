
import React from "react";
import Footer from "../components/footer";

function ReservationPage() {
  const today = new Date();

  const minimumDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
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
              <div>
                <span>▦</span>
                <strong>Easy Booking</strong>
              </div>

              <div>
                <span>♟</span>
                <strong>
                  Perfect for
                  <br />
                  Friends & Family
                </strong>
              </div>

              <div>
                <span>☆</span>
                <strong>
                  A Cozy
                  <br />
                  Experience
                </strong>
              </div>
            </div>

            <p className="reservation-mood">
              Good Food. Good Mood. ♡
            </p>

          </section>

          <section className="reservation-form-card">

            <div className="reservation-form-heading">
              <span>TABLE RESERVATION INQUIRY</span>
              <h2>Plan a lovely visit</h2>
              <p>
                Fill in the details below and we’ll get back to you shortly. ♡
              </p>
            </div>

            <form
              action="mailto:hello@coscocafe.com"
              method="post"
              encType="text/plain"
            >

              <div className="reservation-fields">

                <label className="reservation-field">
                  <span className="sr-only">Your name</span>
                  <span aria-hidden="true">♙</span>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name *"
                    required
                  />
                </label>

                <label className="reservation-field">
                  <span className="sr-only">Your phone number</span>
                  <span aria-hidden="true">☎</span>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Your Phone Number *"
                    required
                  />
                </label>

                <label className="reservation-field">
                  <span className="sr-only">Date of visit</span>
                  <span aria-hidden="true">▦</span>
                  <input
                    name="date"
                    type="date"
                    min={minimumDate}
                    aria-label="Date of visit"
                    required
                  />
                </label>

                <label className="reservation-field">
                  <span aria-hidden="true">◷</span>
                  <select
                    name="time"
                    aria-label="Preferred time slot"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Preferred Time Slot *
                    </option>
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
                  <select
                    name="guests"
                    aria-label="Number of guests"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Number of Guests *
                    </option>
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3–4 Guests</option>
                    <option>5–6 Guests</option>
                    <option>7 or more Guests</option>
                  </select>
                </label>

                <label className="reservation-field reservation-requests">
                  <span aria-hidden="true">✎</span>
                  <textarea
                    name="requests"
                    placeholder="Special Requests (Optional) — e.g. Birthday, Anniversary"
                  />
                </label>

              </div>

              <button className="reservation-submit" type="submit">
                ➤ &nbsp; Send Reservation Request
              </button>

              <p className="reservation-privacy">
                ♟ &nbsp; Your information is safe with us. We’ll contact you soon.
              </p>

            </form>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default ReservationPage;

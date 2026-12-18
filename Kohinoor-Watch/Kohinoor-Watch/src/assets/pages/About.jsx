import { useEffect } from "react";

import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import "./About.css";

const milestones = [
  {
    year: "1958",
    title: "A Dream Begins",
    description:
      "It all started with a vision — to craft watches that stand the test of time."
  },
  {
    year: "2000",
    title: "A New Era",
    description:
      "With innovation and modern design, Kohinoor Watches reached new horizons."
  },
  {
    year: "Today",
    title: "A Global Presence",
    description:
      "Carrying forward our legacy, we continue to inspire elegance across generations."
  }
];

const craftValues = [
  { icon: "◇", label: "Premium Materials" },
  { icon: "⚙", label: "Precision Craftsmanship" },
  { icon: "⬡", label: "Timeless Durability" }
];

export default function About({ cartCount = 0 }) {
  useEffect(() => {
    document.title = "Our Story | Kohinoor Watches";
  }, []);

  return (
    <div className="about-page">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} isAboutPage isInnerPage />

      <main>
        <section
          className="about-hero"
          id="about-page"
          aria-labelledby="about-title"
        >
          <div className="about-hero-image" aria-hidden="true" />
          <div className="about-hero-shade" aria-hidden="true" />

          <div className="about-hero-copy" data-reveal="left">
            <span className="about-eyebrow">
              <span aria-hidden="true">◇</span>
              OUR STORY
              <span className="about-eyebrow-rule" aria-hidden="true" />
            </span>
            <h1 id="about-title">
              <span className="about-title-line">A Legacy</span>
              <span className="about-title-line">of Timeless Elegance</span>
            </h1>
            <p>
              Kohinoor Watches is more than a brand —
              <br />
              it&apos;s a symbol of craftsmanship, heritage
              <br />
              and a passion for perfection.
            </p>
            <a className="about-outline-button" href="#our-journey">
              Explore Our Journey <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section
          className="about-journey"
          id="our-journey"
          aria-label="The Kohinoor story through the years"
        >
          <div className="about-journey-image" data-reveal="zoom">
            <img
              src="/image/2m.png"
              alt="Kohinoor classic watch on burgundy velvet"
              loading="lazy"
            />
          </div>

          <ol className="about-timeline">
            {milestones.map((milestone) => (
              <li className="about-milestone" key={milestone.year}>
                <span className="about-milestone-year">{milestone.year}</span>
                <div>
                  <h2>{milestone.title}</h2>
                  <p>{milestone.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-craft">
          <div
            className="about-craft-image"
            role="img"
            aria-label="Kohinoor timepiece displayed against burgundy velvet"
          />
          <div className="about-craft-content" data-reveal="left">
            <span className="about-eyebrow">
              <span aria-hidden="true">◇</span>
              MADE TO LAST
              <span className="about-eyebrow-rule" aria-hidden="true" />
            </span>
            <h2>Crafted with Passion</h2>
            <p>
              From the finest materials to the smallest details, every Kohinoor
              watch is a celebration of precision, care and timeless design.
            </p>

            <div className="about-values">
              {craftValues.map((value) => (
                <div className="about-value" key={value.label}>
                  <span className="about-value-icon" aria-hidden="true">
                    {value.icon}
                  </span>
                  <span>{value.label}</span>
                </div>
              ))}
            </div>

            <a className="about-outline-button" href="#about-legacy">
              Discover Our Craft <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="about-legacy" id="about-legacy">
          <div className="about-legacy-image" data-reveal="zoom">
            <img
              src="/image/1.png"
              alt="Kohinoor luxury gold watch"
              loading="lazy"
            />
          </div>
          <div className="about-legacy-content" data-reveal="up">
            <span className="about-eyebrow">
              <span aria-hidden="true">◇</span>
              MORE THAN A WATCH
              <span className="about-eyebrow-rule" aria-hidden="true" />
            </span>
            <h2>
              A Timeless
              <br />
              Companion
            </h2>
            <p>
              At Kohinoor, we believe a watch is not just a timekeeper, but a
              companion for life&apos;s greatest moments.
            </p>
            <a className="about-outline-button" href="/contact">
              Be a Part of Our Story <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <Footer isInnerPage />
    </div>
  );
}
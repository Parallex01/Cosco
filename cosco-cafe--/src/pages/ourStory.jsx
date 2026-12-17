import { useEffect, useRef, useState } from "react";

const stories = [
  {
    number: "01",
    title: "ROOTED IN TOGETHERNESS",
    lead: "Because happiness was always better when shared.",
    paragraphs: [
      "Remember those evenings when time seemed to slow down? When conversations had no ending, laughter filled the room, and nobody was in a hurry to leave?",
      "That is the feeling we wanted to bring to COSCO.",
      "A place where strangers become familiar faces, friends become family, and every visit feels a little like coming home.",
    ],
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Friends sharing a meal around a table",
    note: "Happiness is better when shared",
  },
  {
    number: "02",
    title: "A CUP FULL OF MEMORIES",
    lead: "From the comfort of chai to the love of coffee.",
    paragraphs: [
      "India has always had a beautiful relationship with its cups.",
      "From the first morning chai to late-night conversations over coffee, every sip carries a memory.",
      "At COSCO, we celebrate that familiar warmth while bringing our own little twist to the experience.",
      "Because traditions may evolve, but the feeling of comfort never changes.",
    ],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Freshly brewed coffee served in a warm cafe",
    note: "A cup full of memories",
  },
  {
    number: "03",
    title: "MADE WITH DIL SE",
    lead: "Some things are better when made with love.",
    paragraphs: [
      "In our culture, hospitality is more than serving someone. It is making them feel welcome.",
      "It is remembering their favourite order, sharing a little extra, and making sure nobody leaves without a smile.",
      "That is the spirit we want in everything we serve and every experience we create.",
    ],
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Barista pouring steamed milk into a coffee",
    note: "Made with love",
  },
  {
    number: "04",
    title: "NOT JUST A PLACE, A FEELING",
    lead: "A little corner for life's beautiful moments.",
    paragraphs: [
      "For the friends who meet after months. For the conversations that turn into hours. For the dreamers who find inspiration in quiet corners.",
      "For every person looking for a moment away from the rush of everyday life.",
      "COSCO is here to make room for all those moments.",
    ],
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "A welcoming cafe interior with warm natural light",
    note: "A little corner for life's moments",
  },
];

function StoryPage() {
  const storyRef = useRef(null);
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    const storySections =
      storyRef.current?.querySelectorAll(".cosco-story-chapter");

    if (!storySections?.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (!visibleSections.length) {
          return;
        }

        const mostVisibleSection = visibleSections.reduce((current, entry) =>
          entry.intersectionRatio > current.intersectionRatio ? entry : current,
        );
        setActiveStory(Number(mostVisibleSection.target.dataset.storyIndex));
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    storySections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigateToStory = (index) => {
    const section = storyRef.current?.querySelector(
      `[data-story-index="${index}"]`,
    );

    section?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
  };

  return (
    <main className="cosco-story-page">
      <header className="cosco-story-intro">
        <p className="cosco-story-kicker">OUR STORY</p>
        <h1>Some Feelings Never Need Words.</h1>
        <p className="cosco-story-intro-copy">
          In India, some of our most beautiful memories begin with a simple cup.
        </p>
        <p className="cosco-story-intro-copy">
          A cup of chai shared with family. Endless conversations with friends.
          Rain falling outside the window while someone prepares your favourite
          drink.
        </p>
        <p className="cosco-story-intro-copy">
          We grew up believing that the best moments in life are never really
          about what is on the table. They are about the people sitting around
          it.
        </p>
        <p className="cosco-story-intro-copy">
          And somewhere between those familiar feelings and countless little
          memories, the idea of COSCO Café was born.
        </p>
        <a className="cosco-story-scroll-link" href="#cosco-story-journey">
          <span>Take the slow way</span>
          <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section
        className="cosco-story-journey"
        id="cosco-story-journey"
        ref={storyRef}
        aria-label="The COSCO coffee story"
      >
        <div className="cosco-story-chapters">
          {stories.map((story, index) => (
            <article
              className={`cosco-story-chapter${activeStory === index ? " is-active" : ""}`}
              data-story-index={index}
              key={story.number}
              aria-labelledby={`cosco-story-heading-${index}`}
            >
              <p className="cosco-story-chapter-number">
                <span>{story.number}</span>
                <span className="cosco-story-chapter-rule" aria-hidden="true" />
                <span>THE COSCO WAY</span>
              </p>
              <h2 id={`cosco-story-heading-${index}`}>{story.title}</h2>
              <p className="cosco-story-chapter-lead">{story.lead}</p>
              {story.paragraphs.map((paragraph) => (
                <p className="cosco-story-description" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <p className="cosco-story-note">{story.note}</p>
            </article>
          ))}
        </div>

        <aside className="cosco-story-visual" aria-label="Story photographs">
          <div className="cosco-story-laptop">
            <div className="cosco-story-laptop-lid">
              <div className="cosco-story-laptop-camera" aria-hidden="true" />
              <div className="cosco-story-laptop-screen">
                {stories.map((story, index) => (
                  <img
                    className={`cosco-story-screen-image${activeStory === index ? " is-active" : ""}`}
                    src={story.image}
                    alt={activeStory === index ? story.imageAlt : ""}
                    aria-hidden={activeStory !== index}
                    key={story.number}
                  />
                ))}
                <div className="cosco-story-screen-shade" aria-hidden="true" />
                <div className="cosco-story-screen-caption" aria-live="polite">
                  <span>{stories[activeStory].number} / 04</span>
                  <p>{stories[activeStory].note}</p>
                </div>
              </div>
            </div>
            <div className="cosco-story-laptop-base" aria-hidden="true">
              <span />
            </div>
          </div>

          <nav className="cosco-story-progress" aria-label="Jump to a story">
            {stories.map((story, index) => (
              <button
                className={`cosco-story-progress-button${activeStory === index ? " is-active" : ""}`}
                type="button"
                key={story.number}
                onClick={() => navigateToStory(index)}
                aria-label={`Go to ${story.number}: ${story.title}`}
                aria-current={activeStory === index ? "step" : undefined}
              >
                <span className="cosco-story-progress-number">
                  {story.number}
                </span>
                <span className="cosco-story-progress-track" aria-hidden="true">
                  <span />
                </span>
                <span className="cosco-story-progress-title">{story.title}</span>
              </button>
            ))}
          </nav>
          <p className="cosco-story-visual-caption">
            Good things take a little time.
          </p>
        </aside>
      </section>

      <section className="cosco-story-promise">
        <p className="cosco-story-kicker">OUR PROMISE</p>
        <h2>We don&apos;t just serve coffee. We celebrate togetherness.</h2>
        <p>Because home is not always a place.</p>
        <p>
          Sometimes, it is a feeling. A familiar conversation. A warm cup. A
          table full of laughter.
        </p>
        <p>And we hope you find a little bit of that feeling at COSCO Café.</p>
      </section>

      <section className="cosco-story-closing">
        <span className="cosco-story-closing-mark" aria-hidden="true">
          C
        </span>
        <p className="cosco-story-kicker">COSCO CAFÉ</p>
        <h2>A LITTLE TASTE OF HOME. A LOT OF LOVE.</h2>
        <p>Come as you are. Bring your people. Create your memories.</p>
        <p className="cosco-story-closing-tagline">
          COSCO CAFÉ — WHERE EVERY CUP BRINGS PEOPLE CLOSER.
        </p>
        <a href="/menu" className="cosco-story-closing-link">
          Find your favourite
          <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}

export default StoryPage;

import PulseLine from "../components/PulseLine";
import "./Home.css";

/**
 * Homepage — Dr. Maya Ellison, keynote speaker on decision-making
 * under pressure. Standalone page: drop at your root route ("/").
 */
export default function Home() {
  return (
    <div className="site">

      <main>
        <section className="hero">
          <div className="hero-inner">
            <p className="eyebrow"> Speaker — Decision-Making Under Pressure</p>
            <h1 className="hero-title">
              What separates people who <em>freeze</em> from people who <em>act</em>, in the
              moments that matter most.
            </h1>
            <p className="hero-sub">
              Fifteen years in emergency trauma medicine taught Dr. Maya Ellison how the best
              teams make clear decisions when the stakes are highest. Now she brings that field
              research to leadership teams, conference stages, and boardrooms.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/events">
                Book Maya for your event
              </a>
              <a className="btn btn-ghost" href="#reel">
                Watch the speaker reel
              </a>
            </div>
          </div>
          <PulseLine className="hero-pulse" />
        </section>

        <section className="stats">
          <div className="stats-inner">
            <div className="stat">
              <span className="stat-number">15</span>
              <span className="stat-label">Years as an ER trauma physician</span>
            </div>
            <div className="stat">
              <span className="stat-number">210+</span>
              <span className="stat-label">Keynotes delivered worldwide</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.2M</span>
              <span className="stat-label">Views on her TEDx talk</span>
            </div>
            <div className="stat">
              <span className="stat-number">30</span>
              <span className="stat-label">Countries she has spoken in</span>
            </div>
          </div>
        </section>

        <section className="about">
          <div className="about-media" aria-hidden="true">
          </div>
          <div className="about-copy">
            <p className="eyebrow">The short version</p>
            <h2 className="section-title">From the trauma bay to the boardroom</h2>
            <p>
              Dr. Ellison spent a decade and a half running emergency rooms during the moments
              no one plans for. She now translates that field research into a practical
              framework leaders use to decide faster, communicate clearer, and hold their team
              together when pressure spikes.
            </p>
            <p>Her talks are built for rooms that need more than motivation — they need a method.</p>
          </div>
        </section>

        <PulseLine className="divider-pulse" />

        <section className="topics">
          <p className="eyebrow center">Signature talks</p>
          <h2 className="section-title center">Three talks. One underlying method.</h2>
          <div className="topics-grid">
            <article className="topic-card">
              <span className="topic-label">Talk</span>
              <h3>Decisions in the Red Zone</h3>
              <p>How to think clearly and act decisively when time is short and stakes are high.</p>
            </article>
            <article className="topic-card">
              <span className="topic-label">Talk</span>
              <h3>Building the Resilient Team</h3>
              <p>The habits that let teams stay steady, communicate well, and recover fast under strain.</p>
            </article>
            <article className="topic-card">
              <span className="topic-label">Talk</span>
              <h3>Leading Through the Crisis You Didn't Plan For</h3>
              <p>A field-tested playbook for leaders navigating disruption, layoffs, or sudden change.</p>
            </article>
          </div>
        </section>

        <section className="quote">
          <blockquote>
            Maya didn't just speak to our leadership offsite — she gave us a framework we still
            use in every crisis meeting a year later.
          </blockquote>
          <p className="quote-attribution">VP of Operations, national retail chain</p>
        </section>

        <section className="cta-band">
          <h2>Ready to bring this to your stage?</h2>
          <p>Check upcoming availability or request a custom date for your event.</p>
          <a className="btn btn-primary" href="/events">
            View the speaking calendar
          </a>
        </section>
      </main>

    </div>
  );
}

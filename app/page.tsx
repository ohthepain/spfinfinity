import Link from "next/link";
import { Footer, Header, ProductBottle } from "./site-components";

const wearability = [
  "Lightweight",
  "Rapid dry-down",
  "Natural finish",
  "Invisible across skin tones",
  "Comfortable around the eyes",
  "No pilling beneath makeup",
];

export default function Home() {
  return (
    <main>
      <Header />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Smart protection, made in Sweden</p>
          <h1>
            The highest SPF.
            <br />
            <em>The easiest to wear.</em>
          </h1>
          <p className="hero-lede">
            The sunscreen designed around a simple truth: protection only works when you wear it.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#start">
              Start now <span>↗</span>
            </a>
            <Link className="text-link" href="/aging-and-the-sun">
              The honest science <span>→</span>
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="SPF infinity daily sunscreen bottle">
          <div className="sun-disc" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <ProductBottle />
          <p className="visual-note">
            <span>01</span> Daily broad-spectrum protection
          </p>
        </div>
        <p className="hero-side-note">Sunscreen, without the sunscreen feeling.</p>
      </section>

      <section className="truth-strip" aria-label="Our position">
        <p>There is no anti-aging.</p>
        <p>There is protecting your skin.</p>
        <span>SPF∞</span>
      </section>

      <section className="manifesto section-pad">
        <div>
          <p className="section-number">01 — The truth</p>
        </div>
        <div className="manifesto-copy">
          <h2>
            We don’t reverse time.
            <br />
            We respect it.
          </h2>
          <p className="large-copy">
            Sun protection is one of the most effective things you can do to reduce preventable signs of skin aging. Not
            erase. Not reverse. Reduce. That distinction matters.
          </p>
          <p>
            Nothing blocks every ray. SPF∞ is being developed for the highest verified broad-spectrum protection we can
            achieve without creating a product you dread putting on.
          </p>
          <Link className="line-link" href="/aging-and-the-sun">
            Understand sun &amp; skin <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="wear-section section-pad">
        <div className="wear-intro">
          <p className="section-number">02 — The feel</p>
          <h2>
            Almost nothing.
            <br />
            Doing a lot.
          </h2>
          <p>A dry, nearly weightless finish designed to disappear into real mornings—not sit on top of them.</p>
          <Link className="button button-light" href="/easy-to-wear">
            Why wearability wins <span>→</span>
          </Link>
        </div>
        <div className="feature-grid">
          {wearability.map((item, index) => (
            <article className="feature-card" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="everywhere section-pad">
        <div className="everywhere-visual">
          <div className="bottle-shadow" />
          <ProductBottle compact />
          <p className="rotate-label">FACE · NECK · HANDS · BODY · REPEAT</p>
        </div>
        <div className="everywhere-copy">
          <p className="section-number">03 — One bottle</p>
          <h2>Your face is not where your skin ends.</h2>
          <p className="large-copy">
            Under the eyes. Across the ears. Down the neck. Over your hands. One considered formula for every exposed
            part of you.
          </p>
          <Link className="line-link" href="/one-bottle">
            One bottle does it all <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="standards section-pad">
        <p className="section-number">04 — Our standard</p>
        <div className="standards-head">
          <h2>
            Protection is a system,
            <br />
            not a number.
          </h2>
          <p>
            We are optimizing the whole product: broad-spectrum performance, photostability, wear resistance, eye
            comfort and a finish you will reapply. Final claims will follow independent testing—not precede it.
          </p>
        </div>
        <div className="standards-row">
          <span>Broad spectrum</span>
          <span>Photostable</span>
          <span>Water resistant</span>
          <span>Wear tested</span>
        </div>
      </section>

      <section className="start-section" id="start">
        <div>
          <p className="eyebrow">The first release</p>
          <h2>
            Start before
            <br />
            you see the signs.
          </h2>
        </div>
        <div className="signup-block">
          <p>Join the first-release list for development notes, testing updates and launch access.</p>
          <form className="signup-form">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input id="email" type="email" placeholder="Email address" required />
            <button type="submit" aria-label="Join first release list">
              Join <span>→</span>
            </button>
          </form>
          <small>No miracle language. No daily spam. Just sunscreen.</small>
        </div>
      </section>

      <Footer />
    </main>
  );
}

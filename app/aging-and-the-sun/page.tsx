import { InfoShell } from "../site-components";

export default function AgingAndTheSun() {
  return (
    <InfoShell
      title={
        <>
          The closest thing to
          <br />
          <em>anti-aging</em> is prevention.
        </>
      }
      intro="You can't reverse aging. But you can slow it down by reducing UV exposure."
      heroClassName="info-hero-meadow"
      hero={
        <figure className="info-meadow" aria-label="A woman sitting peacefully in a sunlit meadow, smelling a flower">
          <img src="/images/aging-meadow-hero.png" alt="" />
        </figure>
      }
    >
      <section className="info-grid section-pad">
        <div className="sticky-heading">
          <p className="section-number">What UV does</p>
          <h2>
            Small exposures.
            <br />
            Long memory.
          </h2>
        </div>
        <div className="article-copy">
          <p className="large-copy">
            Ultraviolet radiation contributes to uneven pigmentation, loss of elasticity, fine lines and other visible
            changes over time. It can also damage skin without producing a sunburn.
          </p>
          <p>
            Broad-spectrum sunscreen helps reduce exposure to both UVA and UVB. It is one part of a sensible system that
            also includes shade, clothing, hats and avoiding intense midday sun.
          </p>
          <aside className="truth-card">
            <span>The honest version</span>
            <p>
              No sunscreen blocks all UV. SPF is not permission to stay in the sun indefinitely. Apply enough, cover
              missed areas and reapply—especially after swimming, sweating or towelling.
            </p>
          </aside>
        </div>
      </section>
      <section className="formula-section section-pad">
        <p className="section-number">The formulation brief</p>
        <h2>
          The film has a job.
          <br />
          You just shouldn’t feel it.
        </h2>
        <div className="formula-columns">
          <p>
            Oil-in-water emulsions can feel lighter, dry faster and be less occlusive than many water-in-oil systems.
            Advanced polymers and film-formers can help distribute UV filters evenly, supporting a continuous protective
            layer without a thick, greasy sensation.
          </p>
          <p>
            The film cannot be eliminated—it is part of how protection works. The formulation challenge is to make that
            film even, resilient and barely noticeable in ordinary wear.
          </p>
        </div>
        <div className="pull-quote">
          “Best protection” includes adherence. A stronger sunscreen sitting unused provides no protection.
        </div>
      </section>
      <section className="balance-section section-pad">
        <p className="section-number">Our target</p>
        <div>
          <h2>
            Not a vanity number.
            <br />A better daily outcome.
          </h2>
          <p>
            Chasing the highest possible laboratory SPF can demand more filters, solvents or film-formers, sometimes
            increasing weight, shine or irritation. Our target is the highest verified broad-spectrum protection
            achievable while meeting a strict zero-grease sensory standard.
          </p>
          <p className="testing-note">
            Specific SPF, UVA, water-resistance and wear claims will be published only after the final formula completes
            appropriate independent testing.
          </p>
        </div>
      </section>
    </InfoShell>
  );
}

import { InfoShell } from "../site-components";

const specs = [
  ["Lightweight", "A low-drag texture designed to spread easily without a heavy, occlusive feel."],
  ["Rapid dry-down", "Settles quickly so protection becomes part of the morning—not the whole morning."],
  ["Natural finish", "Neither deliberately dewy nor aggressively matte. Skin that looks like skin."],
  [
    "Invisible",
    "Designed to blend across skin tones without a visible white cast; final formula to be tested on diverse skin.",
  ],
  [
    "Eye-area comfort",
    "Designed for careful use around the orbital area, without implying zero irritation for every person.",
  ],
  ["Makeup compatible", "Engineered to layer cleanly with skincare and makeup, minimizing pilling in use tests."],
  [
    "Wear resistant",
    "A resilient film designed to retain protection through ordinary rubbing, sweat and daily movement.",
  ],
  [
    "Broad spectrum",
    "Photostable UVA and UVB protection, with final performance claims verified on the finished formula.",
  ],
];

export default function EasyToWear() {
  return (
    <InfoShell
      kicker="03 — Easy to wear"
      title={
        <>
          The best sunscreen is
          <br />
          the one you <em>actually wear.</em>
        </>
      }
      intro="Protection is not only a laboratory result. It is a behavior. SPF∞ is designed to remove the little frictions that make people skip, under-apply or postpone sunscreen."
    >
      <section className="experience section-pad">
        <p className="section-number">The experience standard</p>
        <div className="experience-list">
          {specs.map(([title, copy], i) => (
            <article key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="gym-section section-pad">
        <div>
          <p className="section-number">Real life, included</p>
          <h2>
            At your desk.
            <br />
            Under makeup.
            <br />
            Through the gym.
          </h2>
        </div>
        <p className="large-copy">
          No greasy palms. No obvious shine. No residue gathering in fine lines. No formula that feels fine at 8:00 and
          unbearable by noon. Those are product requirements—not afterthoughts.
        </p>
      </section>
    </InfoShell>
  );
}

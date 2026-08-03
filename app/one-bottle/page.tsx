import { InfoShell, ProductBottle } from "../site-components";

const zones = ["Under eyes", "Face", "Ears", "Neck", "Hands", "Body"];

export default function OneBottle() {
  return (
    <InfoShell kicker="02 — One bottle" title={<>Everywhere the light<br /><em>finds you.</em></>} intro="Good protection should not require a bathroom shelf full of compromises. SPF∞ is conceived as one wearable formula for every exposed part of your skin.">
      <section className="zones section-pad">
        <div className="zones-bottle"><div className="sun-disc" /><ProductBottle compact /></div>
        <div className="zone-list">{zones.map((zone, i) => <div key={zone}><span>{String(i + 1).padStart(2, "0")}</span><h2>{zone}</h2><i>↗</i></div>)}</div>
      </section>
      <section className="routine section-pad">
        <p className="section-number">Make it automatic</p>
        <h2>Apply. Live.<br />Reapply.</h2>
        <div className="routine-steps">
          <article><span>Morning</span><p>Apply generously to exposed skin before you head out. Give it time to form an even film.</p></article>
          <article><span>Through the day</span><p>Reapply regularly and after swimming, sweating, towelling or sustained rubbing.</p></article>
          <article><span>Beyond the bottle</span><p>Add shade, clothing, sunglasses and a hat. Sunscreen is powerful; it is not a force field.</p></article>
        </div>
      </section>
    </InfoShell>
  );
}

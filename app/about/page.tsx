import { Brand, InfoShell } from "../site-components";

export default function About() {
  return (
    <InfoShell kicker="04 — About" title={<>Sunscreen without<br /><em>the mythology.</em></>} intro="SPF∞ is an independent sunscreen project based in Sweden, built around evidence, candour and the everyday reality of wearing sun protection.">
      <section className="about-statement section-pad">
        <div><Brand /></div>
        <div><h2>Honesty is part of the formula.</h2><p className="large-copy">We will tell you what sunscreen can do, what it cannot do and what evidence supports every claim we make.</p><p>We do not believe aging is a problem to solve. We believe people deserve practical ways to care for their skin without fear, shame or impossible promises.</p></div>
      </section>
      <section className="principles section-pad">
        <p className="section-number">Three commitments</p>
        <div className="principle-grid"><article><span>01</span><h2>Evidence before adjectives.</h2><p>Final product claims will follow testing. If the data changes, our language changes.</p></article><article><span>02</span><h2>Wearability is efficacy.</h2><p>A product people avoid is not performing its real-world job, whatever the label says.</p></article><article><span>03</span><h2>Empowerment, not anxiety.</h2><p>The sun is part of life. Protection should help you live it, not make you afraid of it.</p></article></div>
      </section>
      <section className="sweden section-pad"><p>59.3293° N<br />18.0686° E</p><h2>Developed with a Scandinavian instinct for less—but better.</h2></section>
    </InfoShell>
  );
}

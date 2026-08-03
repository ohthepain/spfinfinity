import Link from "next/link";

export function Brand({ infinity = "symbol" }: { infinity?: "symbol" | "word" }) {
  return (
    <span className="brand" aria-label="SPF infinity">
      SPF
      {infinity === "word" ? <span className="brand-infinity">infinity</span> : <span>∞</span>}
    </span>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="announcement">
        <span>Evidence-led sun protection, in development</span>
        <a href="/#start">Join the first release&nbsp; →</a>
      </div>
      <Link href="/" aria-label="SPF infinity home"><Brand /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/aging-and-the-sun">Sun &amp; aging</Link>
        <Link href="/easy-to-wear">Easy to wear</Link>
        <Link href="/one-bottle">One bottle</Link>
        <Link href="/about">About</Link>
      </nav>
      <a className="nav-cta" href="/#start">Start now <span>↗</span></a>
      <details className="mobile-menu">
        <summary aria-label="Open menu">Menu</summary>
        <nav>
          <Link href="/aging-and-the-sun">Sun &amp; aging</Link>
          <Link href="/easy-to-wear">Easy to wear</Link>
          <Link href="/one-bottle">One bottle</Link>
          <Link href="/about">About</Link>
          <a href="/#start">Start now</a>
        </nav>
      </details>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand"><Brand infinity="word" /><p>Maximum protection.<br />Zero hesitation.</p></div>
      <nav aria-label="Footer navigation">
        <Link href="/aging-and-the-sun">Aging and the sun</Link>
        <Link href="/one-bottle">One bottle</Link>
        <Link href="/easy-to-wear">Easy to wear</Link>
        <Link href="/about">About</Link>
      </nav>
      <div className="footer-meta">
        <p>Independent sunscreen project<br />Stockholm, Sweden</p>
        <p>© {new Date().getFullYear()} SPF<span className="infinity-word">infinity</span></p>
      </div>
    </footer>
  );
}

export function ProductBottle({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`product-bottle ${compact ? "compact" : ""}`} aria-hidden="true">
      <div className="bottle-cap"><i /></div>
      <div className="bottle-body">
        <span className="bottle-brand">SPF<i>∞</i></span>
        <span className="bottle-copy">DAILY DEFENCE<br />BROAD SPECTRUM<br />FACE + BODY</span>
        <span className="bottle-size">100 ML / 3.4 FL OZ</span>
      </div>
    </div>
  );
}

export function InfoShell({
  kicker,
  title,
  intro,
  hero,
  heroClassName,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  intro: string;
  hero?: React.ReactNode;
  heroClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <Header />
      <section
        className={["info-hero", heroClassName !== "info-hero-meadow" && "section-pad", heroClassName]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="info-hero-copy">
          <p className="section-number">{kicker}</p>
          <h1>{title}</h1>
          <p className="info-intro">{intro}</p>
        </div>
        {hero ?? <div className="info-sun" />}
      </section>
      {children}
      <section className="page-cta">
        <p>Maximum protection. Zero hesitation.</p>
        <a className="button button-dark" href="/#start">Start now <span>↗</span></a>
      </section>
      <Footer />
    </main>
  );
}

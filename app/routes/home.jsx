import { Link } from "react-router";
import { SiteHeader } from "../components/site-header";

export function meta() {
  return [
    { title: "Modrý život | Malé kroky, velké změny" },
    {
      name: "description",
      content: "Plánuj své cíle a sleduj návyky den po dni.",
    },
  ];
}

export default function Home() {
  return (
    <main className="landing-page">
      <SiteHeader />
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">MALÉ KROKY. VELKÉ ZMĚNY.</p>
        <h1 id="hero-title">Vytvoř si život, ve kterém se ti daří.</h1>
        <p>
          Přehledné tabulky ti pomohou držet se svých návyků, plánů i cílů.
          Začni jednoduše a sleduj, kam tě každý den posune.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/tables">Moje tabulky <span aria-hidden="true">→</span></Link>
          <Link className="button button-outline" to="/tables">Prohlédnout tabulky</Link>
        </div>
        <div className="hero-preview" aria-hidden="true">
          <div className="preview-heading">
            <span className="table-icon blue">▦</span>
            <span><strong>Můj měsíční přehled</strong><small>Tvůj pokrok, den za dnem</small></span>
            <span className="preview-progress">18 / 31 dní</span>
          </div>
          <div className="preview-days">
            {Array.from({ length: 10 }, (_, index) => (
              <span className={index < 7 ? "preview-day checked" : "preview-day"} key={index}>
                {index < 7 ? "✓" : ""}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="features" id="about" aria-labelledby="features-title">
        <p className="eyebrow">JEDNODUŠE A PŘEHLEDNĚ</p>
        <h2 id="features-title">Všechno důležité na jednom místě</h2>
        <p className="features-description">
          Vytvoř si systém, který ti pomůže proměnit záměry v každodenní rutinu.
        </p>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-symbol blue" aria-hidden="true">▦</span>
            <h3>Sleduj své návyky</h3>
            <p>Každý den si zaznamenej malé kroky, které vedou k velké změně.</p>
            <Link to="/tables/muj-mesicni-prehled">Otevřít měsíční přehled →</Link>
          </article>
          <article className="feature-card">
            <span className="feature-symbol green" aria-hidden="true">◎</span>
            <h3>Plánuj své cíle</h3>
            <p>Rozděl si své plány na zvládnutelné úkoly a sleduj pokrok.</p>
            <Link to="/tables/moje-cile">Prohlédnout cíle →</Link>
          </article>
          <article className="feature-card">
            <span className="feature-symbol purple" aria-hidden="true">↗</span>
            <h3>Vytvoř si vlastní přehled</h3>
            <p>Přizpůsob si tabulky přesně tomu, co chceš mít pod kontrolou.</p>
            <Link to="/tables">Všechny tabulky →</Link>
          </article>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <span>© Modrý život</span>
        <span>Malé kroky každý den.</span>
        <Link to="/tables">Přejít k tabulkám</Link>
      </footer>
    </main>
  );
}

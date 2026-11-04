import { Link } from "react-router";
import { SiteHeader } from "../components/site-header";

export function meta() {
  return [
    { title: "O projektu | Modrý život" },
    {
      name: "description",
      content:
        "Zjisti, proč vznikl Modrý život a jak ti pomůže proměnit malé kroky v každodenní návyky.",
    },
  ];
}

export default function About() {
  return (
    <main className="landing-page">
      <SiteHeader />
      <div className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="eyebrow">O PROJEKTU</p>
            <h1 id="about-title">
              Na velké změny nemusíš být sám. Začni malým krokem.
            </h1>
            <p>
              Modrý život je prostor pro tvoje cíle, návyky a každodenní
              pokroky. Pomáhá ti udělat si jasno v tom, na čem ti záleží — a
              postupně se tomu přibližovat.
            </p>
            <Link className="button" to="/tables">
              Začít plánovat <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="about-visual" aria-label="Ukázka malých kroků">
            <div className="about-visual-spark" aria-hidden="true">✳</div>
            <div className="about-note">
              <span className="about-note-icon blue" aria-hidden="true">▦</span>
              <span>
                <small>TVŮJ TÝDENNÍ PŘEHLED</small>
                <strong>Každý krok se počítá</strong>
              </span>
              <span className="about-note-check" aria-hidden="true">✓</span>
            </div>
            <div className="about-progress">
              <div>
                <span>Voda ráno</span>
                <strong>5 z 7 dní</strong>
              </div>
              <div className="about-progress-track" aria-hidden="true">
                <span />
              </div>
              <div className="about-week" aria-label="5 dní splněno ze 7">
                {["P", "Ú", "S", "Č", "P", "S", "N"].map((day, index) => (
                  <span
                    className={index < 5 ? "is-done" : ""}
                    key={`${day}-${index}`}
                  >
                    {index < 5 ? "✓" : day}
                  </span>
                ))}
              </div>
            </div>
            <p className="about-visual-caption">
              Nejde o dokonalost. Jde o to pokračovat.
            </p>
          </div>
        </section>

        <section className="about-purpose" aria-labelledby="purpose-title">
          <p className="eyebrow">PROČ MODRÝ ŽIVOT VZNIKL</p>
          <h2 id="purpose-title">
            Méně tlaku na výkon. Více prostoru pro vlastní tempo.
          </h2>
          <p>
            Naše plány často vypadají skvěle na papíře, ale těžko se drží v
            běžném dni. Proto stavíme na jednoduchosti: rozděl si své záměry
            na malé úkoly, zapisuj si pokrok a vrať se k nim, kdykoli budeš
            chtít. Bez soutěžení a bez výčitek — podle toho, co dává smysl
            právě tobě.
          </p>
        </section>

        <section className="about-pillars" aria-label="Jak Modrý život pomáhá">
          <article className="about-pillar">
            <span className="feature-symbol blue" aria-hidden="true">◎</span>
            <h3>Začni jednoduše</h3>
            <p>
              Vyber si jeden návyk nebo cíl. Nemusíš měnit všechno najednou.
            </p>
          </article>
          <article className="about-pillar">
            <span className="feature-symbol green" aria-hidden="true">✓</span>
            <h3>Všímej si pokroku</h3>
            <p>
              Zaznamenej si malé splněné kroky a uvidíš, jak se skládají v
              celek.
            </p>
          </article>
          <article className="about-pillar">
            <span className="feature-symbol purple" aria-hidden="true">↗</span>
            <h3>Najdi vlastní cestu</h3>
            <p>
              Uprav si přehledy podle sebe a plánuj tak, aby ti to vyhovovalo.
            </p>
          </article>
        </section>

        <section className="about-cta">
          <div>
            <p className="eyebrow">TVŮJ DALŠÍ KROK</p>
            <h2>Co chceš posunout jako první?</h2>
            <p>Začni přehledem, který ti pomůže dostat nápad do každého dne.</p>
          </div>
          <Link className="button" to="/tables">
            Prohlédnout tabulky <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
      <footer className="site-footer">
        <span>© Modrý život</span>
        <span>Malé kroky každý den.</span>
        <Link to="/contact">Ozvi se nám</Link>
      </footer>
    </main>
  );
}

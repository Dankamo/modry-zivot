import { Link } from "react-router";
import { SiteHeader } from "../components/site-header";

export function meta() {
  return [
    { title: "Kontakt | Modrý život" },
    {
      name: "description",
      content: "Ozvi se nám s otázkou, nápadem nebo zpětnou vazbou.",
    },
  ];
}

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(formData.get("subject"));
    const body = encodeURIComponent(
      `Jméno: ${formData.get("name")}\nE-mail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );

    window.location.href = `mailto:hello@modryzivot.cz?subject=${subject}&body=${body}`;
  }

  return (
    <main className="landing-page">
      <SiteHeader />
      <div className="contact-page">
        <section className="contact-intro" aria-labelledby="contact-title">
          <p className="eyebrow">JSME TU PRO TEBE</p>
          <h1 id="contact-title">Každý dobrý nápad začíná rozhovorem.</h1>
          <p>
            Potřebuješ poradit, chceš se podělit o nápad nebo nám jen dát
            vědět, jak se ti Modrý život používá? Napiš nám.
          </p>
        </section>

        <div className="contact-layout">
          <aside className="contact-aside">
            <div className="contact-aside-decoration" aria-hidden="true">
              <span>✳</span>
            </div>
            <p className="contact-aside-label">OZVI SE NÁM</p>
            <h2>Rádi pomůžeme s dalším krokem.</h2>
            <p className="contact-aside-copy">
              Ať řešíš tabulku, máš návrh na zlepšení, nebo se chceš jen na něco
              zeptat — jsme jedno kliknutí daleko.
            </p>
            <a className="contact-email" href="mailto:hello@modryzivot.cz">
              <span className="contact-email-icon" aria-hidden="true">
                @
              </span>
              <span>
                <small>Napiš nám přímo</small>
                <strong>hello@modryzivot.cz</strong>
              </span>
              <span className="contact-email-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <div className="contact-aside-note">
              <span aria-hidden="true">✦</span>
              <p>
                Každá zpráva se počítá. Odpovíme, jakmile to bude možné.
              </p>
            </div>
          </aside>

          <section className="contact-form-card" aria-labelledby="form-title">
            <div className="contact-form-heading">
              <div>
                <p className="eyebrow">KONTAKTNÍ FORMULÁŘ</p>
                <h2 id="form-title">Napiš nám zprávu</h2>
              </div>
              <span aria-hidden="true">✉</span>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  Tvoje jméno
                  <input
                    autoComplete="name"
                    name="name"
                    placeholder="Např. Jana Nováková"
                    required
                  />
                </label>
                <label>
                  E-mail
                  <input
                    autoComplete="email"
                    name="email"
                    placeholder="ty@example.cz"
                    required
                    type="email"
                  />
                </label>
              </div>
              <label>
                Téma zprávy
                <select defaultValue="" name="subject" required>
                  <option disabled value="">
                    Vyber téma
                  </option>
                  <option value="Pomoc s tabulkou">Pomoc s tabulkou</option>
                  <option value="Nápad na vylepšení">Nápad na vylepšení</option>
                  <option value="Zpětná vazba">Zpětná vazba</option>
                  <option value="Jiné">Jiné</option>
                </select>
              </label>
              <label>
                Tvoje zpráva
                <textarea
                  name="message"
                  placeholder="S čím ti můžeme pomoct?"
                  required
                  rows="5"
                />
              </label>
              <button className="button contact-submit" type="submit">
                Připravit e-mail <span aria-hidden="true">↗</span>
              </button>
              <p className="contact-form-note">
                Zpráva se otevře ve tvé e-mailové aplikaci, odkud ji můžeš
                odeslat.
              </p>
            </form>
          </section>
        </div>

        <section className="contact-bottom" aria-label="Další informace">
          <span className="contact-bottom-mark" aria-hidden="true">
            ◆
          </span>
          <p>
            Mezitím můžeš pokračovat v plánování svých malých kroků.
          </p>
          <Link to="/tables">
            Prohlédnout tabulky <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
      <footer className="site-footer">
        <span>© Modrý život</span>
        <span>Malé kroky každý den.</span>
        <Link to="/">Zpět na úvod</Link>
      </footer>
    </main>
  );
}

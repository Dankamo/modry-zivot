import type { Route } from "./+types/home";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tables | Modrý život" },
    {
      name: "description",
      content: "Create and manage tables with your team.",
    },
  ];
}

export default function Home() {
  const [page, setPage] = useState<"home" | "auth">("auth");
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function openAuth(login: boolean) {
    setIsLogin(login);
    setNotice("");
    setPage("auth");
  }

  if (page === "auth") {
    return (
      <main className="auth-page">
        <section className="auth-content" aria-labelledby="auth-title">
          <header className="auth-heading">
            <p className="auth-eyebrow">ÚČET</p>
            <h1 id="auth-title">{isLogin ? "Přihlášení" : "Registrace"}</h1>
            <p className="auth-subtitle">
              {isLogin ? "pokračuj tam, kde jsi skončil" : "začni za okamžik"}
            </p>
          </header>
          <form
            className="auth-form"
            onSubmit={(event) => {
              event.preventDefault();
              setPage("home");
            }}
          >
            <label className="sr-only" htmlFor="username">
              Uživatelské jméno
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="uživatelské jméno"
              required
            />
            <div className="password-field">
              <label className="sr-only" htmlFor="password">
                Heslo
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder="heslo"
                minLength={isLogin ? undefined : 8}
                required
              />
              <button
                className="password-toggle"
                type="button"
                aria-label={showPassword ? "Skrýt heslo" : "Zobrazit heslo"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? "Skrýt" : "Ukázat"}
              </button>
            </div>
            <div className="auth-switch">
              <span>
                {isLogin ? "Ještě nemáš účet?" : "Už máš účet?"}
              </span>{" "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin((current) => !current);
                  setNotice("");
                }}
              >
                {isLogin ? "Zaregistruj se" : "Přihlas se"}
              </button>
            </div>
            <button className="auth-submit" type="submit">
              {isLogin ? "PŘIHLÁSIT SE" : "POKRAČOVAT"}
            </button>
            <p className="auth-notice" role="status" aria-live="polite">
              {notice}
            </p>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="landing-page" id="home">
      <header className="site-header">
        <a className="site-logo" href="#home" aria-label="Modrý život home">
          Logo
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#features">Tables</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="button button-small"
          type="button"
          onClick={() => openAuth(false)}
        >
          <span aria-hidden="true">+</span> Create new table
        </button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Use our table to finish your goals</h1>
        <p>
          Lorem ipsum dolor sit amet et delectus accommodare his consul
          copiosae legendos at vix ad putent delectus delicata usu. Vidit
          dissentiet eos cu eum an brute copiosae hendrerit. Eos erant dolorum
          an. Per facer affert ut.
        </p>
        <div className="hero-actions">
          <button
            className="button"
            type="button"
            onClick={() => openAuth(false)}
          >
            Create new table
          </button>
          <button
            className="button button-outline"
            type="button"
            onClick={() => openAuth(true)}
          >
            My tables
          </button>
        </div>
      </section>

      <section className="features" id="features" aria-labelledby="features-title">
        <p className="features-tagline">Tagline</p>
        <h2 id="features-title">Medium length features headline</h2>
        <p className="features-description" id="about">
          Lorem ipsum dolor sit amet et delectus accommodare.
        </p>
        <div className="feature-grid">
          <article className="feature-card">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" />
            </svg>
            <h3>Fast &amp; Simple</h3>
            <p>Create and manage your table in seconds</p>
            <a href="#contact">Read more</a>
          </article>
          <article className="feature-card">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2v3m0 14v3M4.93 4.93l2.12 2.12m9.9 9.9 2.12 2.12M2 12h3m14 0h3M4.93 19.07l2.12-2.12m9.9-9.9 2.12-2.12" />
            </svg>
            <h3>Work together</h3>
            <p>Share your table with your team and get more done</p>
            <a href="#contact">Read more</a>
          </article>
          <article className="feature-card">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <rect x="3" y="3" width="5" height="5" rx=".5" />
              <rect x="10" y="3" width="5" height="5" rx=".5" />
              <rect x="17" y="3" width="5" height="5" rx=".5" />
              <rect x="3" y="10" width="5" height="5" rx=".5" />
              <rect x="10" y="10" width="5" height="5" rx=".5" />
              <rect x="17" y="10" width="5" height="5" rx=".5" />
              <rect x="3" y="17" width="5" height="5" rx=".5" />
              <rect x="10" y="17" width="5" height="5" rx=".5" />
              <rect x="17" y="17" width="5" height="5" rx=".5" />
            </svg>
            <h3>Secure</h3>
            <p>Your data is safe with us</p>
            <a href="#contact">Read more</a>
          </article>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <span>Modrý život</span>
        <button type="button" onClick={() => openAuth(false)}>
          Create your table
        </button>
      </footer>
    </main>
  );
}
import { neon } from "@neondatabase/serverless";
import type { Route } from "./+types/home";

export async function clientAction({ request }: Route.ClientActionArgs) {
  const formData = await request.formData();
  const username = formData.get("username");
  const password = formData.get("heslo"); // odpovídá name atributu v inputu

  // Zde se připojíme k Neon/Vercel databázi
  const sql = neon(`${import.meta.env.VITE_DATABASE_URL}`);

  // Vložíme username a heslo do tvé tabulky "user"
  await sql('INSERT INTO "user" (username, password_hash) VALUES ($1, $2)', [
    username,
    password,
  ]);

  return { success: true };
}

export default function Home() {
  return (
    <form method="post">
      {/* Ujisti se, že inputy mají správné atributy name */}
      <input
        type="text"
        placeholder="uživatelské jméno"
        name="username"
        required
      />
      <input type="password" placeholder="heslo" name="heslo" required />
      <button type="submit">POKRAČOVAT</button>
    </form>
  );
}

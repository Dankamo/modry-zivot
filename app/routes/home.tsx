import type { Route } from "./+types/home";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Účet | Přihlášení a registrace" },
    { name: "description", content: "Přihlášení nebo vytvoření nového účtu." },
  ];
}

export default function Home() {
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function toggleMode() {
    setIsLogin((current) => !current);
    setNotice("");
  }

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
            setNotice("Autentizace zatím není připojena.");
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
            <span>{isLogin ? "Ještě nemáš účet?" : "Už máš účet?"}</span>{" "}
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

import { useState } from "react";
import { Form, Link, useActionData } from "react-router";
import { SiteHeader } from "../components/site-header";
import bcrypt from "bcryptjs";
import { getSql } from "../lib/database.server";
import { createUserSession } from "../lib/auth.server";

export async function action({ request }) {
  const formData = await request.formData();
  const identifier = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!identifier || !password) {
    return { error: "Vyplň e-mail nebo uživatelské jméno a heslo." };
  }

  try {
    const [user] = await getSql()`
      SELECT id, username, email, password_hash
      FROM "user"
      WHERE lower(email) = lower(${identifier})
        OR lower(username) = lower(${identifier})
      LIMIT 1
    `;

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return { error: "Nesprávné přihlašovací údaje." };
    }

    return createUserSession(
      { id: user.id, username: user.username, email: user.email },
      "/profile",
    );
  } catch (error) {
    console.error("Přihlášení selhalo:", error);
    return {
      error:
        error instanceof Error && error.message.includes("SESSION_SECRET")
          ? "Přihlášení zatím není nakonfigurované. Chybí SESSION_SECRET."
          : "Přihlášení se nepodařilo. Zkontroluj připojení k databázi.",
    };
  }
}

export function meta() {
  return [
    { title: "Přihlášení | Modrý život" },
    { name: "description", content: "Přihlášení do Modrého života." },
  ];
}

export function AuthForm({ isRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const actionData = useActionData();

  return (
    <main className="app-page">
      <SiteHeader />
      <section className="auth-page">
        <div className="auth-content">
          <p className="eyebrow">TVŮJ MODRÝ ŽIVOT</p>
          <h1>{isRegister ? "Vytvoř si účet" : "Vítej zpět"}</h1>
          <p className="auth-subtitle">
            {isRegister
              ? "Založ si účet a začni plánovat."
              : "Přihlas se ke svým tabulkám."}
          </p>

          <Form className="auth-form" method="post">
            {isRegister && (
              <>
                <label htmlFor="auth-name">Uživatelské jméno</label>
                <input
                  id="auth-name"
                  name="username"
                  autoComplete="username"
                  required
                />
              </>
            )}
            <label htmlFor="auth-email">
              {isRegister ? "E-mail" : "E-mail nebo uživatelské jméno"}
            </label>
            <input
              id="auth-email"
              name="email"
              type={isRegister ? "email" : "text"}
              autoComplete={isRegister ? "email" : "username"}
              placeholder={isRegister ? "tvuj@email.cz" : "e-mail nebo uživatelské jméno"}
              required
            />
            <label htmlFor="auth-password">Heslo</label>
            <div className="password-field">
              <input
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={isRegister ? 8 : undefined}
                required
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? "Skrýt" : "Zobrazit"}
              </button>
            </div>
            <button className="button auth-submit" type="submit">
              {isRegister ? "Vytvořit účet" : "Přihlásit se"}
            </button>
            {actionData?.error && (
              <p className="inline-error" role="alert">{actionData.error}</p>
            )}
          </Form>

          <p className="auth-switch">
            {isRegister ? "Už máš účet?" : "Ještě nemáš účet?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Přihlas se" : "Zaregistruj se"}
            </Link>
          </p>
          <Link className="auth-back" to="/tables">
            Pokračovat bez přihlášení
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function Auth() {
  return <AuthForm isRegister={false} />;
}

import { useState } from "react";
import {
  Link,
  Form,
  redirect,
  useActionData,
  useNavigation,
} from "react-router";
import bcrypt from "bcryptjs";
import { SiteHeader } from "../components/site-header";
import { sql } from "../lib/database.js";

export function meta() {
  return [
    { title: "Přihlášení | Modrý život" },
    { name: "description", content: "Přihlášení do Modrého života." },
  ];
}

export async function action({ request }) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const [user] = await sql`
      SELECT id, username, email, password_hash
      FROM "user"
      WHERE email = ${email}
      LIMIT 1
    `;

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return { error: "Špatný e-mail nebo heslo." };
    }

    // Přihlášený uživatel se uloží do cookie (platnost 30 dní)
    const value = encodeURIComponent(
      JSON.stringify({
        id: user.id,
        username: user.username,
        email: user.email,
      }),
    );

    return redirect("/tables", {
      headers: {
        "Set-Cookie": `modry-zivot-user=${value}; Path=/; Max-Age=2592000; SameSite=Lax; Secure`,
      },
    });
  } catch (err) {
    console.error("Chyba při přihlášení:", err);
    return { error: "Přihlášení se nezdařilo. Zkus to prosím znovu." };
  }
}

export function AuthForm({ isRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const actionData = useActionData();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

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
            <label htmlFor="auth-email">E-mail</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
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

            {actionData?.error && (
              <p
                className="auth-error"
                role="alert"
                style={{ color: "#c0392b", margin: 0 }}
              >
                {actionData.error}
              </p>
            )}

            <button
              className="button auth-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Moment…"
                : isRegister
                  ? "Vytvořit účet"
                  : "Přihlásit se"}
            </button>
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

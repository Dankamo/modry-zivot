import { useState } from "react";
import { Link, Form } from "react-router"; // Přidáno Form z react-router
import { SiteHeader } from "../components/site-header";

export function meta() {
  return [
    { title: "Přihlášení | Modrý život" },
    { name: "description", content: "Přihlášení do Modrého života." },
  ];
}

export function AuthForm({ isRegister }) {
  const [showPassword, setShowPassword] = useState(false);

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

          {/* Změněno z <form onSubmit=...> na <Form method="post"> */}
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
            <button className="button auth-submit" type="submit">
              {isRegister ? "Vytvořit účet" : "Přihlásit se"}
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

import { Form, Link, redirect, useLoaderData } from "react-router";
import { SiteHeader } from "../components/site-header";
import { getUser } from "../lib/auth.server";

export async function loader({ request }) {
  const user = await getUser(request);
  if (!user) return redirect("/login");
  return { user };
}

export function meta() {
  return [
    { title: "Můj profil | Modrý život" },
    { name: "description", content: "Nastavení tvého profilu." },
  ];
}

export default function Profile() {
  const { user } = useLoaderData();

  return (
    <main className="app-page">
      <SiteHeader />
      <section className="profile-content">
        <p className="eyebrow">TVŮJ ÚČET</p>
        <h1>Můj profil</h1>
        <div className="profile-card">
          <div className="profile-avatar" aria-hidden="true">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <dl>
            <div><dt>Uživatelské jméno</dt><dd>{user.username}</dd></div>
            <div><dt>E-mail</dt><dd>{user.email}</dd></div>
          </dl>
          <div className="profile-actions">
            <Link className="button button-outline" to="/tables">Moje tabulky</Link>
            <Form action="/logout" method="post">
              <button className="button button-muted" type="submit">Odhlásit se</button>
            </Form>
          </div>
        </div>
      </section>
    </main>
  );
}

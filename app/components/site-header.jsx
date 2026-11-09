import { useState } from "react";
import { Link, NavLink, useRouteLoaderData } from "react-router";

export function SiteHeader() {
  const [showNotifications, setShowNotifications] = useState(false);
  const { user } = useRouteLoaderData("root") ?? {};

  return (
    <header className="site-header">
      <Link className="site-logo" to="/" aria-label="Modrý život – úvod">
        <span className="logo-mark" aria-hidden="true">◆</span>
        <span>Modrý život</span>
      </Link>
      <nav className="site-nav" aria-label="Hlavní navigace">
        <NavLink to="/" end>Domů</NavLink>
        <NavLink to="/tables">Tabulky</NavLink>
        <NavLink to="/about">O projektu</NavLink>
        <NavLink to="/contact">Kontakt</NavLink>
      </nav>
      <div className="header-actions">
        <div className="notification-wrap">
          <button
            className="icon-button"
            type="button"
            aria-label="Oznámení"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications((shown) => !shown)}
          >
            ♧
          </button>
          {showNotifications && (
            <div className="notification-popover" role="status">
              <strong>Vše je aktuální</strong>
              <span>Nemáš žádná nová oznámení.</span>
            </div>
          )}
        </div>
        <Link
          className="profile-button"
          to={user ? "/profile" : "/login"}
          aria-label={user ? `Profil uživatele ${user.username}` : "Přihlášení"}
          title={user ? user.username : "Přihlášení"}
        >
          <span aria-hidden="true">{user?.username?.charAt(0)?.toUpperCase() ?? "●"}</span>
        </Link>
      </div>
    </header>
  );
}

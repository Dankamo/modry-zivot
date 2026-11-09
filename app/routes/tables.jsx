import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useLoaderData } from "react-router";
import { SiteHeader } from "../components/site-header";
<<<<<<< HEAD
import { neon } from "@neondatabase/serverless";

// Načtení tabulek z Vercel databáze přímo v React Routeru
export async function clientLoader() {
  try {
    const sql = neon(import.meta.env.VITE_DATABASE_URL);
    const tables = await sql('SELECT * FROM "tables" ORDER BY id DESC');
    return { tables, dbError: null };
  } catch (err) {
    console.error(err);
    return { tables: [], dbError: "Tabulky se nepodařilo načíst z databáze." };
  }
}
=======
import {
  readTables,
  saveTables,
} from "../lib/tables";
>>>>>>> b640726b69d5b4658736a11048c2d061ca40da24

export function meta() {
  return [
    { title: "Moje tabulky | Modrý život" },
    { name: "description", content: "Přehled tvých tabulek a návyků." },
  ];
}

export default function Tables() {
  const navigate = useNavigate();
<<<<<<< HEAD
  const { tables: initialTables, dbError } = useLoaderData();

  const [tables, setTables] = useState(initialTables || []);
=======
  const [tables, setTables] = useState([]);
>>>>>>> b640726b69d5b4658736a11048c2d061ca40da24
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState(dbError || "");

  const visibleTables = useMemo(
    () =>
      tables.filter((table) =>
        table.name
          .toLocaleLowerCase("cs")
          .includes(query.toLocaleLowerCase("cs")),
      ),
    [query, tables],
  );

  async function createTable(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;

    try {
      const sql = neon(import.meta.env.VITE_DATABASE_URL);
      const lastEdited = new Intl.DateTimeFormat("cs-CZ").format(new Date());
      const icon = "▦";
      const tone = "blue";

      // Vložení nové tabulky do Vercel databáze
      const result = await sql(
        'INSERT INTO "tables" (name, last_edited, icon, tone) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, lastEdited, icon, tone],
      );

      const newTable = result[0];
      const updated = [newTable, ...tables];

      setTables(updated);
      setCreating(false);
      setNewName("");
      setError("");
      navigate(`/tables/${newTable.id}`);
    } catch (err) {
      console.error(err);
      setError("Tabulku se nepodařilo uložit do databáze.");
    }
  }

  return (
    <main className="app-page">
      <SiteHeader />
      <section className="page-content" aria-labelledby="tables-title">
        <div className="page-heading">
          <div>
            <h1 id="tables-title">Moje tabulky</h1>
            <p>
              Zde najdeš všechny své tabulky. Otevři tabulku a pokračuj ve svých
              plánech.
            </p>
          </div>
          <button
            className="button"
            type="button"
            onClick={() => setCreating(true)}
          >
            <span aria-hidden="true">＋</span> Vytvořit novou tabulku
          </button>
        </div>

        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Hledat tabulky..."
            aria-label="Hledat tabulky"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        {error && (
          <p className="inline-error" role="alert">
            {error}
          </p>
        )}

        <div className="table-list">
          {visibleTables.map((table) => (
            <Link
              className="table-list-item"
              key={table.id}
              to={`/tables/${table.id}`}
            >
              <span className={`table-icon ${table.tone}`} aria-hidden="true">
                {table.icon}
              </span>
              <span className="table-summary">
                <strong>{table.name}</strong>
                <small>
                  Naposledy upraveno: {table.last_edited || table.lastEdited}
                </small>
              </span>
              <span className="table-arrow" aria-hidden="true">
                ›
              </span>
            </Link>
          ))}
          {visibleTables.length === 0 && (
            <div className="empty-state">
              <strong>
                {query
                  ? "Žádné odpovídající tabulky"
                  : "Zatím tu nejsou žádné tabulky"}
              </strong>
              <span>
                {query
                  ? "Zkus jiné hledané slovo."
                  : "Vytvoř si první tabulku a začni plánovat."}
              </span>
            </div>
          )}
        </div>
      </section>

      {creating && (
        <div
          className="dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreating(false);
          }}
        >
          <section
            className="dialog-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-title"
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Zavřít"
              onClick={() => setCreating(false)}
            >
              ×
            </button>
            <p className="eyebrow">NOVÁ TABULKA</p>
            <h2 id="create-title">Jak ji pojmenujeme?</h2>
            <form onSubmit={createTable}>
              <label htmlFor="table-name">Název tabulky</label>
              <input
                autoFocus
                id="table-name"
                maxLength={60}
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="např. Moje ranní rutina"
                required
              />
              <div className="dialog-actions">
                <button
                  className="button button-muted"
                  type="button"
                  onClick={() => setCreating(false)}
                >
                  Zrušit
                </button>
                <button className="button" type="submit">
                  Vytvořit tabulku
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { SiteHeader } from "../components/site-header";
import { readTables, saveTables, sampleTables } from "../lib/tables";

const starterHabits = [
  "Voda",
  "Čtení",
  "Pohyb",
  "Spánek",
  "Učení",
  "Bez cukru",
  "Meditace",
  "Venku",
  "Úklid",
  "Denník",
  "Vitamíny",
  "Protažení",
];
const habitIcons = ["♨", "▤", "↔", "☾", "◇", "⊘", "❀", "☼", "⌁", "▣", "⌁", "↗"];

function monthStorageKey(tableId, year, month) {
  return `modry-zivot-progress-${tableId}-${year}-${month}`;
}

export function meta() {
  return [
    { title: "Měsíční přehled | Modrý život" },
    { name: "description", content: "Sleduj své návyky každý den." },
  ];
}

export default function TableDetail() {
  const { tableId = "" } = useParams();
  const navigate = useNavigate();
  const [tableName, setTableName] = useState(
    sampleTables.find((table) => table.id === tableId)?.name ??
      "Můj měsíční přehled",
  );
  const [habits, setHabits] = useState(starterHabits);
  const [month, setMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
  );
  const [checks, setChecks] = useState({});
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("month");
  const [weekIndex, setWeekIndex] = useState(0);
  const [editing, setEditing] = useState(false);
  const [addingHabit, setAddingHabit] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weeksInMonth = Math.ceil(daysInMonth / 7);

  useEffect(() => {
    try {
      const tables = readTables();
      const currentTable = tables.find((table) => table.id === tableId);
      if (!currentTable) {
        setNotFound(true);
        return;
      }
      setTableName(currentTable.name);
      const storedHabits = window.localStorage.getItem(
        `modry-zivot-habits-${tableId}`,
      );
      if (storedHabits) {
        const parsed = JSON.parse(storedHabits);
        if (
          !Array.isArray(parsed) ||
          !parsed.every((habit) => typeof habit === "string")
        ) {
          throw new Error("Uložené návyky mají neplatný formát.");
        }
        setHabits(parsed);
      }
    } catch {
      setError("Data tabulky se nepodařilo načíst. Zkus obnovit stránku.");
    }
  }, [tableId]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(
        monthStorageKey(tableId, year, monthIndex),
      );
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          typeof parsed !== "object" ||
          parsed === null ||
          Array.isArray(parsed)
        ) {
          throw new Error("Uložený přehled má neplatný formát.");
        }
        if (
          !Object.values(parsed).every((value) => typeof value === "boolean")
        ) {
          throw new Error("Uložené hodnoty přehledu mají neplatný formát.");
        }
        setChecks(parsed);
      } else {
        const seeded = Object.fromEntries(
          Array.from({ length: daysInMonth }, (_, dayIndex) =>
            habits.map((_, habitIndex) => {
              const day = dayIndex + 1;
              const checked =
                day <= Math.round(daysInMonth * 0.58) &&
                (habitIndex === 0 || (day * 3 + habitIndex * 7) % 11 < 6);
              return [`${day}-${habitIndex}`, checked];
            }),
          ).flat(),
        );
        setChecks(seeded);
      }
    } catch {
      setError("Pokrok se nepodařilo načíst. Zkus obnovit stránku.");
      setChecks({});
    }
  }, [daysInMonth, habits, monthIndex, tableId, year]);

  const days = useMemo(() => {
    const firstDay =
      view === "week" ? Math.min(weekIndex, weeksInMonth - 1) * 7 + 1 : 1;
    const lastDay =
      view === "week" ? Math.min(firstDay + 6, daysInMonth) : daysInMonth;
    return Array.from(
      { length: lastDay - firstDay + 1 },
      (_, index) => firstDay + index,
    ).filter((day) => {
      const completed = habits.some(
        (_, habitIndex) => checks[`${day}-${habitIndex}`],
      );
      return filter === "all" || (filter === "done" ? completed : !completed);
    });
  }, [checks, daysInMonth, filter, habits, view, weekIndex, weeksInMonth]);

  const completedDays = Array.from(
    { length: daysInMonth },
    (_, index) => index + 1,
  ).filter((day) =>
    habits.some((_, habitIndex) => checks[`${day}-${habitIndex}`]),
  ).length;
  const progress = daysInMonth
    ? Math.round((completedDays / daysInMonth) * 100)
    : 0;
  const monthLabel = new Intl.DateTimeFormat("cs-CZ", {
    month: "long",
    year: "numeric",
  }).format(month);

  function changeMonth(amount) {
    setMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1),
    );
  }

  function toggleCheck(day, habitIndex) {
    const key = `${day}-${habitIndex}`;
    const updated = { ...checks, [key]: !checks[key] };
    setChecks(updated);
    try {
      window.localStorage.setItem(
        monthStorageKey(tableId, year, monthIndex),
        JSON.stringify(updated),
      );
      setError("");
    } catch {
      setError("Změnu se nepodařilo uložit do úložiště prohlížeče.");
    }
  }

  function renameTable(event) {
    event.preventDefault();
    const name = draftName.trim();
    if (!name) return;
    try {
      const updated = readTables().map((table) =>
        table.id === tableId
          ? {
              ...table,
              name,
              lastEdited: new Intl.DateTimeFormat("cs-CZ").format(new Date()),
            }
          : table,
      );
      saveTables(updated);
      setTableName(name);
      setEditing(false);
      setNotice("Název tabulky byl upraven.");
      setError("");
    } catch {
      setError("Název tabulky se nepodařilo uložit.");
    }
  }

  function addHabit(event) {
    event.preventDefault();
    const name = draftName.trim();
    if (!name) return;
    const updated = [...habits, name];
    try {
      window.localStorage.setItem(
        `modry-zivot-habits-${tableId}`,
        JSON.stringify(updated),
      );
      setHabits(updated);
      setDraftName("");
      setAddingHabit(false);
      setNotice("Nový návyk byl přidán.");
      setError("");
    } catch {
      setError("Návyk se nepodařilo uložit.");
    }
  }

  async function shareTable() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: tableName, url });
        setNotice("Odkaz na tabulku byl sdílen.");
      } else {
        await navigator.clipboard.writeText(url);
        setNotice("Odkaz na tabulku byl zkopírován.");
      }
      setError("");
    } catch (shareError) {
      if (shareError instanceof Error && shareError.name === "AbortError")
        return;
      setError("Odkaz se nepodařilo sdílet ani zkopírovat.");
    }
  }

  if (notFound) {
    return (
      <main className="app-page">
        <SiteHeader />
        <section className="not-found">
          <h1>Tabulku se nepodařilo najít</h1>
          <p>Možná byla odstraněna nebo odkaz není správný.</p>
          <Link className="button" to="/tables">
            Zpět na moje tabulky
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="app-page">
      <SiteHeader />
      <section className="detail-content" aria-labelledby="detail-title">
        <nav className="breadcrumbs" aria-label="Drobečková navigace">
          <Link to="/tables">
            <span aria-hidden="true">⌂</span> Moje tabulky
          </Link>
          <span aria-hidden="true">›</span>
          <span>{tableName}</span>
        </nav>
        <div className="detail-heading">
          <div>
            <h1 id="detail-title">{tableName}</h1>
            <p>Sleduj své návyky každý den.</p>
          </div>
          <div className="detail-actions">
            <button
              className="button button-outline"
              type="button"
              onClick={() => {
                setDraftName(tableName);
                setEditing(true);
              }}
            >
              <span aria-hidden="true">✎</span> Upravit tabulku
            </button>
            <button
              className="button button-outline"
              type="button"
              onClick={shareTable}
            >
              <span aria-hidden="true">↗</span> Sdílet
            </button>
            <button
              className="button"
              type="button"
              onClick={() => {
                setDraftName("");
                setAddingHabit(true);
              }}
            >
              <span aria-hidden="true">＋</span> Přidat návyk
            </button>
          </div>
        </div>

        {(notice || error) && (
          <p
            className={error ? "inline-error" : "inline-notice"}
            role={error ? "alert" : "status"}
          >
            {error || notice}
          </p>
        )}

        <section className="tracker-card" aria-label="Měsíční přehled návyků">
          <div className="tracker-toolbar">
            <div className="month-picker">
              <button
                type="button"
                aria-label="Předchozí měsíc"
                onClick={() => changeMonth(-1)}
              >
                ‹
              </button>
              <strong>{monthLabel}</strong>
              <button
                type="button"
                aria-label="Následující měsíc"
                onClick={() => changeMonth(1)}
              >
                ›
              </button>
            </div>
            <div className="progress-summary">
              <div>
                <strong>
                  {completedDays} / {daysInMonth} dní
                </strong>{" "}
                zaznamenáno
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Pokrok za měsíc"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
              <small>{progress} %</small>
            </div>
          </div>
          <div className="tracker-filters">
            <label>
              <span className="sr-only">Filtrovat dny</span>
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="all">Všechny dny</option>
                <option value="done">Dokončené dny</option>
                <option value="todo">Nedokončené dny</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Zobrazení období</span>
              <select
                value={view}
                onChange={(event) => setView(event.target.value)}
              >
                <option value="month">Zobrazení: měsíc</option>
                <option value="week">Zobrazení: týden</option>
              </select>
            </label>
            {view === "week" && (
              <label>
                <span className="sr-only">Vybrat týden</span>
                <select
                  value={Math.min(weekIndex, weeksInMonth - 1)}
                  onChange={(event) => setWeekIndex(Number(event.target.value))}
                >
                  {Array.from({ length: weeksInMonth }, (_, index) => (
                    <option key={index} value={index}>
                      Týden {index + 1} ({index * 7 + 1}.–
                      {Math.min((index + 1) * 7, daysInMonth)}.)
                    </option>
                  ))}
                </select>
              </label>
            )}
            <span className="days-count">
              {days.length} {days.length === 1 ? "den" : "dní"}
            </span>
          </div>
          <div className="tracker-scroll">
            <table className="habit-table">
              <thead>
                <tr>
                  <th className="day-column" scope="col">
                    Den
                  </th>
                  {habits.map((habit, index) => (
                    <th
                      className="habit-column"
                      key={`${habit}-${index}`}
                      scope="col"
                    >
                      <span aria-hidden="true">
                        {habitIcons[index % habitIcons.length]}
                      </span>
                      <span>{habit}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {days.map((day) => {
                  const date = new Date(year, monthIndex, day);
                  const weekday = new Intl.DateTimeFormat("cs-CZ", {
                    weekday: "short",
                  })
                    .format(date)
                    .replace(".", "");
                  return (
                    <tr key={day}>
                      <th className="day-cell" scope="row">
                        <strong>{day}</strong>
                        <span>{weekday}</span>
                      </th>
                      {habits.map((habit, habitIndex) => {
                        const checked = Boolean(checks[`${day}-${habitIndex}`]);
                        return (
                          <td key={`${habit}-${habitIndex}`}>
                            <input
                              className="habit-checkbox"
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCheck(day, habitIndex)}
                              aria-label={`${habit}, ${day}. ${monthLabel}`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
                {days.length === 0 && (
                  <tr>
                    <td className="no-days" colSpan={habits.length + 1}>
                      V tomto přehledu nejsou žádné dny.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </section>

      {(editing || addingHabit) && (
        <div
          className="dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setEditing(false);
              setAddingHabit(false);
            }
          }}
        >
          <section
            className="dialog-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Zavřít"
              onClick={() => {
                setEditing(false);
                setAddingHabit(false);
              }}
            >
              ×
            </button>
            <p className="eyebrow">{editing ? "NASTAVENÍ" : "NOVÝ NÁVYK"}</p>
            <h2 id="dialog-title">
              {editing ? "Upravit tabulku" : "Přidat návyk"}
            </h2>
            <form onSubmit={editing ? renameTable : addHabit}>
              <label htmlFor="draft-name">
                {editing ? "Název tabulky" : "Název návyku"}
              </label>
              <input
                autoFocus
                id="draft-name"
                maxLength={40}
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                placeholder={
                  editing ? "Název tabulky" : "např. Ranní procházka"
                }
                required
              />
              <div className="dialog-actions">
                <button
                  className="button button-muted"
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setAddingHabit(false);
                  }}
                >
                  Zrušit
                </button>
                <button className="button" type="submit">
                  {editing ? "Uložit změny" : "Přidat návyk"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
      <button
        className="back-to-tables"
        type="button"
        onClick={() => navigate("/tables")}
      >
        ← Zpět na tabulky
      </button>
    </main>
  );
}

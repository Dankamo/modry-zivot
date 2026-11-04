export const TABLES_STORAGE_KEY = "modry-zivot-tables";

export const sampleTables = [
  { id: "muj-mesicni-prehled", name: "Můj měsíční přehled", lastEdited: "12. 5. 2025", icon: "▦", tone: "blue" },
  { id: "moje-cile", name: "Moje cíle", lastEdited: "10. 5. 2025", icon: "◎", tone: "green" },
  { id: "plan-projektu", name: "Plán projektu", lastEdited: "8. 5. 2025", icon: "▥", tone: "purple" },
  { id: "nakupy", name: "Nákupy", lastEdited: "5. 5. 2025", icon: "☑", tone: "yellow" },
  { id: "tym", name: "Tým", lastEdited: "2. 5. 2025", icon: "♧", tone: "red" },
];

export function readTables() {
  const saved = window.localStorage.getItem(TABLES_STORAGE_KEY);
  if (!saved) return sampleTables;
  const parsed = JSON.parse(saved);
  if (
    !Array.isArray(parsed) ||
    !parsed.every(
      (table) =>
        typeof table.id === "string" &&
        typeof table.name === "string" &&
        typeof table.lastEdited === "string" &&
        typeof table.icon === "string" &&
        typeof table.tone === "string",
    )
  ) {
    throw new Error("Uložené tabulky mají neplatný formát.");
  }
  return parsed;
}

export function saveTables(tables) {
  window.localStorage.setItem(TABLES_STORAGE_KEY, JSON.stringify(tables));
}

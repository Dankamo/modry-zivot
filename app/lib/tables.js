export const TABLES_STORAGE_KEY = "modry-zivot-tables";

const demoTableIds = new Set([
  "muj-mesicni-prehled",
  "moje-cile",
  "plan-projektu",
  "nakupy",
  "tym",
]);

function removeDemoData() {
  for (const id of demoTableIds) {
    window.localStorage.removeItem(`modry-zivot-habits-${id}`);
    const progressPrefix = `modry-zivot-progress-${id}-`;
    for (let index = window.localStorage.length - 1; index >= 0; index -= 1) {
      const key = window.localStorage.key(index);
      if (key?.startsWith(progressPrefix)) {
        window.localStorage.removeItem(key);
      }
    }
  }
}

export function readTables() {
  removeDemoData();
  const saved = window.localStorage.getItem(TABLES_STORAGE_KEY);
  if (!saved) return [];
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
  const tables = parsed.filter((table) => !demoTableIds.has(table.id));
  if (tables.length !== parsed.length) {
    saveTables(tables);
  }
  return tables;
}

export function saveTables(tables) {
  window.localStorage.setItem(TABLES_STORAGE_KEY, JSON.stringify(tables));
}

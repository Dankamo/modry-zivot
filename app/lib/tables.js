export const TABLES_STORAGE_KEY = "modry-zivot-tables";
const HABITS_PREFIX = "modry-zivot-habits-";
const PROGRESS_PREFIX = "modry-zivot-progress-";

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

/* ---------- Synchronizace s Neonem ---------- */

let suppressSync = false;
let started = false;
const timers = new Map();

function readList(raw) {
  try {
    const list = JSON.parse(raw ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function collectTable(id) {
  const meta = readList(window.localStorage.getItem(TABLES_STORAGE_KEY)).find(
    (t) => t.id === id,
  );
  if (!meta) return null;
  const progress = {};
  const prefix = `${PROGRESS_PREFIX}${id}-`;
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key?.startsWith(prefix))
      progress[key.slice(prefix.length)] = window.localStorage.getItem(key);
  }
  return {
    meta,
    habits: window.localStorage.getItem(`${HABITS_PREFIX}${id}`),
    progress,
  };
}

function pushTable(id) {
  const data = collectTable(id);
  if (!data) return;
  fetch(`/api/tables/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).catch((err) => console.error("Uložení do databáze selhalo:", err));
}

function deleteRemote(id) {
  fetch(`/api/tables/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(
    (err) => console.error("Smazání z databáze selhalo:", err),
  );
}

function scheduleSync(id) {
  clearTimeout(timers.get(id));
  timers.set(
    id,
    setTimeout(() => {
      timers.delete(id);
      pushTable(id);
    }, 600),
  );
}

function tableIdForKey(key) {
  if (key.startsWith(HABITS_PREFIX)) return key.slice(HABITS_PREFIX.length);
  if (key.startsWith(PROGRESS_PREFIX)) {
    const list = readList(window.localStorage.getItem(TABLES_STORAGE_KEY));
    return (
      list.find((t) => key.startsWith(`${PROGRESS_PREFIX}${t.id}-`))?.id ?? null
    );
  }
  return null;
}

function handleListChange(oldRaw, newRaw) {
  const oldList = readList(oldRaw);
  const newList = readList(newRaw);
  const newIds = new Set(newList.map((t) => t.id));
  for (const t of oldList) if (!newIds.has(t.id)) deleteRemote(t.id);
  const oldById = new Map(oldList.map((t) => [t.id, JSON.stringify(t)]));
  for (const t of newList)
    if (oldById.get(t.id) !== JSON.stringify(t)) scheduleSync(t.id);
}

// Hlídá zápisy do localStorage a posílá změny do databáze
export function startAutoSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  const originalSet = Storage.prototype.setItem;
  const originalRemove = Storage.prototype.removeItem;

  Storage.prototype.setItem = function (key, value) {
    const isOurs = this === window.localStorage && !suppressSync;
    const oldList =
      isOurs && key === TABLES_STORAGE_KEY ? this.getItem(key) : null;
    originalSet.call(this, key, value);
    if (!isOurs) return;
    if (key === TABLES_STORAGE_KEY) return handleListChange(oldList, value);
    const id = tableIdForKey(key);
    if (id) scheduleSync(id);
  };

  Storage.prototype.removeItem = function (key) {
    originalRemove.call(this, key);
    if (this !== window.localStorage || suppressSync) return;
    const id = tableIdForKey(key);
    if (id) scheduleSync(id);
  };
}

// Stáhne tabulky z databáze do localStorage (při načtení stránky)
export async function pullFromDb() {
  const res = await fetch("/api/tables");
  if (!res.ok) throw new Error(`API vrátilo ${res.status}`);
  const rows = await res.json();

  const local = readList(window.localStorage.getItem(TABLES_STORAGE_KEY));
  const remoteMeta = new Map(rows.map((r) => [r.id, r.data.meta]));

  suppressSync = true;
  try {
    for (const { id, data } of rows) {
      if (data.habits != null)
        window.localStorage.setItem(`${HABITS_PREFIX}${id}`, data.habits);
      for (const [suffix, value] of Object.entries(data.progress ?? {})) {
        if (value != null)
          window.localStorage.setItem(
            `${PROGRESS_PREFIX}${id}-${suffix}`,
            value,
          );
      }
    }
    const merged = local.map((t) => remoteMeta.get(t.id) ?? t);
    for (const [id, meta] of remoteMeta)
      if (!local.some((t) => t.id === id)) merged.push(meta);
    window.localStorage.setItem(TABLES_STORAGE_KEY, JSON.stringify(merged));
  } finally {
    suppressSync = false;
  }

  // tabulky, které jsou zatím jen v prohlížeči, nahraj do databáze
  for (const t of local) if (!remoteMeta.has(t.id)) pushTable(t.id);
}

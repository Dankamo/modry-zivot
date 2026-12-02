// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { readTables, saveTables, TABLES_STORAGE_KEY } from "./tables";

// Jednoduchý localStorage v paměti (Node 25+ má vlastní, který v testech nefunguje)
class MemoryStorage {
  #data = new Map();
  get length() {
    return this.#data.size;
  }
  key(i) {
    return [...this.#data.keys()][i] ?? null;
  }
  getItem(k) {
    return this.#data.has(k) ? this.#data.get(k) : null;
  }
  setItem(k, v) {
    this.#data.set(k, String(v));
  }
  removeItem(k) {
    this.#data.delete(k);
  }
  clear() {
    this.#data.clear();
  }
}

const storage = new MemoryStorage();
Object.defineProperty(window, "localStorage", {
  value: storage,
  configurable: true,
});
Object.defineProperty(globalThis, "localStorage", {
  value: storage,
  configurable: true,
});

const makeTable = (overrides = {}) => ({
  id: "1796218010365-zlgqks",
  name: "Test",
  lastEdited: "2026-12-02",
  icon: "◆",
  tone: "blue",
  ...overrides,
});

describe("tabulky v localStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("vrátí prázdné pole, když nic není uložené", () => {
    expect(readTables()).toEqual([]);
  });

  it("uloží tabulky a znovu je načte", () => {
    const tables = [makeTable(), makeTable({ id: "druha", name: "Druhá" })];
    saveTables(tables);
    expect(readTables()).toEqual(tables);
  });

  it("odfiltruje demo tabulky a uloží vyčištěný seznam", () => {
    const real = makeTable();
    saveTables([real, makeTable({ id: "nakupy", name: "Nákupy" })]);

    expect(readTables()).toEqual([real]);
    expect(JSON.parse(window.localStorage.getItem(TABLES_STORAGE_KEY))).toEqual(
      [real],
    );
  });

  it("smaže data demo tabulek (návyky i progress)", () => {
    window.localStorage.setItem("modry-zivot-habits-tym", "[]");
    window.localStorage.setItem("modry-zivot-progress-tym-2026-11", "{}");
    window.localStorage.setItem("modry-zivot-progress-moje-2026-11", "{}");

    readTables();

    expect(window.localStorage.getItem("modry-zivot-habits-tym")).toBeNull();
    expect(
      window.localStorage.getItem("modry-zivot-progress-tym-2026-11"),
    ).toBeNull();
    expect(
      window.localStorage.getItem("modry-zivot-progress-moje-2026-11"),
    ).toBe("{}");
  });

  it("vyhodí chybu, když mají uložená data špatný formát", () => {
    window.localStorage.setItem(
      TABLES_STORAGE_KEY,
      JSON.stringify([{ id: 1 }]),
    );
    expect(() => readTables()).toThrow("Uložené tabulky mají neplatný formát.");
  });

  it("vyhodí chybu, když uložená data nejsou pole", () => {
    window.localStorage.setItem(
      TABLES_STORAGE_KEY,
      JSON.stringify({ id: "x" }),
    );
    expect(() => readTables()).toThrow();
  });
});

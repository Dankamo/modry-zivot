import { AuthForm } from "./auth";
import { sql } from "../lib/database.js"; // Správná cesta k databázovému souboru ve složce lib

// Načtení dat z tabulki user (pokud chceš data z DB poslat do stránky)
export async function clientLoader() {
  const users = await sql('SELECT * FROM "user"');
  return { users };
}

export function meta() {
  return [
    { title: "Registrace | Modrý život" },
    { name: "description", content: "Vytvoř si účet v Modrém životě." },
  ];
}

export default function Register() {
  return <AuthForm isRegister />;
}

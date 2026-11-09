import { AuthForm } from "./auth";
import { sql } from "../lib/database.js";
import { redirect } from "react-router";
import bcrypt from "bcryptjs";

export async function clientLoader() {
  const users = await sql`SELECT * FROM "user"`;
  return { users };
}

export async function clientAction({ request }) {
  const formData = await request.formData();
  const username = formData.get("username");
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    // Vygenerování bezpečné soli a zahashování hesla
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // Vložení uživatele s hashovaným heslem a e-mailem do Neon databáze
    await sql`
      INSERT INTO "user" (username, email, password_hash) 
      VALUES (${username}, ${email}, ${passwordHash})
    `;

    // Po úspěšné registraci přesměrování na stránku s tabulkami
    return redirect("/tables");
  } catch (err) {
    console.error("Chyba při registraci do DB:", err);
    return {
      error:
        "Registrace se nezdařila. Uživatelské jméno nebo e-mail možná již existuje.",
    };
  }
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

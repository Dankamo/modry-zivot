import { AuthForm } from "./auth";
import { sql } from "../lib/database.js";
import { redirect } from "react-router";
import bcrypt from "bcryptjs";

export async function clientAction({ request }) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    // 1. Najdeme uživatele v Neon databázi podle e-mailu
    const users = await sql`
      SELECT * FROM "user" WHERE email = ${email}
    `;

    if (users.length === 0) {
      return { error: "Uživatel s tímto e-mailem neexistuje." };
    }

    const user = users[0];

    // 2. Porovnáme zadané heslo s hashovaným heslem v databázi
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return { error: "Nesprávné heslo." };
    }

    // 3. Úspěšné přihlášení -> přesměrování na tabulky
    return redirect("/tables");
  } catch (err) {
    console.error("Chyba při přihlašování:", err);
    return { error: "Přihlášení se nezdařilo. Zkus to znovu." };
  }
}

export function meta() {
  return [
    { title: "Přihlášení | Modrý život" },
    { name: "description", content: "Přihlas se do Modrého života." },
  ];
}

export default function Login() {
  // isRegister = false znamená, že jde o přihlašovací formulář
  return <AuthForm isRegister={false} />;
}

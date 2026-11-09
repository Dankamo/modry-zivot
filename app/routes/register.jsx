import { AuthForm } from "./auth";
import { getSql } from "../lib/database.server";
import { createUserSession } from "../lib/auth.server";
import bcrypt from "bcryptjs";

export async function action({ request }) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !email || password.length < 8) {
    return { error: "Vyplň všechna pole. Heslo musí mít alespoň 8 znaků." };
  }

  try {
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    const [user] = await getSql()`
      INSERT INTO "user" (username, email, password_hash) 
      VALUES (${username}, ${email}, ${passwordHash})
      RETURNING id, username, email
    `;

    return createUserSession(user, "/profile");
  } catch (error) {
    console.error("Chyba při registraci do DB:", error);
    return {
      error:
        error instanceof Error && error.message.includes("SESSION_SECRET")
          ? "Registrace zatím není nakonfigurovaná. Chybí SESSION_SECRET."
          : "Registrace se nezdařila. Uživatelské jméno nebo e-mail možná již existuje.",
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

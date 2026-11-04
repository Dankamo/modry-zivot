import { AuthForm } from "./auth";

export function meta() {
  return [
    { title: "Registrace | Modrý život" },
    { name: "description", content: "Vytvoř si účet v Modrém životě." },
  ];
}

export default function Register() {
  return <AuthForm isRegister />;
}

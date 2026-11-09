import { neon } from "@neondatabase/serverless";

// Vytvoření a export SQL klienta, který budeš importovat v jiných souborech
export const sql = neon(import.meta.env.VITE_DATABASE_URL);

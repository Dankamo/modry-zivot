import { sql } from "../lib/db.server";

export async function loader({ params }) {
  const [row] =
    await sql`SELECT data FROM habit_tables WHERE id = ${params.id}`;
  if (!row) return Response.json(null, { status: 404 });
  return Response.json(row.data);
}

export async function action({ request, params }) {
  if (request.method === "DELETE") {
    await sql`DELETE FROM habit_tables WHERE id = ${params.id}`;
    return Response.json({ ok: true });
  }
  const data = await request.json();
  const name = data?.meta?.name ?? "Bez názvu";
  await sql`
    INSERT INTO habit_tables (id, name, data)
    VALUES (${params.id}, ${name}, ${JSON.stringify(data)})
    ON CONFLICT (id) DO UPDATE
    SET name = EXCLUDED.name, data = EXCLUDED.data, updated_at = now()`;
  return Response.json({ ok: true });
}

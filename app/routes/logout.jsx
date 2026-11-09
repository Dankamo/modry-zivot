import { destroyUserSession } from "../lib/auth.server";

export async function action({ request }) {
  return destroyUserSession(request);
}

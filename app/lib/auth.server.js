import { createCookieSessionStorage } from "react-router";

function getStorage() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET musí obsahovat alespoň 32 znaků.");
  }

  return createCookieSessionStorage({
    cookie: {
      name: "__modry_zivot_session",
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 14,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      secrets: [secret],
    },
  });
}

export async function getUser(request) {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return null;
  }
  const storage = getStorage();
  const session = await storage.getSession(request.headers.get("Cookie"));
  return session.get("user") ?? null;
}

export async function createUserSession(user, redirectTo = "/profile") {
  const storage = getStorage();
  const session = await storage.getSession();
  session.set("user", user);

  return new Response(null, {
    status: 302,
    headers: {
      Location: redirectTo,
      "Set-Cookie": await storage.commitSession(session),
    },
  });
}

export async function destroyUserSession(request, redirectTo = "/") {
  const storage = getStorage();
  const session = await storage.getSession(request.headers.get("Cookie"));

  return new Response(null, {
    status: 302,
    headers: {
      Location: redirectTo,
      "Set-Cookie": await storage.destroySession(session),
    },
  });
}

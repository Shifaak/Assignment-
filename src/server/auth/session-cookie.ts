import { cookies } from "next/headers";
import { connection } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "./session";

const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export async function setSession(userId: string) {
  (await cookies()).set(SESSION_COOKIE, createSessionToken(userId), {
    ...options,
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSession() {
  (await cookies()).set(SESSION_COOKIE, "", { ...options, maxAge: 0 });
}

export async function getSessionUserId() {
  await connection();
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

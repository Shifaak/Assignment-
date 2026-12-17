import { createHmac, timingSafeEqual } from "node:crypto";
import { serverEnv } from "../env";

export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-session" : "session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

const sign = (payload: string) =>
  createHmac("sha256", serverEnv().SESSION_SECRET).update(payload).digest("base64url");

export function createSessionToken(userId: string) {
  const payload = Buffer.from(
    JSON.stringify({ sub: userId, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string): string | null {
  const [payload, signature] = token?.split(".") ?? [];
  if (!payload || !signature) return null;

  const expected = Buffer.from(sign(payload));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

  try {
    const { sub, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof sub === "string" && exp > Date.now() / 1000 ? sub : null;
  } catch {
    return null;
  }
}

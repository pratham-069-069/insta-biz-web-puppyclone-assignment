import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "tp_admin";
const MAX_AGE_S = 60 * 60 * 24 * 7; // one week

export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD);

function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD ?? "").update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Compare HMACs so length differences don't leak through timing.
  return safeEqual(sign(`pw:${input}`), sign(`pw:${expected}`));
}

/** Cookie value: "<issued-at-ms>.<hmac>", signed with ADMIN_PASSWORD. */
export function makeSessionValue(now = Date.now()) {
  const issued = String(now);
  return `${issued}.${sign(`session:${issued}`)}`;
}

export function isValidSession(value: string | undefined, now = Date.now()) {
  if (!value || !adminEnabled()) return false;
  const [issued, mac] = value.split(".");
  if (!issued || !mac || !/^\d+$/.test(issued)) return false;
  if (now - Number(issued) > MAX_AGE_S * 1000) return false;
  return safeEqual(mac, sign(`session:${issued}`));
}

export async function isAdmin() {
  return isValidSession((await cookies()).get(ADMIN_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/admin",
  maxAge: MAX_AGE_S,
};

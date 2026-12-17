import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "routewise_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function sign(value: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET must be configured");
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function createAdminToken() {
  const payload = `admin:${Date.now()}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminToken(token?: string) {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const timestamp = Number(payload.split(":")[1]);
  if (!Number.isFinite(timestamp) || Date.now() - timestamp > MAX_AGE_SECONDS * 1000 || timestamp > Date.now()) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b) && payload.startsWith("admin:");
}

export async function isAdminAuthenticated() {
  // Password-free access is intentionally restricted to local development.
  // Never enable this bypass in production deployments.
  if (process.env.NODE_ENV === "development" && process.env.ADMIN_DEV_BYPASS === "true") return true;
  const jar = await cookies();
  return isValidAdminToken(jar.get(COOKIE_NAME)?.value);
}

export const adminCookieName = COOKIE_NAME;
export const adminCookieMaxAge = MAX_AGE_SECONDS;

import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { compare } from "bcryptjs";
import { adminCookieMaxAge, adminCookieName, createAdminToken } from "@/lib/admin-session";

function safeEqual(input: string, expected: string) {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || !("email" in body) || !("password" in body)) {
      return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
    }
    const { email, password } = body as { email: unknown; password: unknown };
    const expectedEmail = process.env.ADMIN_EMAIL?.trim();
    const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
    if (!expectedEmail || !passwordHash || !process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
      return NextResponse.json({ message: "Admin setup is incomplete. Run npm run setup:admin and restart the server." }, { status: 503 });
    }
    if (!/^\\$2[aby]\\$\\d{2}\\$/.test(passwordHash)) {
      return NextResponse.json({ message: "ADMIN_PASSWORD_HASH is not a valid bcrypt hash. Run npm run setup:admin and restart the server." }, { status: 503 });
    }
    if (typeof email !== "string" || typeof password !== "string" || !safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase()) || !(await compare(password, passwordHash))) {
      return NextResponse.json({ message: "Incorrect email or password." }, { status: 401 });
    }
    const response = NextResponse.json({ message: "Signed in successfully." });
    response.cookies.set(adminCookieName, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: adminCookieMaxAge,
    });
    return response;
  } catch {
    return NextResponse.json({ message: "Unable to sign in." }, { status: 400 });
  }
}

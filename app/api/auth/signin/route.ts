import { NextResponse } from "next/server";
import { sanitizeRedirectPath } from "@/lib/safe-redirect";

const SESSION_COOKIE = "tt_session";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const form = await request.formData().catch(() => null);
  const fromForm = form?.get("next");
  const nextPath = sanitizeRedirectPath(
    (typeof fromForm === "string" ? fromForm : null) ?? url.searchParams.get("next"),
  );

  const res = NextResponse.redirect(new URL(nextPath, request.url));
  res.cookies.set(SESSION_COOKIE, "ok", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

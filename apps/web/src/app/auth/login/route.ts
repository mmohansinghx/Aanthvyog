import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { supabaseConfig } from "@/lib/supabase-auth";

function base64Url(value: Buffer) {
  return value.toString("base64").replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/g, "");
}

export async function GET(request: NextRequest) {
  try {
    const { url, key } = supabaseConfig();
    const verifier = base64Url(randomBytes(48));
    const challenge = base64Url(createHash("sha256").update(verifier).digest());
    const callback = new URL("/auth/callback", request.nextUrl.origin);
    const authorize = new URL(`${url}/auth/v1/authorize`);
    authorize.searchParams.set("provider", "github");
    authorize.searchParams.set("redirect_to", callback.toString());
    authorize.searchParams.set("code_challenge", challenge);
    authorize.searchParams.set("code_challenge_method", "s256");

    const response = NextResponse.redirect(authorize);
    response.cookies.set("aantvyog-auth-verifier", verifier, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
    response.headers.set("x-supabase-configured", key ? "true" : "false");
    return response;
  } catch {
    return NextResponse.redirect(new URL("/login?error=configuration", request.url));
  }
}

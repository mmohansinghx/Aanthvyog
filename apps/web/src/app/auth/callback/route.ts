import { NextRequest, NextResponse } from "next/server";
import { supabaseConfig } from "@/lib/supabase-auth";

type TokenResponse = { access_token: string; refresh_token: string; expires_in?: number };

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const verifier = request.cookies.get("aantvyog-auth-verifier")?.value;
  if (!code || !verifier) {
    return NextResponse.redirect(new URL("/login?error=callback", request.url));
  }

  try {
    const { url, key } = supabaseConfig();
    const tokenResponse = await fetch(`${url}/auth/v1/token?grant_type=pkce`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
      cache: "no-store",
    });

    if (!tokenResponse.ok) {
      return NextResponse.redirect(new URL("/login?error=exchange", request.url));
    }

    const tokens = (await tokenResponse.json()) as TokenResponse;
    if (!tokens.access_token || !tokens.refresh_token) {
      return NextResponse.redirect(new URL("/login?error=exchange", request.url));
    }

    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };
    response.cookies.set("aantvyog-access-token", tokens.access_token, {
      ...cookieOptions,
      maxAge: Math.max(tokens.expires_in ?? 3600, 60),
    });
    response.cookies.set("aantvyog-refresh-token", tokens.refresh_token, {
      ...cookieOptions,
      maxAge: 60 * 60 * 24 * 30,
    });
    response.cookies.delete("aantvyog-auth-verifier");
    return response;
  } catch {
    return NextResponse.redirect(new URL("/login?error=configuration", request.url));
  }
}

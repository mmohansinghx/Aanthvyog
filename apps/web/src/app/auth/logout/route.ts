import { NextRequest, NextResponse } from "next/server";
import { supabaseConfig } from "@/lib/supabase-auth";

export async function POST(request: NextRequest) {
  const accessToken = request.cookies.get("aantvyog-access-token")?.value;

  if (accessToken) {
    try {
      const { url, key } = supabaseConfig();
      await fetch(`${url}/auth/v1/logout`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });
    } catch {
      // Always clear local cookies, even if remote sign-out is unavailable.
    }
  }

  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.delete("aantvyog-access-token");
  response.cookies.delete("aantvyog-refresh-token");
  response.cookies.delete("aantvyog-auth-verifier");
  return response;
}

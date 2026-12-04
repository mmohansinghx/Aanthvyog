import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.delete("aantvyog-access-token");
  response.cookies.delete("aantvyog-refresh-token");
  response.cookies.delete("aantvyog-auth-verifier");
  return response;
}

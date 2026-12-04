import { cookies } from "next/headers";

const ACCESS_COOKIE = "aantvyog-access-token";

export type AuthUser = {
  id: string;
  email?: string;
  user_metadata?: { avatar_url?: string; user_name?: string; full_name?: string };
};

function getConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase environment variables are not configured.");
  return { url: url.replace(/\\/$/, ""), key };
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const accessToken = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!accessToken) return null;

  const { url, key } = getConfig();
  const response = await fetch(`${url}/auth/v1/user`, {
    headers: { apikey: key, Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!response.ok) return null;
  return (await response.json()) as AuthUser;
}

export function supabaseConfig() {
  return getConfig();
}

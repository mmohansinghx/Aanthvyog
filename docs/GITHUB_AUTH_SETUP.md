# GitHub sign-in setup

This milestone adds a server-side Supabase Auth PKCE flow for GitHub sign-in.

## Required environment variables

Set these in `apps/web/.env.local` for local development and in the deployment environment for production:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

The anon/publishable key is intended for client-facing Supabase projects and must always be protected by Row Level Security. Never add a service-role key to a `NEXT_PUBLIC_*` variable or commit secrets.

## Supabase Auth URL configuration

- Local redirect allowlist: `http://localhost:3000/auth/callback`
- Set the Supabase Site URL to the canonical local URL during local development.
- Before testing, add the exact preview or production callback URL to the Redirect URLs allowlist.

## Flow

1. `/login` links to `/auth/login`.
2. The route creates a PKCE verifier/challenge and redirects to Supabase GitHub OAuth.
3. Supabase redirects to `/auth/callback`.
4. The callback exchanges the authorization code and stores access/refresh tokens in HttpOnly cookies.
5. Workspace routes check the Supabase user endpoint before rendering.
6. `/auth/logout` asks Supabase to revoke the active session, then clears the local auth cookies.

## Verification still required

- Configure the environment variables in the local/deployment environment.
- Test GitHub sign-in and sign-out in a running app.
- Confirm the production callback URL is allowlisted.
- Add refresh-token rotation so sessions renew without requiring another sign-in.
- Add database-backed project persistence in the next milestone.

No OAuth client secret or Supabase service-role key belongs in this repository.

For the current Vercel preview branch, add this exact callback URL to Supabase Auth → URL Configuration → Redirect URLs:

`https://aanthvyog-git-feat-supabase-github-auth-mmohansinghx-5368.vercel.app/auth/callback`

For production sign-in, also allowlist `https://aanthvyog.vercel.app/auth/callback`.

# Phase 1 — Supabase setup

## Approved provider direction

The founder approved Supabase for authentication and database, GitHub OAuth as the sign-in provider, and an INR 0 operating target. This is a provider decision, not proof that an account, OAuth app, project, or database has been configured.

## Zero-spend boundary

- Use Supabase Free only; review current quotas before enabling.
- Do not add a card, enable paid compute, or accept overage.
- Pause if a required feature is not available on the free tier.
- No production deployment is authorized by this phase.

## Setup steps

1. Create a Supabase project using the Free plan and choose the intended region only after reviewing the provider's current region and data-residency information.
2. In Authentication → Providers, enable GitHub and follow Supabase's current GitHub OAuth setup instructions.
3. In Authentication → URL Configuration, set the local callback URL to `http://localhost:3000/auth/callback` and add the exact production URL only when a deployment is separately approved.
4. Run `supabase/migrations/202612040001_initial_projects.sql` in the Supabase SQL Editor.
5. Copy `apps/web/.env.example` to `apps/web/.env.local` and set the Supabase project URL and anon/publishable key.
6. Keep the service-role key out of the app. This schema is designed for user-scoped access through RLS.

## Database scope

The initial migration creates the `public.projects` table with owner-scoped read, insert, update and delete policies. Every policy compares `owner_id` to `auth.uid()`. The client must never accept an arbitrary owner ID from form input.

## Verification checklist

- Sign in with GitHub and confirm callback returns to the app.
- Create a project as User A; confirm it appears in A's dashboard after refresh.
- Sign in as User B; confirm A's project is not visible or editable.
- Attempt direct API access with User B's session to A's project ID; RLS must deny it.
- Sign out and confirm protected routes redirect to sign-in.
- Confirm no service-role secret appears in browser bundles, logs, or Git.

## Current status

This document and SQL migration are the setup foundation. OAuth provider configuration, credentials, local app integration, and end-to-end RLS tests require the founder to complete the account setup and provide local environment variables. No account was created or configured by this change.

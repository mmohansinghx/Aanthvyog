-- AANTVYOG Phase 1: user-owned projects
-- Apply in Supabase SQL Editor after creating a project. RLS is enabled and
-- every user-facing row is scoped to auth.uid().

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  application_type text not null check (char_length(application_type) <= 80),
  objective text not null check (char_length(objective) between 20 and 4000),
  audience text not null check (char_length(audience) between 10 and 240),
  features jsonb not null default '[]'::jsonb,
  authentication_requirement text not null,
  database_requirement text not null,
  preferred_technology text not null default '',
  constraints_text text not null default '',
  additional_requirements text not null default '',
  status text not null default 'draft'
    check (status in ('draft','requirements','awaiting_approval','approved','in_progress','paused','cancelled','completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_owner_updated_idx
  on public.projects (owner_id, updated_at desc);

alter table public.projects enable row level security;

drop policy if exists "Users can read their own projects" on public.projects;
create policy "Users can read their own projects"
  on public.projects for select to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Users can create their own projects" on public.projects;
create policy "Users can create their own projects"
  on public.projects for insert to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can update their own projects" on public.projects;
create policy "Users can update their own projects"
  on public.projects for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can delete their own projects" on public.projects;
create policy "Users can delete their own projects"
  on public.projects for delete to authenticated
  using ((select auth.uid()) = owner_id);

create or replace function public.set_project_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_project_updated_at();

-- Do not add a service-role key to the browser. The app uses the anon/publishable
-- key with the authenticated user's session so RLS remains in force.

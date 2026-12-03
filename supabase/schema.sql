create table if not exists scripts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  author_name text not null,
  title text not null,
  kind text not null check (kind in ('script', 'dialogue', 'scene')),
  body text not null,
  is_winner boolean not null default false,
  created_at timestamptz not null default now()
);

alter table scripts enable row level security;

create policy "logged in users can read scripts"
  on scripts for select to authenticated using (true);

create policy "users can insert own scripts"
  on scripts for insert to authenticated
  with check (auth.uid() = user_id and is_winner = false);

create or replace view script_previews as
  select id, title, kind, author_name, left(body, 300) as preview, is_winner, created_at
  from scripts;

grant select on script_previews to anon, authenticated;
-- Cricket Aadudham (Visakhapatnam) — Live Supabase Schema Reference
-- Updated 2026-12-23: Added team_invites table & Free Player team creation RPCs.
-- Already deployed to Supabase project: cricketaadudham (nqqmdsmkilhrlypricli)
--
-- Security architecture:
--   * Passwords are bcrypt-hashed via pgcrypto in the unexposed `private.credentials` table.
--   * Opaque session tokens live in the unexposed `private.sessions` table (90-day expiry).
--   * RLS is enabled on every table in `public`.
--   * Direct SELECT is granted only on `teams`, `players`, and `matches`.
--   * All writes and private reads go through validated `public.rpc_*` functions
--     with `set search_path = ''` and explicit session token verification.
--
-- Live RPC Endpoints:
--   * rpc_register_team(p_team_name, p_location, p_captain_name, p_captain_age, p_captain_phone, p_captain_password, p_players)
--   * rpc_login_captain(p_username, p_password)
--   * rpc_login_player(p_username, p_password)
--   * rpc_register_free_player(p_username, p_age, p_phone, p_location, p_password)
--   * rpc_login_free_player(p_username, p_password)
--   * rpc_get_session(p_token)
--   * rpc_get_app_state(p_token)
--   * rpc_logout(p_token)
--   * rpc_toggle_team_active(p_token)
--   * rpc_update_team(p_token, p_name, p_location, p_captain_phone, p_is_active, p_players)
--   * rpc_send_match_request(p_token, p_to_team_id, p_date, p_time, p_overs, p_ground)
--   * rpc_respond_match_request(p_token, p_request_id, p_accept)
--   * rpc_send_join_request(p_token, p_team_id)
--   * rpc_respond_join_request(p_token, p_request_id, p_accept)
--   * rpc_mark_notifications_read(p_token)
--   * rpc_submit_bug_report(p_token, p_category, p_description)
--   * rpc_create_team_from_free_players(p_token, p_team_name, p_location, p_invited_ids)
--   * rpc_respond_team_invite(p_token, p_invite_id, p_accept)

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  captain_name text not null,
  captain_age int not null check (captain_age between 10 and 80),
  captain_phone text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  slot_number int not null check (slot_number >= 2),
  name text not null,
  age int not null check (age between 10 and 80),
  free_player_id uuid,
  created_at timestamptz not null default now(),
  constraint players_team_slot_unique unique (team_id, slot_number)
);

create table if not exists public.free_players (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  age int not null check (age between 10 and 80),
  phone text not null,
  location text not null,
  team_id uuid references public.teams(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.match_requests (
  id uuid primary key default gen_random_uuid(),
  from_team_id uuid not null references public.teams(id) on delete cascade,
  to_team_id uuid not null references public.teams(id) on delete cascade,
  match_date date not null,
  match_time text not null,
  overs text not null,
  ground text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  team_a_id uuid not null references public.teams(id) on delete cascade,
  team_b_id uuid not null references public.teams(id) on delete cascade,
  location text not null,
  match_date date not null,
  match_time text not null,
  overs text not null,
  status text not null default 'Upcoming' check (status in ('Today', 'Upcoming', 'Completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.join_requests (
  id uuid primary key default gen_random_uuid(),
  free_player_id uuid not null references public.free_players(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_type text not null check (recipient_type in ('captain', 'free')),
  recipient_id uuid not null,
  type text not null check (type in ('info', 'match_request', 'join_request', 'team_invite')),
  ref_id uuid,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.team_invites (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  free_player_id uuid not null references public.free_players(id) on delete cascade,
  invited_by_name text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.bug_reports (
  id uuid primary key default gen_random_uuid(),
  reporter text not null,
  category text not null,
  description text not null,
  created_at timestamptz not null default now()
);

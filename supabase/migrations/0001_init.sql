-- ToolBridge schema. Run in Supabase: SQL Editor -> paste -> Run (or `supabase db push`).
create extension if not exists pgcrypto;

-- ───────── profiles & workspaces ─────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare ws uuid;
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)));
  insert into public.workspaces (name, owner_id)
  values (coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)) || '''s workspace', new.id)
  returning id into ws;
  insert into public.workspace_members (workspace_id, user_id, role) values (ws, new.id, 'owner');
  insert into public.notifications (user_id, title, body)
  values (new.id, 'Welcome to ToolBridge', 'Connect an app, set your permissions, then add your MCP URL to your AI client.');
  return new;
end $$;

-- ───────── app tables ─────────
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  app_id text not null,
  label text not null default 'Default',
  secret_enc text,               -- AES-256-GCM sealed by the server; never selectable by clients
  created_at timestamptz not null default now()
);
create table if not exists public.permissions (
  user_id uuid not null references auth.users(id) on delete cascade,
  action_slug text not null,
  rule text not null check (rule in ('allow','ask','block')),
  updated_at timestamptz not null default now(),
  primary key (user_id, action_slug)
);
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  key_prefix text not null,
  key_hash text not null unique,
  last_used_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  action_slug text not null,
  args jsonb not null default '{}',
  source text not null default 'dashboard',
  status text not null default 'pending' check (status in ('pending','approved','rejected','executed','failed')),
  result jsonb,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create table if not exists public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null default 'dashboard',
  action_slug text not null,
  app_id text,
  status text not null check (status in ('success','error','blocked','pending_approval','rejected')),
  input_summary text,
  output_summary text,
  error text,
  credits int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists activity_user_time on public.activity_log (user_id, created_at desc);
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  instructions text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null default 'active',
  amount_cents int,
  stripe_session_id text unique,
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, topic text, message text not null,
  created_at timestamptz not null default now()
);

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ───────── row level security ─────────
alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.connections enable row level security;
alter table public.permissions enable row level security;
alter table public.api_keys enable row level security;
alter table public.approvals enable row level security;
alter table public.activity_log enable row level security;
alter table public.skills enable row level security;
alter table public.subscriptions enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "members read workspace" on public.workspaces for select using (
  owner_id = auth.uid() or exists (select 1 from public.workspace_members m where m.workspace_id = id and m.user_id = auth.uid()));
create policy "owner update workspace" on public.workspaces for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "members read members" on public.workspace_members for select using (
  user_id = auth.uid() or exists (select 1 from public.workspaces w where w.id = workspace_id and w.owner_id = auth.uid()));

create policy "own connections read" on public.connections for select using (auth.uid() = user_id);
create policy "own connections delete" on public.connections for delete using (auth.uid() = user_id);
-- clients may never read the sealed secret column:
revoke select on public.connections from anon, authenticated;
grant select (id, user_id, app_id, label, created_at) on public.connections to authenticated;

create policy "own permissions all" on public.permissions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own keys read" on public.api_keys for select using (auth.uid() = user_id);
revoke select on public.api_keys from anon, authenticated;
grant select (id, user_id, name, key_prefix, last_used_at, revoked_at, created_at) on public.api_keys to authenticated;
create policy "own keys revoke" on public.api_keys for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke update on public.api_keys from authenticated;
grant update (revoked_at) on public.api_keys to authenticated;

create policy "own approvals read" on public.approvals for select using (auth.uid() = user_id);
create policy "own activity read" on public.activity_log for select using (auth.uid() = user_id);
create policy "own skills all" on public.skills for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own subscriptions read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "own notifications read" on public.notifications for select using (auth.uid() = user_id);
create policy "own notifications update" on public.notifications for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own notifications delete" on public.notifications for delete using (auth.uid() = user_id);
create policy "anyone can send a contact message" on public.contact_messages for insert with check (true);
-- Writes to connections(insert), api_keys(insert), approvals, activity_log, subscriptions are done only by the server (service role).

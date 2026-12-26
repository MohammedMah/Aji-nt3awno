create table public.needs (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) <= 60),
  title text not null check (char_length(title) <= 100),
  category text not null check (char_length(category) <= 30),
  details text not null default '' check (char_length(details) <= 800),
  contact text not null check (char_length(contact) <= 80),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.needs enable row level security;
create function public.is_emi() returns boolean language sql stable as
$$ select coalesce((auth.jwt()->>'email') ~* '@([a-z0-9-]+\.)*emi\.ac\.ma$', false) $$;
create policy "read" on public.needs for select to authenticated using (public.is_emi());
create policy "add" on public.needs for insert to authenticated with check (public.is_emi() and user_id = auth.uid());
create policy "edit own" on public.needs for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "delete own" on public.needs for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.needs to authenticated;

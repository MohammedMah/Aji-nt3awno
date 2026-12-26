-- aji nt3awno — Supabase Database Schema & Row Level Security (RLS)
-- Paste this into Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  neighborhood text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists requests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  category text not null,
  urgency text not null check (urgency in ('urgent', 'soon', 'flexible')),
  description text not null,
  location text not null,
  contact_method text not null check (contact_method in ('whatsapp', 'email', 'inapp')),
  contact_value text,
  status text default 'open' check (status in ('open', 'helped')),
  created_at timestamptz default now()
);

create table if not exists offers (
  id uuid default gen_random_uuid() primary key,
  request_id uuid references requests(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  message text not null,
  contact text not null,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table requests enable row level security;
alter table offers enable row level security;

create policy "Public profiles are viewable" on profiles for select using (true);
create policy "Public requests are viewable" on requests for select using (true);
create policy "Public offers are viewable" on offers for select using (true);

create policy "Users insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);
create policy "Users create requests" on requests for insert with check (auth.uid() = user_id);
create policy "Users create offers" on offers for insert with check (auth.uid() = user_id);

create policy "Owners update own requests" on requests for update using (auth.uid() = user_id);
create policy "Owners delete own requests" on requests for delete using (auth.uid() = user_id);

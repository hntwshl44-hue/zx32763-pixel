
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  host_id text unique,
  role text not null default 'user',
  created_at timestamptz default now()
);

create table if not exists public.agencies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid references public.profiles(id),
  status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid references public.profiles(id),
  agency_id uuid references public.agencies(id),
  created_at timestamptz default now()
);

create table if not exists public.wallets (
  user_id uuid primary key references public.profiles(id),
  coins bigint not null default 0 check (coins >= 0)
);

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  coin_price bigint not null check (coin_price > 0)
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  amount bigint not null,
  type text not null,
  status text default 'pending',
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.agencies enable row level security;
alter table public.rooms enable row level security;
alter table public.wallets enable row level security;
alter table public.gifts enable row level security;
alter table public.transactions enable row level security;

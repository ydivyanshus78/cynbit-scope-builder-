create table leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null, email text not null, type text not null,
  problem text not null, features text, timeline text not null, brief text
);
alter table leads enable row level security;
grant select, insert on table public.leads to service_role;

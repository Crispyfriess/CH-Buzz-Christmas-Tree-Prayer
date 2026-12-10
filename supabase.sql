create table if not exists public.prayers (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 48),
  zone text not null check (zone in ('North East', 'North West', 'Central', 'East', 'West', 'Other')),
  prayer text not null check (char_length(prayer) between 1 and 500),
  created_at timestamptz not null default now()
);

alter table public.prayers enable row level security;

drop policy if exists "Anyone can read prayers" on public.prayers;
create policy "Anyone can read prayers" on public.prayers
  for select to anon using (true);

drop policy if exists "Anyone can add prayers" on public.prayers;
create policy "Anyone can add prayers" on public.prayers
  for insert to anon with check (true);

grant select, insert on public.prayers to anon;
grant usage, select on sequence public.prayers_id_seq to anon;

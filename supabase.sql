create table if not exists public.prayers (
  id bigint generated always as identity primary key,
  kind text not null default 'prayer',
  name text not null check (char_length(name) between 1 and 48),
  zone text not null check (char_length(zone) between 1 and 48),
  prayer text not null check (char_length(prayer) between 1 and 500),
  created_at timestamptz not null default now()
);

-- Keep existing prayer rows as prayers and allow new wishlist notes.
alter table public.prayers add column if not exists kind text not null default 'prayer';
alter table public.prayers drop constraint if exists prayers_kind_check;
alter table public.prayers add constraint prayers_kind_check check (kind in ('prayer', 'wishlist'));
alter table public.prayers drop constraint if exists prayers_zone_check;
alter table public.prayers drop constraint if exists prayers_zone_length_check;
alter table public.prayers add constraint prayers_zone_length_check check (char_length(zone) between 1 and 48);

alter table public.prayers enable row level security;

drop policy if exists "Anyone can read prayers" on public.prayers;
create policy "Anyone can read prayers" on public.prayers
  for select to anon using (true);

drop policy if exists "Anyone can add prayers" on public.prayers;
create policy "Anyone can add prayers" on public.prayers
  for insert to anon with check (true);

grant select, insert on public.prayers to anon;
grant usage, select on sequence public.prayers_id_seq to anon;

-- Run this once in the Supabase SQL editor.
-- Before running, replace the two example addresses (they appear twice)
-- with your email and your wife's email, in lower case.

create table public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 120),
  type        text not null default 'other'
              check (type in ('activity', 'flight', 'stay', 'food', 'transport', 'other')),
  date        date not null check (date between '2026-12-01' and '2027-01-31'),
  end_date    date check (end_date > date and end_date <= '2027-01-31'),
  all_day     boolean not null default false,
  start_time  text check (start_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  end_time    text check (end_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  location    text check (char_length(location) <= 200),
  ref         text check (char_length(ref) <= 80),
  url         text check (char_length(url) <= 500 and url ~* '^https?://'),
  cost        numeric(14,2) check (cost >= 0),
  currency    text check (currency in ('ARS', 'USD', 'EUR')),
  notes       text check (char_length(notes) <= 2000),
  updated_at  timestamptz not null default now()
);

-- Nobody can read or write the table unless a rule below allows it.
alter table public.events enable row level security;

-- People who are not signed in get nothing at all.
revoke all on public.events from anon;
grant select, insert, update, delete on public.events to authenticated;

-- Signed-in people get access only if their email is one of these two.
create policy "Only the two of us"
  on public.events
  for all
  to authenticated
  using      ((auth.jwt() ->> 'email') in ('you@example.com', 'wife@example.com'))
  with check ((auth.jwt() ->> 'email') in ('you@example.com', 'wife@example.com'));

-- Lets each phone see the other's changes straight away.
alter publication supabase_realtime add table public.events;

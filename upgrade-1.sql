-- Run this once in the Supabase SQL editor if the calendar was set up
-- before links and costs existed. It adds three optional fields to each
-- event and keeps everything already saved. Running it twice is harmless.

alter table public.events
  add column if not exists url      text check (char_length(url) <= 500 and url ~* '^https?://'),
  add column if not exists cost     numeric(14,2) check (cost >= 0),
  add column if not exists currency text check (currency in ('ARS', 'USD', 'EUR'));

-- Tells the API about the new fields straight away.
notify pgrst, 'reload schema';

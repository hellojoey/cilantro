-- Cilantro v4 — The Scan: one AI-written reading of a person, kept in their Profile.
--
-- Why a table and not a view or a recompute-on-read:
--   · The scan costs a model call. Storing it is what makes regeneration a thing
--     the user *earns* (25 more answers, or seven days) rather than something a
--     refresh button can spam. api/profile-scan.js reads this row before it will
--     consider calling the model at all.
--   · answers_count is the whole gate. It records how many answers the stored
--     scan was drawn from, so "have they answered 25 more since?" is a subtraction
--     rather than a guess. It is a count, never content.
--
-- Shape of `content` (mirrored by the JSON schema in api/profile-scan.js):
--   { whoYouSeem: {body, evidence[]}, disagreements: {...},
--     howYouComeAcross: {...}, tastes: {...}, closer: "" }
--   `evidence` holds question slugs (answers.question_slug) — the claim's receipts.
--
-- One row per user: the scan is a current reading, not a history. Regeneration
-- overwrites, and created_at is set explicitly by the endpoint so the seven-day
-- clock restarts with each new scan.

-- ══════════════════════════════════════════════════════════════
-- 1. PROFILE SCANS — the stored reading
--
-- user_id is the primary key (not just a foreign key): the uniqueness constraint
-- is what lets the endpoint upsert on conflict instead of racing a
-- select-then-insert against itself when a user double-taps generate.
-- ══════════════════════════════════════════════════════════════
create table if not exists public.profile_scans (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  content jsonb not null,
  model text not null,
  answers_count integer not null,
  created_at timestamptz not null default now()
);

alter table public.profile_scans enable row level security;

-- Self-scoped in every direction. There is no admin read policy here on purpose:
-- a scan is the most personal thing the app generates, and nothing in the product
-- needs Joey to be able to read someone else's. Aggregate curiosity is served by
-- ai_generations, which stores counts only.
-- (drop-then-create so this file is safe to re-run, like 002-006)
drop policy if exists "scans own select" on public.profile_scans;
create policy "scans own select" on public.profile_scans
  for select using (user_id = auth.uid());

drop policy if exists "scans own insert" on public.profile_scans;
create policy "scans own insert" on public.profile_scans
  for insert with check (user_id = auth.uid());

drop policy if exists "scans own update" on public.profile_scans;
create policy "scans own update" on public.profile_scans
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ══════════════════════════════════════════════════════════════
-- 2. AI GENERATIONS — admit 'profile_scan' as a kind
--
-- 006 pinned kind to ('questions','daily_reading','fine_print'). recordGeneration()
-- is deliberately best-effort — it swallows its own errors so a failed audit never
-- costs the caller their result — which means without this the scan's audit row
-- would be rejected by the check constraint and vanish with only a console warning.
-- Silently un-audited model calls are exactly what that table exists to prevent.
--
-- Drop-then-add keeps this re-runnable; the constraint name is Postgres's default
-- for the inline column check in 006.
-- ══════════════════════════════════════════════════════════════
alter table public.ai_generations
  drop constraint if exists ai_generations_kind_check;

alter table public.ai_generations
  add constraint ai_generations_kind_check
  check (kind in ('questions','daily_reading','fine_print','profile_scan'));

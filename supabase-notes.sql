create table public.notes (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  content text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.notes enable row level security;

create policy "自分のメモを読む" on public.notes
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "自分のメモを追加" on public.notes
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "自分のメモを更新" on public.notes
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on table public.notes to authenticated;

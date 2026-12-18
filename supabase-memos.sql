-- メモを何個でも保存できるテーブル（1回保存するごとに1行ふえる）
create table public.memos (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create index memos_user_created_idx on public.memos (user_id, created_at desc);

alter table public.memos enable row level security;

create policy "自分のメモを読む" on public.memos
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "自分のメモを追加" on public.memos
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "自分のメモを削除" on public.memos
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, delete on table public.memos to authenticated;

-- 前の notes テーブルのメモを、履歴にコピーしておく
insert into public.memos (user_id, content, created_at)
  select user_id, content, updated_at from public.notes where content <> '';

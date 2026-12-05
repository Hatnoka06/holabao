-- Holabao: dữ liệu người dùng (SPEC mục 7). Chạy một lần trong Supabase > SQL Editor.
-- Mọi bảng bật Row Level Security: mỗi người chỉ đọc/ghi dữ liệu của chính mình (user_id = auth.uid()).
-- Đồng bộ: mỗi dòng có updated_at (mili giây, giống Dexie); bản mới hơn thắng. Xóa = deleted true (để máy khác biết).

create table if not exists public.profiles (
  user_id uuid primary key references auth.users on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at bigint not null default 0
);

create table if not exists public.review_states (
  user_id uuid not null references auth.users on delete cascade,
  id text not null,               -- "<wordId>:<direction>"
  word_id text not null,
  direction text not null check (direction in ('recognize', 'recall')),
  card jsonb not null,            -- trạng thái FSRS (ts-fsrs Card)
  due bigint not null,
  updated_at bigint not null,
  deleted boolean not null default false,
  primary key (user_id, id)
);

create table if not exists public.attempts (
  user_id uuid not null references auth.users on delete cascade,
  client_key text not null,       -- "<deviceId>:<id Dexie>", không trùng giữa các máy
  word_id text not null,
  kind text not null,
  correct boolean not null,
  review boolean not null default false,
  at bigint not null,
  primary key (user_id, client_key)
);

create table if not exists public.daily_log (
  user_id uuid not null references auth.users on delete cascade,
  date text not null,             -- "YYYY-MM-DD" theo giờ máy
  seconds integer not null default 0,
  xp integer not null default 0,
  new_es integer not null default 0,
  new_zh integer not null default 0,
  checked_in boolean not null default false,
  updated_at bigint not null,
  primary key (user_id, date)
);

create table if not exists public.mistakes (
  user_id uuid not null references auth.users on delete cascade,
  word_id text not null,
  count integer not null,
  due_at bigint not null,
  updated_at bigint not null,
  deleted boolean not null default false,
  primary key (user_id, word_id)
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users on delete cascade,
  word_id text not null,
  updated_at bigint not null,
  deleted boolean not null default false,
  primary key (user_id, word_id)
);

create table if not exists public.content_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  item_id text not null,
  message text not null check (char_length(message) between 1 and 2000),
  created_at timestamptz not null default now()
);

-- Row Level Security
do $$
declare t text;
begin
  foreach t in array array['profiles','settings','review_states','attempts','daily_log','mistakes','favorites'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format(
      'create policy "own rows" on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;

-- Báo lỗi nội dung: người dùng gửi và xem báo cáo của mình; chủ dự án đọc trong dashboard
alter table public.content_reports enable row level security;
drop policy if exists "insert own" on public.content_reports;
create policy "insert own" on public.content_reports for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "read own" on public.content_reports;
create policy "read own" on public.content_reports for select to authenticated using (user_id = (select auth.uid()));

-- Tạo profile khi có tài khoản mới
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

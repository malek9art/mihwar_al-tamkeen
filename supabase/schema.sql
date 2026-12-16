-- ==========================================================
-- محور التمكين — قاعدة بيانات لوحة التحكم
-- ==========================================================

-- محتوى الموقع كاملًا في صف واحد (JSON)
create table if not exists public.site_content (
  id          smallint primary key default 1 check (id = 1),
  data        jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users (id) on delete set null
);

-- المستخدمون المسموح لهم بتعديل المحتوى
create table if not exists public.admins (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.admins enable row level security;

-- دالة تتحقق أن المستخدم الحالي مشرف
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- الجميع يقرأ المحتوى (الموقع العام)
drop policy if exists "content is public" on public.site_content;
create policy "content is public" on public.site_content
  for select to anon, authenticated using (true);

-- المشرفون فقط يضيفون أو يعدّلون
drop policy if exists "admins insert content" on public.site_content;
create policy "admins insert content" on public.site_content
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "admins update content" on public.site_content;
create policy "admins update content" on public.site_content
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- المستخدم يرى سجله فقط في جدول المشرفين
drop policy if exists "admins see self" on public.admins;
create policy "admins see self" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

-- تحديث وقت التعديل تلقائيًا
create or replace function public.touch_site_content()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  return new;
end;
$$;

drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch
  before insert or update on public.site_content
  for each row execute function public.touch_site_content();

grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant select on public.admins to authenticated;

-- ----------------------------------------------------------
-- بعد إنشاء حساب المشرف من Authentication → Users، شغّل:
-- insert into public.admins (user_id)
--   select id from auth.users where email = 'admin@example.com';
-- ----------------------------------------------------------

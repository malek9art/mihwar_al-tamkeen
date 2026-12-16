-- ==========================================================
-- محور التمكين — قاعدة بيانات لوحة التحكم
-- كل الأسماء تبدأ بـ mihwar_ حتى لا تتعارض مع جداول أخرى في نفس المشروع.
-- ==========================================================

-- محتوى الموقع كاملًا في صف واحد (JSON)
create table if not exists public.mihwar_site_content (
  id          smallint primary key default 1 check (id = 1),
  data        jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users (id) on delete set null
);

-- المستخدمون المسموح لهم بتعديل محتوى الموقع
create table if not exists public.mihwar_admins (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

alter table public.mihwar_site_content enable row level security;
alter table public.mihwar_admins enable row level security;

-- هل المستخدم الحالي مشرف على موقع محور التمكين؟
create or replace function public.mihwar_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.mihwar_admins where user_id = (select auth.uid()));
$$;

revoke all on function public.mihwar_is_admin() from public, anon;
grant execute on function public.mihwar_is_admin() to authenticated;

-- الجميع يقرأ المحتوى (الموقع العام)
drop policy if exists "mihwar content is public" on public.mihwar_site_content;
create policy "mihwar content is public" on public.mihwar_site_content
  for select to anon, authenticated using (true);

-- المشرفون فقط يضيفون أو يعدّلون
drop policy if exists "mihwar admins insert content" on public.mihwar_site_content;
create policy "mihwar admins insert content" on public.mihwar_site_content
  for insert to authenticated with check ((select public.mihwar_is_admin()));

drop policy if exists "mihwar admins update content" on public.mihwar_site_content;
create policy "mihwar admins update content" on public.mihwar_site_content
  for update to authenticated using ((select public.mihwar_is_admin())) with check ((select public.mihwar_is_admin()));

-- المستخدم يرى سجله فقط في جدول المشرفين
drop policy if exists "mihwar admins see self" on public.mihwar_admins;
create policy "mihwar admins see self" on public.mihwar_admins
  for select to authenticated using (user_id = (select auth.uid()));

-- تحديث وقت التعديل ومن عدّل تلقائيًا
create or replace function public.mihwar_touch_site_content()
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

drop trigger if exists mihwar_site_content_touch on public.mihwar_site_content;
create trigger mihwar_site_content_touch
  before insert or update on public.mihwar_site_content
  for each row execute function public.mihwar_touch_site_content();

revoke all on public.mihwar_site_content from anon, authenticated;
revoke all on public.mihwar_admins from anon, authenticated;
grant select on public.mihwar_site_content to anon, authenticated;
grant insert, update on public.mihwar_site_content to authenticated;
grant select on public.mihwar_admins to authenticated;

-- ----------------------------------------------------------
-- بعد إنشاء حساب المشرف من Authentication → Users، شغّل:
-- insert into public.mihwar_admins (user_id)
--   select id from auth.users where email = 'admin@example.com';
-- ----------------------------------------------------------

-- ==========================================================
-- أول دخول: المشرف يدخل برمز مؤقت ثم يُجبر على إنشاء كلمة مرور
-- ==========================================================
alter table public.mihwar_admins
  add column if not exists must_set_password boolean not null default true;

create or replace function public.mihwar_password_set()
returns void
language sql
security definer
set search_path = ''
as $$
  update public.mihwar_admins set must_set_password = false where user_id = (select auth.uid());
$$;

revoke all on function public.mihwar_password_set() from public, anon;
grant execute on function public.mihwar_password_set() to authenticated;

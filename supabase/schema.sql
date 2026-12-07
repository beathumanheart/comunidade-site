-- Bosque das Avelãs website — database setup for Supabase.
-- Run once: Supabase dashboard → SQL Editor → New query → paste all → Run.
-- Safe to run again (it skips what already exists).
--
-- One role for now: Admin = any member. A person becomes a member only when
-- they are INVITED (Authentication → Users → Invite user). Self sign-ups never
-- get edit rights, even if public sign-up is accidentally left on.

-- 1. Members --------------------------------------------------------------
create table if not exists public.members (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  email    text not null,
  added_at timestamptz not null default now()
);
alter table public.members enable row level security;

create or replace function public.is_member()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.members m where m.user_id = auth.uid());
$$;

drop policy if exists "members can see members" on public.members;
create policy "members can see members" on public.members
  for select to authenticated using (public.is_member());

-- Invited users become members automatically.
create or replace function public.add_invited_member()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.invited_at is not null then
    insert into public.members (user_id, email) values (new.id, new.email)
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_invited on auth.users;
create trigger on_auth_user_invited
  after insert on auth.users
  for each row execute function public.add_invited_member();

-- 2. Events and diary stories --------------------------------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null default 'event' check (kind in ('event', 'story')),
  status      text not null default 'draft' check (status in ('draft', 'published')),
  starts_on   date,
  ends_on     date,
  place       text check (place in ('quinta', 'beira', 'other')),
  place_other text,
  signup_url  text,
  funding     text not null default 'none' check (funding in ('none', 'enraizar', 'ces')),
  image_url   text,
  -- Texts per language: {"pt": {"title","summary","body","audience","price","image_alt"}, "en": {...}, "es": {...}}
  i18n        jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  text,
  constraint ends_after_start check (ends_on is null or starts_on is null or ends_on >= starts_on),
  constraint has_pt_title check (coalesce(i18n -> 'pt' ->> 'title', '') <> '')
);
alter table public.posts enable row level security;

create or replace function public.touch_post()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.jwt() ->> 'email', new.updated_by);
  return new;
end;
$$;

drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before insert or update on public.posts
  for each row execute function public.touch_post();

drop policy if exists "anyone reads published posts" on public.posts;
create policy "anyone reads published posts" on public.posts
  for select to anon, authenticated using (status = 'published');

drop policy if exists "members read all posts" on public.posts;
create policy "members read all posts" on public.posts
  for select to authenticated using (public.is_member());

drop policy if exists "members write posts" on public.posts;
create policy "members write posts" on public.posts
  for all to authenticated using (public.is_member()) with check (public.is_member());

-- 2b. Readable addresses (/diario/<slug>, /agenda/<slug>) ------------------
-- The slug is short: the part of the Portuguese title before a colon or dash
-- ("Martina: nove meses…" → martina), else its first three meaningful words
-- ("Mergulho de Outono 2026" → mergulho-outono-2026). It follows the title while
-- the post is a draft and stays fixed once published, so shared links keep working.
alter table public.posts add column if not exists slug text;
create unique index if not exists posts_slug_key on public.posts (slug);

create or replace function public.slugify(value text)
returns text
language sql immutable set search_path = ''
as $$
  select trim(both '-' from regexp_replace(
    lower(translate(coalesce(value, ''),
      'áàâãäåçéèêëíìîïñóòôõöúùûüýÿÁÀÂÃÄÅÇÉÈÊËÍÌÎÏÑÓÒÔÕÖÚÙÛÜÝ',
      'aaaaaaceeeeiiiinooooouuuuyyAAAAAACEEEEIIIINOOOOOUUUUY')),
    '[^a-z0-9]+', '-', 'g'));
$$;

create or replace function public.short_slug(title text)
returns text
language sql immutable set search_path = ''
as $$
  select coalesce(string_agg(w, '-' order by i), '')
  from (
    select w, i
    from unnest(string_to_array(public.slugify(split_part(regexp_replace(coalesce(title, ''), '\s[-–—]\s', ':'), ':', 1)), '-'))
      with ordinality as t(w, i)
    where w <> '' and w not in (
      'a','o','as','os','um','uma','uns','umas','de','do','da','dos','das','no','na','nos','nas','em','ao','aos','e',
      'com','por','para','pelo','pela','nossa','nossas','nosso','nossos','sua','suas','seu','seus',
      'el','la','los','las','del','y','en','con','nuestra','nuestras','nuestro','nuestros',
      'the','an','of','and','in','on','our','to')
    order by i
    limit 3
  ) words;
$$;

create or replace function public.set_post_slug()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  base text;
  candidate text;
  n int := 1;
begin
  -- Keep the slug of a post that is (and was) published.
  if coalesce(new.slug, '') <> '' and new.status = 'published'
     and (tg_op = 'INSERT' or old.status = 'published') then
    return new;
  end if;
  base := public.short_slug(new.i18n -> 'pt' ->> 'title');
  if base = '' then base := 'publicacao'; end if;
  candidate := base;
  while exists (select 1 from public.posts p where p.slug = candidate and p.id <> new.id) loop
    n := n + 1;
    candidate := base || '-' || n;
  end loop;
  new.slug := candidate;
  return new;
end;
$$;

drop trigger if exists posts_slug on public.posts;
create trigger posts_slug before insert or update on public.posts
  for each row execute function public.set_post_slug();

-- Give the posts that already exist their slug.
update public.posts set slug = null where slug is null;

-- 3. Site settings (top notice) ------------------------------------------
create table if not exists public.settings (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.settings enable row level security;

drop policy if exists "anyone reads settings" on public.settings;
create policy "anyone reads settings" on public.settings
  for select to anon, authenticated using (true);

drop policy if exists "members write settings" on public.settings;
create policy "members write settings" on public.settings
  for all to authenticated using (public.is_member()) with check (public.is_member());

insert into public.settings (key, value)
values ('notice', '{"active": false, "link": "", "text": {"pt": "", "en": "", "es": ""}}')
on conflict (key) do nothing;

-- 4. Images ----------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "members upload images" on storage.objects;
create policy "members upload images" on storage.objects
  for insert to authenticated with check (bucket_id = 'images' and public.is_member());

drop policy if exists "members change images" on storage.objects;
create policy "members change images" on storage.objects
  for update to authenticated using (bucket_id = 'images' and public.is_member());

drop policy if exists "members delete images" on storage.objects;
create policy "members delete images" on storage.objects
  for delete to authenticated using (bucket_id = 'images' and public.is_member());

-- 5. If someone was added before this script ran, make them a member by hand:
-- insert into public.members (user_id, email)
--   select id, email from auth.users where email = 'name@example.com'
--   on conflict do nothing;

-- 6. Team wiki (members only) ---------------------------------------------
-- How the site, domain, newsletter and email were set up, written for the next
-- comms team. Members read and edit it in the members' area → Team wiki.
-- Nobody else can read it: there is no policy for anonymous visitors, and the
-- repository (which is public) holds only this table, never the wiki's text.
-- Never write passwords or keys in it.
create table if not exists public.wiki_pages (
  slug       text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title      text not null check (title <> ''),
  body       text not null default '',
  position   int  not null default 100,
  updated_at timestamptz not null default now(),
  updated_by text
);
alter table public.wiki_pages enable row level security;

drop trigger if exists wiki_touch on public.wiki_pages;
create trigger wiki_touch before insert or update on public.wiki_pages
  for each row execute function public.touch_post();

drop policy if exists "members read the wiki" on public.wiki_pages;
create policy "members read the wiki" on public.wiki_pages
  for select to authenticated using (public.is_member());

drop policy if exists "members write the wiki" on public.wiki_pages;
create policy "members write the wiki" on public.wiki_pages
  for all to authenticated using (public.is_member()) with check (public.is_member());

revoke all on public.wiki_pages from anon;

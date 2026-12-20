begin;

create schema forthura_private;
revoke all on schema forthura_private from public, anon, authenticated;

create table forthura_private.issues (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,60}$')
);

insert into forthura_private.issues (slug) values
  ('prologus'), ('thomas'), ('danzoo'), ('prixy'), ('lilly'), ('ginerva'), ('prixy2'), ('rod'),
  ('lilly2'), ('danzoo2'), ('prixy3'), ('thoros'), ('ginerva2'), ('lilly3'), ('rod2'), ('danzoo3'),
  ('thoros2'), ('ginerva3'), ('lilly4'), ('prixy4'), ('danzoo4'), ('rod3'), ('thoros3'), ('lorena'),
  ('ginerva4'), ('rod4'), ('thoros4'), ('ginerva5'), ('marco'), ('lorena2'), ('prixy5'), ('rod5'),
  ('thoros5'), ('ginerva6'), ('marco2'), ('lorena3'), ('ginerva7'), ('prixy6'), ('rod6'), ('danzoo5'),
  ('lilly5'), ('thoros6'), ('prixy7'), ('danzoo6');

create table forthura_private.presence (
  visitor uuid primary key,
  seen_at timestamptz not null
);
create index presence_seen_at on forthura_private.presence (seen_at);

create table forthura_private.comments (
  id bigint generated always as identity primary key,
  issue text not null references forthura_private.issues (slug),
  token uuid not null unique,
  visitor uuid not null,
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 1500),
  created_at timestamptz not null default now()
);
create index comments_issue_id on forthura_private.comments (issue, id desc);
create index comments_visitor_time on forthura_private.comments (visitor, created_at);

create table forthura_private.completed_reads (
  issue text not null references forthura_private.issues (slug),
  visitor uuid not null,
  primary key (issue, visitor)
);

alter table forthura_private.issues enable row level security;
alter table forthura_private.presence enable row level security;
alter table forthura_private.comments enable row level security;
alter table forthura_private.completed_reads enable row level security;

create function forthura_private.check_issue(p_issue text)
returns void
language plpgsql stable set search_path = ''
as $$
begin
  if not exists (select 1 from forthura_private.issues where slug = p_issue) then
    raise sqlstate 'PT404' using message = 'Unknown comic';
  end if;
end;
$$;

create function public.forthura_presence(p_visitor uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  cutoff timestamptz := statement_timestamp() - interval '90 seconds';
begin
  if p_visitor is null then
    raise sqlstate 'PT400' using message = 'Invalid visitor';
  end if;

  delete from forthura_private.presence where seen_at <= cutoff;
  insert into forthura_private.presence (visitor, seen_at)
  values (p_visitor, statement_timestamp())
  on conflict (visitor) do update set seen_at = greatest(presence.seen_at, excluded.seen_at);

  return (select jsonb_build_object('count', count(*))
          from forthura_private.presence where seen_at > cutoff);
end;
$$;

create function public.forthura_comments(p_issue text, p_before bigint default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform forthura_private.check_issue(p_issue);
  if p_before <= 0 then
    raise sqlstate 'PT400' using message = 'Invalid cursor';
  end if;

  return (
    with page as (
      select id, name, message, (extract(epoch from created_at) * 1000)::bigint as "createdAt"
      from forthura_private.comments
      where issue = p_issue and id < coalesce(p_before, 9223372036854775807)
      order by id desc
      limit 21
    ), numbered as (
      select page, id, row_number() over (order by id desc) as row_num from page
    )
    select jsonb_build_object(
      'comments', coalesce(jsonb_agg(to_jsonb(page) order by id desc) filter (where row_num <= 20), '[]'::jsonb),
      'before', case when count(*) > 20 then min(id) filter (where row_num = 20) end
    ) from numbered
  );
end;
$$;

create function public.forthura_add_comment(p_issue text, p_visitor uuid, p_token uuid, p_name text, p_message text)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  clean_name text := btrim(p_name, E' \n\t\r');
  clean_message text := btrim(replace(replace(p_message, E'\r\n', E'\n'), E'\r', E'\n'), E' \n\t');
  posted forthura_private.comments;
begin
  perform forthura_private.check_issue(p_issue);
  if p_visitor is null or p_token is null or clean_name is null or clean_message is null
     or char_length(clean_name) not between 1 and 40 or clean_name ~ '[[:cntrl:]]'
     or char_length(clean_message) not between 1 and 1500
     or translate(clean_message, E'\n\t', '') ~ '[[:cntrl:]]' then
    raise sqlstate 'PT400' using message = 'Invalid comment';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_visitor::text, 0));
  select * into posted from forthura_private.comments
  where token = p_token and issue = p_issue and visitor = p_visitor;

  if not found then
    if exists (select 1 from forthura_private.comments
               where visitor = p_visitor and created_at > statement_timestamp() - interval '30 seconds') then
      raise sqlstate 'PT429' using message = 'Please wait before posting another comment';
    end if;
    insert into forthura_private.comments (issue, visitor, token, name, message)
    values (p_issue, p_visitor, p_token, clean_name, clean_message)
    returning * into posted;
  end if;

  return jsonb_build_object('comment', jsonb_build_object(
    'id', posted.id, 'name', posted.name, 'message', posted.message,
    'createdAt', (extract(epoch from posted.created_at) * 1000)::bigint
  ));
end;
$$;

create function public.forthura_readers(p_issue text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform forthura_private.check_issue(p_issue);
  return (select jsonb_build_object('count', count(*))
          from forthura_private.completed_reads where issue = p_issue);
end;
$$;

create function public.forthura_mark_read(p_issue text, p_visitor uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
begin
  perform forthura_private.check_issue(p_issue);
  if p_visitor is null then
    raise sqlstate 'PT400' using message = 'Invalid visitor';
  end if;

  insert into forthura_private.completed_reads (issue, visitor)
  values (p_issue, p_visitor) on conflict do nothing;

  return public.forthura_readers(p_issue);
end;
$$;

revoke all on function
  public.forthura_presence(uuid), public.forthura_comments(text, bigint),
  public.forthura_add_comment(text, uuid, uuid, text, text), public.forthura_readers(text),
  public.forthura_mark_read(text, uuid) from public, anon, authenticated;
grant execute on function
  public.forthura_presence(uuid), public.forthura_comments(text, bigint),
  public.forthura_add_comment(text, uuid, uuid, text, text), public.forthura_readers(text),
  public.forthura_mark_read(text, uuid) to anon;

commit;

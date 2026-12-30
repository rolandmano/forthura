insert into forthura_private.issues (slug)
values ('thoros8')
on conflict (slug) do nothing;

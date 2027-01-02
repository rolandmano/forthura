insert into forthura_private.issues (slug)
values ('prixy9')
on conflict (slug) do nothing;

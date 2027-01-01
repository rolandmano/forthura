insert into forthura_private.issues (slug)
values ('ahel2')
on conflict (slug) do nothing;

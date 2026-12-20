insert into forthura_private.issues (slug)
values ('lilly6'), ('thoros7')
on conflict (slug) do nothing;

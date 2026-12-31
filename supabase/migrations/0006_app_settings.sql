-- Pengaturan global aplikasi (singleton, id selalu 1).
create table if not exists app_settings (
  id                 int         primary key default 1 check (id = 1),
  submissions_locked boolean     not null default false,
  updated_by         uuid        references users (id) on delete set null,
  updated_at         timestamptz not null default now()
);

insert into app_settings (id, submissions_locked)
values (1, false)
on conflict (id) do nothing;

alter table app_settings enable row level security;

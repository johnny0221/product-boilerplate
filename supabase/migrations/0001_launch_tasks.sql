create table public.launch_tasks (
  id integer generated always as identity primary key,
  title text not null,
  done boolean not null default false
);

alter table public.launch_tasks enable row level security;
revoke all on public.launch_tasks from anon, authenticated;
grant select on public.launch_tasks to anon;
create policy "Public checklist" on public.launch_tasks for select to anon using (true);

insert into public.launch_tasks (title, done) values
  ('Start the app', true),
  ('Connect Supabase', true),
  ('Deploy to Vercel', false);

create table if not exists public.moa_study_records (
 user_id uuid not null references auth.users(id) on delete cascade,
 record_id text not null, payload jsonb not null,
 revision bigint not null default 1,
 primary key(user_id,record_id)
);
alter table public.moa_study_records enable row level security;
revoke all on public.moa_study_records from anon;
grant select,insert,update on public.moa_study_records to authenticated;
drop policy if exists moa_study_own on public.moa_study_records;
create policy moa_study_own on public.moa_study_records for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
insert into storage.buckets(id,name,public) values ('moa-study-private','moa-study-private',false) on conflict(id) do nothing;
drop policy if exists moa_study_files on storage.objects;
create policy moa_study_files on storage.objects for all to authenticated using (bucket_id='moa-study-private' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='moa-study-private' and (storage.foldername(name))[1]=auth.uid()::text);

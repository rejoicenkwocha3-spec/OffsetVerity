\set ON_ERROR_STOP off
\echo === signup trigger creates profile + welcome notification
insert into auth.users (id,email,raw_user_meta_data) values ('00000000-0000-0000-0000-00000000000a','alice@x.com','{"full_name":"Alice","company":"Co"}'),('00000000-0000-0000-0000-00000000000b','bob@x.com','{}');
select email, full_name, plan from ov_profiles order by email; select count(*) as their_profiles_also_filled from public.profiles;
select count(*) as ov_notifications from ov_notifications;
\echo === as ALICE (authenticated)
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
\echo -- cannot upgrade own plan (expect 0 rows updated):
update ov_profiles set plan='team' where id=auth.uid();
select plan from ov_profiles where id=auth.uid();
\echo -- can edit own company:
update ov_profiles set company='NewCo' where id=auth.uid(); select company from ov_profiles where id=auth.uid();
\echo -- sees only own profile (expect 1):
select count(*) from ov_profiles;
\echo -- insert 3 ov_assessments on free plan OK, 4th must fail:
insert into ov_assessments (project_name,inputs,pillar_scores,score,rating) values ('P1','{}','{}',70,'BBB');
insert into ov_assessments (project_name,inputs,pillar_scores,score,rating) values ('P2','{}','{}',70,'BBB');
insert into ov_assessments (project_name,inputs,pillar_scores,score,rating) values ('P3','{}','{}',70,'BBB');
insert into ov_assessments (project_name,inputs,pillar_scores,score,rating) values ('P4','{}','{}',70,'BBB');
select count(*) as alice_assessments from ov_assessments;
\echo -- cannot insert assessment as someone else:
insert into ov_assessments (user_id,project_name,inputs,pillar_scores,score,rating) values ('00000000-0000-0000-0000-00000000000b','spoof','{}','{}',1,'D');
\echo -- cannot write ov_subscriptions / call ov_activate_plan:
insert into ov_subscriptions (user_id,plan) values (auth.uid(),'team');
select ov_activate_plan('alice@x.com','team','x');
\echo -- cannot read ov_payment_events:
select count(*) from ov_payment_events;
\echo -- ov_watchlist own:
insert into ov_watchlist (project_id) values (1); select count(*) as watch from ov_watchlist;
\echo === as BOB: isolation
reset role; set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select count(*) as bob_sees_assessments from ov_assessments; select count(*) as bob_sees_watch from ov_watchlist; select count(*) as bob_sees_alice_notifs from ov_notifications where user_id='00000000-0000-0000-0000-00000000000a';
\echo === reference data readable, ANON can post forms but not read them
reset role; set role anon; reset request.jwt.claim.sub;
select count(*) as anon_projects from ov_projects;
insert into ov_contact_messages (name,email,message) values ('n','e@x.com','hello there world'); insert into ov_newsletter_subscribers (email) values ('a@b.com');
select count(*) as anon_reads_contact from ov_contact_messages; select count(*) as anon_reads_profiles from ov_profiles;
\echo === existing shared-auth user WITHOUT an ov profile (created before install)
delete from ov_profiles where email='bob@x.com';
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
insert into ov_profiles (id,email,plan) values (auth.uid(),'bob@x.com','free'); select plan as bob_self_created from ov_profiles;
insert into ov_profiles (id,email,plan) values ('00000000-0000-0000-0000-0000000000cc','evil@x.com','free');
reset role; delete from ov_profiles where email='bob@x.com';
select ov_activate_plan('bob@x.com','starter','selar-2'); select plan as bob_activated_without_profile from ov_profiles where email='bob@x.com';
\echo === admin activation (postgres) then limit rises
reset role; select ov_activate_plan('alice@x.com','pro','selar-1'); select plan from ov_profiles where email='alice@x.com';
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
insert into ov_assessments (project_name,inputs,pillar_scores,score,rating) values ('P4','{}','{}',70,'BBB'); select count(*) as alice_after_upgrade from ov_assessments;
reset role; \echo === re-run seed keeps user data
\i /home/user/OffsetVerity/supabase/seed.sql
select count(*) as assessments_survive_reseed from ov_assessments;

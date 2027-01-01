-- Run once in Supabase: SQL Editor > New query > Run.
create table goals (user_id uuid not null default auth.uid() references auth.users on delete cascade, id bigint not null,
  title text not null check (length(trim(title)) between 1 and 200), why text not null default '', cat text, primary key (user_id, id));
create table check_ins (user_id uuid not null default auth.uid(), goal_id bigint not null, month int not null check (month between 0 and 11),
  status text not null check (status in ('done','on','off')), note text not null default '',
  primary key (user_id, goal_id, month), foreign key (user_id, goal_id) references goals on delete cascade);
create table habits (user_id uuid not null default auth.uid() references auth.users on delete cascade, id bigint not null,
  name text not null check (length(trim(name)) between 1 and 200), primary key (user_id, id));
create table habit_days (user_id uuid not null default auth.uid(), habit_id bigint not null, day date not null,
  primary key (user_id, habit_id, day), foreign key (user_id, habit_id) references habits on delete cascade);
create table journal (user_id uuid not null default auth.uid() references auth.users on delete cascade, id bigint not null,
  date date not null, mood text not null default '', text text not null, primary key (user_id, id));

-- No future records (one day of slack for time zones).
create function no_future() returns trigger language plpgsql as $$
declare d date;
begin
  if tg_table_name = 'check_ins' then d := make_date(2027, new.month + 1, 1);
  elsif tg_table_name = 'habit_days' then d := new.day;
  else d := new.date; end if;
  if d > current_date + 1 then raise exception 'That date has not arrived yet'; end if;
  return new;
end $$;
create trigger t before insert or update on check_ins for each row execute function no_future();
create trigger t before insert or update on habit_days for each row execute function no_future();
create trigger t before insert or update on journal for each row execute function no_future();

-- Each person can only see and change their own rows.
do $$ declare t text; begin
  foreach t in array array['goals','check_ins','habits','habit_days','journal'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy own on %I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    execute format('grant select, insert, update, delete on %I to authenticated', t);
    execute format('revoke all on %I from anon', t);
  end loop;
end $$;

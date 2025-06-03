
-- Table: muas
create table if not exists muas (
  id serial primary key,
  name text not null,
  city text not null,
  services text[] not null,
  bio text,
  portfolio text[] not null default '{}',
  rating numeric,
  reviews integer,
  price numeric,
  created_at timestamp with time zone not null default now()
);

-- Table: mua_reviews
create table if not exists mua_reviews (
  id serial primary key,
  mua_id integer not null references muas(id) on delete cascade,
  user_name text not null,
  comment text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  created_at timestamp with time zone not null default now()
);

-- Table: users
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  created_at timestamp with time zone not null default now()
);

-- Enum: booking_status
do $$
begin
  if not exists (select 1 from pg_type where typname = 'booking_status') then
    create type booking_status as enum ('pending', 'confirmed', 'completed', 'cancelled');
  end if;
end
$$;

-- Table: bookings
create table if not exists bookings (
  id serial primary key,
  mua_id integer not null references muas(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  service text not null,
  event_date date not null,
  status booking_status not null default 'pending',
  created_at timestamp with time zone not null default now()
);


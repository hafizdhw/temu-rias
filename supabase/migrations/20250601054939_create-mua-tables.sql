
-- Enum: registration_status
do $$
begin
  if not exists (select 1 from pg_type where typname = 'registration_status') then
    create type registration_status as enum ('complete', 'incomplete');
  end if;
end
$$;

-- Table: client_profiles
create table if not exists client_profiles (
  id serial primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  phone text,
  first_name text not null,
  last_name text not null
);

-- Table: muas
create table if not exists muas (
  id serial primary key,
  -- user_id is now nullable to allow seed data without user linkage
  user_id uuid references auth.users(id) on delete cascade,
  owner_name text not null,
  name text not null,
  city text not null,
  services text[] not null,
  bio text,
  avatar text, -- avatar field for MUA's profile picture
  portfolio text[] not null default '{}',
  price numeric,
  created_at timestamp with time zone not null default now(),
  verified boolean,
  main_services text[],
  services_list jsonb,
  whatsapp text,
  location_url text,
  instagram text,
  tiktok text,
  other_socials jsonb,
  overall_rating numeric,
  total_reviews integer,
  availability text,
  registration_status registration_status not null default 'incomplete'
);

-- Table: mua_reviews
create table if not exists mua_reviews (
  id serial primary key,
  mua_id integer not null references muas(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  comment text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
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
  user_id uuid not null references auth.users(id) on delete cascade,
  service text not null,
  event_date date not null,
  status booking_status not null default 'pending',
  created_at timestamp with time zone not null default now()
);

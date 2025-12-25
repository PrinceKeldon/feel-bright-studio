Supabase Schema — WonderWizAI
Purpose
This document defines the Supabase database schema and Row Level Security (RLS) for WonderWizAI.
WonderWizAI is an emotion-based creativity app for children where:
	•	Only caregivers authenticate
	•	Children never have auth accounts
	•	All child-related data is owned by the caregiver
	•	Activities and emotions are public, read-only reference data
This schema is designed to be:
	•	Secure (COPPA-aware)
	•	Lovable-compatible
	•	Easy to reset and reseed
	•	Scalable for analytics and multi-child households

Security Model (Non-Negotiable)
	•	Authentication is handled by auth.users (caregivers only)
	•	Each authenticated caregiver has one caregiver_profiles row
	•	Children belong to exactly one caregiver
	•	Every private table includes caregiver_id
	•	All RLS policies must compare caregiver_id = auth.uid()
	•	Activities and emotions are never editable from the client

Tables Overview
Supabase-managed
	•	auth.users (caregivers only)
Application tables
	1	caregiver_profiles
	2	child_profiles
	3	emotions
	4	activities
	5	activity_emotions
	6	mood_logs
	7	activity_favorites
	8	activity_history

Table Definitions

1. caregiver_profiles
Purpose Stores profile data for authenticated caregivers. One-to-one with auth.users.
Ownership id = auth.users.id
create table caregiver_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz default now()
);

2. child_profiles
Purpose Stores child profiles managed by a caregiver.
Ownership caregiver_id → caregiver_profiles.id
create table child_profiles (
  id uuid primary key default gen_random_uuid(),
  caregiver_id uuid references caregiver_profiles(id) on delete cascade,
  display_name text not null,
  age integer not null,
  avatar_icon text,
  created_at timestamptz default now()
);

3. emotions
Purpose Reference table defining supported emotions. Public, read-only.
create table emotions (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  emoji text,
  category text,
  color_hex text,
  created_at timestamptz default now()
);

4. activities
Purpose Stores creative activity prompts tied to emotions. Public, read-only from client.
create table activities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  estimated_time text,
  difficulty text check (difficulty in ('easy','medium','messy')),
  min_age integer,
  max_age integer,
  materials jsonb,
  material_alternatives jsonb,
  goal text,
  status text default 'active',
  created_at timestamptz default now()
);

5. activity_emotions
Purpose Many-to-many relationship between activities and emotions.
create table activity_emotions (
  activity_id uuid references activities(id) on delete cascade,
  emotion_id uuid references emotions(id) on delete cascade,
  primary key (activity_id, emotion_id)
);

6. mood_logs
Purpose Tracks when a caregiver logs a child’s emotional state.
Ownership caregiver_id → auth.users.id
create table mood_logs (
  id uuid primary key default gen_random_uuid(),
  caregiver_id uuid references caregiver_profiles(id) on delete cascade,
  child_id uuid references child_profiles(id) on delete cascade,
  emotion_id uuid references emotions(id),
  created_at timestamptz default now()
);

7. activity_favorites
Purpose Tracks favorite activities per child.
create table activity_favorites (
  id uuid primary key default gen_random_uuid(),
  caregiver_id uuid references caregiver_profiles(id) on delete cascade,
  child_id uuid references child_profiles(id) on delete cascade,
  activity_id uuid references activities(id) on delete cascade,
  created_at timestamptz default now(),
  unique (child_id, activity_id)
);

8. activity_history
Purpose Tracks completed activities per child.
create table activity_history (
  id uuid primary key default gen_random_uuid(),
  caregiver_id uuid references caregiver_profiles(id) on delete cascade,
  child_id uuid references child_profiles(id) on delete cascade,
  activity_id uuid references activities(id),
  completed_at timestamptz default now()
);

Row Level Security (RLS)
Enable RLS
alter table caregiver_profiles enable row level security;
alter table child_profiles enable row level security;
alter table mood_logs enable row level security;
alter table activity_favorites enable row level security;
alter table activity_history enable row level security;
alter table activities enable row level security;
alter table emotions enable row level security;
alter table activity_emotions enable row level security;

Caregiver Profiles
create policy "Caregiver can read own profile"
on caregiver_profiles
for select
using (id = auth.uid());

create policy "Caregiver can update own profile"
on caregiver_profiles
for update
using (id = auth.uid());

Child Profiles
create policy "Caregiver manages own children"
on child_profiles
for all
using (caregiver_id = auth.uid())
with check (caregiver_id = auth.uid());

Mood Logs
create policy "Caregiver manages own mood logs"
on mood_logs
for all
using (caregiver_id = auth.uid())
with check (caregiver_id = auth.uid());

Activity Favorites & History
create policy "Caregiver manages own activity favorites"
on activity_favorites
for all
using (caregiver_id = auth.uid())
with check (caregiver_id = auth.uid());

create policy "Caregiver manages own activity history"
on activity_history
for all
using (caregiver_id = auth.uid())
with check (caregiver_id = auth.uid());

Public Read-Only Content
create policy "Public read emotions"
on emotions
for select
using (true);

create policy "Public read activities"
on activities
for select
using (status = 'active');

create policy "Public read activity emotions"
on activity_emotions
for select
using (true);
⚠️ No insert, update, or delete policies are defined for these tables. Client-side mutation is not allowed.

Implementation Notes for Lovable
	•	Create tables exactly as defined
	•	Enable RLS on all listed tables
	•	Do not allow children to authenticate
	•	Do not allow client-side writes to activities, emotions, or activity_emotions
	•	Do not infer additional relationships
	•	Ask for confirmation before making destructive changes

End of Document

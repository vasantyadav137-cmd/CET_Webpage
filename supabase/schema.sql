-- Reference SQL Schema for Maharashtra Science Portal (Supabase PostgreSQL)
-- Run only if tables are not already created in your Supabase project.

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  exam_category text not null check (exam_category in ('12th_hsc', 'mht_cet')),
  resource_type text not null check (resource_type in ('notes', 'pyq', 'important_questions', 'important_topics', 'syllabus', 'timetable')),
  subject text not null check (subject in ('Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'All')),
  stream text not null default 'Both' check (stream in ('PCM', 'PCB', 'Both')),
  note_format text check (note_format in ('Chapter-wise', 'Complete Module', 'Formula Sheet', 'Short Notes')),
  chapter_or_title text not null,
  year_label text,
  edition_status text not null default 'Current' check (edition_status in ('Current', 'Previous Year', 'Coming Soon')),
  file_url text,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.colleges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  college_type text not null check (college_type in ('Government', 'Autonomous', 'Private')),
  stream text not null check (stream in ('Engineering (PCM)', 'Pharmacy / Agri (PCB)', 'Both')),
  top_branches text not null default '',
  cutoff_range text not null default '',
  official_url text,
  status text not null default 'Published' check (status in ('Published', 'Coming Soon')),
  created_at timestamptz not null default now()
);

create table if not exists public.college_cutoffs (
  id uuid primary key default gen_random_uuid(),
  college_name text not null,
  city text not null,
  branch text not null,
  category text not null,
  seat_type text not null,
  closing_percentile numeric(5,2) not null,
  closing_rank integer,
  year_label text not null default '2024-25'
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  phone text not null,
  email text not null,
  exam_target text not null,
  percentile_or_score text,
  selected_plan text not null,
  message text,
  status text not null default 'Pending',
  created_at timestamptz not null default now()
);

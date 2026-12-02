# MahaSci Hub — Maharashtra 12th HSC, MHT-CET & CAP Counseling Portal

Production-ready full-stack web application built with **Next.js (App Router)**, **Tailwind CSS**, and **Supabase** for Maharashtra Science students.

## Features

- **Home (`/`)**: Gradient hero with quick search bar, 4 primary track cards, live counters (Subjects, Study Resources, Colleges Listed), and official MSBSHSE / CET Cell reference links.
- **12th HSC Science (`/hsc`)**: 6 resource tabs (Notes, PYQs, Important Questions, Important Topics, Syllabus, Timetable) with Subject and Note Format filters, `Current` / `Previous Year` / `Coming Soon` status badges.
- **MHT-CET (`/mht-cet`)**: PCM / PCB stream toggle + 6 resource tabs with Subject and Note Format filters.
- **CAP College Predictor (`/predictor`)**: Percentile, Category, Rank, City, and Branch filters backed by `GET /api/predict`, labeling matches as `Safe` or `Target`.
- **CAP Counseling & Top Colleges (`/counseling`)**: Step-by-step CAP guide, interactive document checklist, HU / OHU / State-Level seat code explainer (`GOPENH`, `GOPENO`, `GOPENS`), and filterable Top Colleges directory.
- **Mentorship & Counseling (`/services`)**: 3 pricing plans (CAP Counselor ₹6,000, Personal Mentor ₹7,000, Combo ₹12,000), upcoming digital pack teasers, and Lead Booking form (`POST /api/bookings`).
- **Protected Admin Panel (`/admin`)**: Password-protected dashboard (`ADMIN_PASSWORD`) with 4 management tabs: Study Resources (including server-side PDF upload to `study-materials` bucket), Top Colleges, Cutoff CSV Bulk Import, and Student Bookings.

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   Required variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never exposed to client)
   - `ADMIN_PASSWORD`

3. **Verify Supabase tables & bucket**:
   Ensure `resources`, `colleges`, `college_cutoffs`, and `bookings` tables exist (see `supabase/schema.sql` for reference) and the `study-materials` storage bucket is set to public.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Vercel Deployment

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Add all 4 environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`) in **Project Settings → Environment Variables**.
4. Deploy. Next.js App Router API routes and server components will run automatically on Vercel.

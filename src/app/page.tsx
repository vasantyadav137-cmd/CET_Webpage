import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  Compass,
  ExternalLink,
  FileCheck2,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { getSupabasePublicServerClient } from '@/lib/supabase/server';
import HomeSearchBar from '@/components/HomeSearchBar';

export const dynamic = 'force-dynamic';

async function getLiveCounts() {
  const supabase = getSupabasePublicServerClient();
  if (!supabase) {
    return { resourcesCount: 0, collegesCount: 0 };
  }

  const [resourcesRes, collegesRes] = await Promise.all([
    supabase.from('resources').select('id', { count: 'exact', head: true }),
    supabase.from('colleges').select('id', { count: 'exact', head: true }),
  ]);

  return {
    resourcesCount: resourcesRes.count ?? 0,
    collegesCount: collegesRes.count ?? 0,
  };
}

const ENTRY_CARDS = [
  {
    title: '12th HSC Board (Science)',
    description:
      'Chapter-wise notes, board PYQs, important questions, high-weightage topics, syllabus & timetables.',
    href: '/hsc',
    cta: 'Explore HSC Resources',
    icon: BookOpen,
    accent: 'bg-blue-50 text-[#1D4ED8]',
  },
  {
    title: 'MHT-CET (PCM & PCB)',
    description:
      'Stream-specific formula sheets, short notes, shift-wise PYQs, mock topics & exam schedule.',
    href: '/mht-cet',
    cta: 'Explore MHT-CET',
    icon: Sparkles,
    accent: 'bg-violet-50 text-[#6D28D9]',
  },
  {
    title: 'College Predictor',
    description:
      'Enter your CET percentile, category, city & branch to find Safe and Target CAP colleges.',
    href: '/predictor',
    cta: 'Predict Colleges',
    icon: Calculator,
    accent: 'bg-emerald-50 text-[#15803D]',
  },
  {
    title: 'Mentorship & Counseling',
    description:
      '1-on-1 study roadmap, CAP option-form choice filling & personal admission guidance.',
    href: '/services',
    cta: 'View Plans',
    icon: Users,
    accent: 'bg-amber-50 text-[#B45309]',
  },
];

export default async function HomePage() {
  const { resourcesCount, collegesCount } = await getLiveCounts();

  return (
    <div className="space-y-12 pb-8">
      {/* Hero Banner */}
      <section
        className="text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        style={{
          background: 'linear-gradient(135deg, #0B1F3A 0%, #1E3A8A 55%, #2563EB 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide">
            <span>Maharashtra State Board &amp; State CET Cell Aspirants</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Your Complete Portal for 12th HSC Science, MHT-CET &amp; CAP Admissions
          </h1>

          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Access structured study materials, previous year question papers, percentile-based CAP
            college predictions, and expert 1-on-1 admission counseling in one clean academic hub.
          </p>

          <div className="pt-2">
            <HomeSearchBar />
          </div>
        </div>
      </section>

      {/* Live Counters Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="academic-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0F172A]">5</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Subjects Covered (PCMB + Eng)
              </p>
            </div>
          </div>

          <div className="academic-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#15803D] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0F172A]">{resourcesCount}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Study Resources Indexed
              </p>
            </div>
          </div>

          <div className="academic-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0F172A]">{collegesCount}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Colleges Listed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Main Entry Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Choose Your Academic Track
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Jump directly to your exam preparation or CAP admission tools.
            </p>
          </div>
          <Link
            href="/counseling"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            <Compass className="w-4 h-4" />
            CAP Counseling &amp; Top Colleges Directory
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENTRY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="academic-card p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.accent}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8]">
                  {card.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Official Reference Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-2xl border border-blue-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #EFF6FF 0%, #E0F2FE 100%)',
          }}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white text-[#1D4ED8] text-xs font-bold border border-blue-200">
              Official Reference Notice
            </span>
            <h2 className="text-xl font-bold text-[#0F172A]">
              Verify Official Exam Notifications &amp; CAP Schedules
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              For official board exam circulars, hall tickets, MHT-CET scorecards, and CAP Round
              allotment letters, always refer directly to the Maharashtra State Board (MSBSHSE) and
              State CET Cell portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://www.mahahsscboard.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-sm border border-[#E2E8F0] hover:border-[#1D4ED8] transition-colors shadow-sm"
            >
              MSBSHSE Official
              <ExternalLink className="w-4 h-4 text-[#1D4ED8]" />
            </a>
            <a
              href="https://cetcell.mahacet.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm shadow-sm"
            >
              CET Cell Portal
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

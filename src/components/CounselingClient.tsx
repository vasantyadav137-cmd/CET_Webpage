'use client';

import { useMemo, useState } from 'react';
import {
  Building2,
  CheckSquare,
  ExternalLink,
  Info,
  MapPin,
  Search,
  Square,
} from 'lucide-react';
import { CollegeItem } from '@/types/database';
import { StatusBadge } from './Badges';

const CAP_STEPS = [
  {
    step: 'Step 1: Online Registration & Fee Payment',
    detail:
      'Register on the State CET Cell CAP portal using your MHT-CET / JEE Main application number and pay the counseling registration fee.',
  },
  {
    step: 'Step 2: Document Verification (E-Scrutiny / Physical FC)',
    detail:
      'Upload scanned documents for E-Scrutiny or visit a Facilitation Center (FC) to verify marksheets, domicile, and category certificates.',
  },
  {
    step: 'Step 3: Provisional & Final Merit List',
    detail:
      'Check your State General Merit Number and Category Merit Number. Raise grievances immediately if any data is incorrect.',
  },
  {
    step: 'Step 4: CAP Round 1, 2 & 3 Option Form Filling',
    detail:
      'Arrange your college + branch preferences in strict order of priority (Preference #1 is auto-locked as Freeze if allotted).',
  },
  {
    step: 'Step 5: Seat Acceptance (Freeze / Betterment) & Reporting',
    detail:
      'Pay the seat acceptance fee online and report to the allotted institute within the deadline with original documents.',
  },
];

const DOCUMENTS_CHECKLIST = [
  'MHT-CET / JEE Main Score Card & Admit Card',
  '10th (SSC) & 12th (HSC) Marksheets and Passing Certificates',
  'School / College Leaving Certificate (LC / TC)',
  'Maharashtra State Domicile Certificate / Birth Certificate',
  'Caste Certificate & Caste Validity Certificate (if applicable)',
  'Non-Creamy Layer (NCL) Certificate valid up to March 31 (OBC/NT/VJ/SBC)',
  'EWS Eligibility Certificate / Income Certificate (for EWS / TFWS)',
  'Aadhaar Card & Recent Passport-size Photographs',
];

const SEAT_CODES = [
  {
    code: 'GOPENH',
    title: 'General Open — Home University (HU)',
    desc: 'Seats reserved for candidates who passed 12th HSC from a school/college within the same Home University jurisdiction as the engineering college (70% quota in non-autonomous/state institutes).',
  },
  {
    code: 'GOPENO',
    title: 'General Open — Other than Home University (OHU)',
    desc: 'Seats for Maharashtra candidates applying from outside the college’s Home University jurisdiction (30% OHU quota).',
  },
  {
    code: 'GOPENS',
    title: 'General Open — State Level',
    desc: 'All-Maharashtra merit seats applicable in Autonomous / Government / University-managed institutes (e.g., COEP, VJTI, PICT, SPIT) where HU/OHU split does not apply.',
  },
];

export default function CounselingClient({
  initialColleges,
  initialSearch = '',
}: {
  initialColleges: CollegeItem[];
  initialSearch?: string;
}) {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState(initialSearch);
  const [cityFilter, setCityFilter] = useState('All');
  const [streamFilter, setStreamFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const cities = useMemo(() => {
    const set = new Set(initialColleges.map((c) => c.city).filter(Boolean));
    return ['All', ...Array.from(set).sort()];
  }, [initialColleges]);

  const filteredColleges = useMemo(() => {
    return initialColleges.filter((college) => {
      if (cityFilter !== 'All' && college.city !== cityFilter) return false;
      if (streamFilter !== 'All' && college.stream !== streamFilter && college.stream !== 'Both') {
        return false;
      }
      if (typeFilter !== 'All' && college.college_type !== typeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${college.name} ${college.city} ${college.top_branches} ${college.college_type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialColleges, cityFilter, streamFilter, typeFilter, search]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  return (
    <div className="space-y-12">
      {/* CAP Guide & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 academic-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Step-by-Step CAP Counseling Guide
              </h2>
              <p className="text-sm text-[#475569]">
                Follow the Centralised Admission Process (CAP) sequence carefully.
              </p>
            </div>
            <a
              href="https://cetcell.mahacet.org/cap/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-gradient inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shrink-0 self-start"
            >
              Official CAP Portal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            {CAP_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">{item.step}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Document Checklist */}
        <div className="academic-card p-6 sm:p-7 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Document Checklist</h2>
            <p className="text-xs text-[#475569] mt-1">
              Click items to track your verification readiness.
            </p>
          </div>

          <div className="space-y-2.5">
            {DOCUMENTS_CHECKLIST.map((doc) => {
              const checked = !!checkedDocs[doc];
              return (
                <button
                  key={doc}
                  type="button"
                  onClick={() => toggleDoc(doc)}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-200 text-[#0F172A]'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-slate-50'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={checked ? 'line-through text-slate-500' : 'font-medium'}>
                    {doc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* HU / OHU / State-Level Seat Codes Explainer */}
      <div
        className="rounded-2xl border border-blue-200 p-6 sm:p-8 space-y-5"
        style={{
          background: 'linear-gradient(135deg, #EFF6FF 0%, #E0F2FE 100%)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <Info className="w-5 h-5 text-[#1D4ED8]" />
          <h2 className="text-xl font-bold text-[#0F172A]">
            Understanding CAP Seat Codes (HU / OHU / State-Level)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SEAT_CODES.map((item) => (
            <div key={item.code} className="bg-white rounded-xl border border-blue-100 p-4 space-y-2">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-[#DBEAFE] text-[#1D4ED8] text-xs font-extrabold tracking-wide">
                {item.code}
              </span>
              <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top Colleges Directory */}
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F172A]">
            Top Maharashtra Colleges Directory
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Browse verified Government, Autonomous, and Private institutes by city and stream.
          </p>
        </div>

        <div className="academic-card p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search college or branch..."
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            aria-label="Filter by city"
            className="px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#1D4ED8]"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Cities' : c}
              </option>
            ))}
          </select>

          <select
            value={streamFilter}
            onChange={(e) => setStreamFilter(e.target.value)}
            aria-label="Filter by stream"
            className="px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="All">All Streams</option>
            <option value="Engineering (PCM)">Engineering (PCM)</option>
            <option value="Pharmacy / Agri (PCB)">Pharmacy / Agri (PCB)</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by college type"
            className="px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="All">All Types</option>
            <option value="Government">Government</option>
            <option value="Autonomous">Autonomous</option>
            <option value="Private">Private</option>
          </select>
        </div>

        {filteredColleges.length === 0 ? (
          <div className="academic-card p-10 text-center space-y-2">
            <Building2 className="w-8 h-8 text-[#475569] mx-auto" />
            <p className="text-base font-bold text-[#0F172A]">No colleges match your filters</p>
            <p className="text-sm text-[#475569]">
              Try resetting your city, stream, or type filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredColleges.map((college) => (
              <article
                key={college.id}
                className="academic-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-[#1D4ED8]">
                      {college.college_type}
                    </span>
                    <StatusBadge
                      status={college.status === 'Published' ? 'Current' : 'Coming Soon'}
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                      {college.name}
                    </h3>
                    <p className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {college.city} &bull; {college.stream}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#475569] pt-1">
                    <p>
                      <strong className="text-[#0F172A]">Top Branches:</strong>{' '}
                      {college.top_branches || 'CSE, IT, ENTC, Mechanical'}
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Typical Cutoff:</strong>{' '}
                      {college.cutoff_range || 'Check Predictor'}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  {college.official_url && college.status === 'Published' ? (
                    <a
                      href={college.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                    >
                      Visit Official Website
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">
                      Details Coming Soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

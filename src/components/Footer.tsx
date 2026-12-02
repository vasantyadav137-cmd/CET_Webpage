import Link from 'next/link';
import { ExternalLink, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg, #0B1F3A 0%, #1E3A8A 55%, #2563EB 100%)' }}
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-[#0F172A]">MahaSci Hub</span>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Dedicated academic companion for Maharashtra 12th HSC Science Board &amp; MHT-CET
              (PCM &amp; PCB) aspirants. Access curated notes, previous year papers, CAP cutoff
              predictions, and personalized admission counseling.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3">
              Student Portals
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/hsc" className="text-[#475569] hover:text-[#1D4ED8]">
                  12th HSC Science
                </Link>
              </li>
              <li>
                <Link href="/mht-cet" className="text-[#475569] hover:text-[#1D4ED8]">
                  MHT-CET (PCM &amp; PCB)
                </Link>
              </li>
              <li>
                <Link href="/predictor" className="text-[#475569] hover:text-[#1D4ED8]">
                  CAP College Predictor
                </Link>
              </li>
              <li>
                <Link href="/counseling" className="text-[#475569] hover:text-[#1D4ED8]">
                  Top Colleges &amp; CAP Guide
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#475569] hover:text-[#1D4ED8]">
                  Mentorship &amp; Plans
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3">
              Official Authorities
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.mahahsscboard.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#1D4ED8]"
                >
                  MSBSHSE Official Portal
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://cetcell.mahacet.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#1D4ED8]"
                >
                  State CET Cell Maharashtra
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://cetcell.mahacet.org/cap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#1D4ED8]"
                >
                  CAP Admission Portal
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#475569]">
          <p>
            &copy; {new Date().getFullYear()} MahaSci Hub. Independent educational guidance portal for
            Maharashtra students.
          </p>
          <p>
            Always verify final exam schedules &amp; CAP allotment rules on official MSBSHSE / CET Cell
            websites.
          </p>
        </div>
      </div>
    </footer>
  );
}

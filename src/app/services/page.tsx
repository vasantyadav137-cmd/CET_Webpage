import ServicesClient from '@/components/ServicesClient';
import { Users } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="space-y-8 pb-12">
      <section
        className="text-white py-12 px-4 sm:px-6 lg:px-8"
        style={{
          background: 'linear-gradient(135deg, #0B1F3A 0%, #1E3A8A 55%, #2563EB 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>1-on-1 Guidance &amp; CAP Counseling</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Mentorship &amp; CAP Counseling Plans
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl">
            Get personalized 12th HSC + MHT-CET study mentorship and expert CAP Round choice-filling
            guidance tailored to your percentile and category.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServicesClient />
      </div>
    </div>
  );
}

import CollegePredictorClient from '@/components/CollegePredictorClient';
import { Calculator } from 'lucide-react';

export default function PredictorPage() {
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
            <Calculator className="w-3.5 h-3.5" />
            <span>MHT-CET CAP Cutoff Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            CAP College Predictor
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl">
            Estimate your eligible Maharashtra engineering and pharmacy colleges based on your
            MHT-CET percentile, reservation category, preferred city, and branch.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CollegePredictorClient />
      </div>
    </div>
  );
}

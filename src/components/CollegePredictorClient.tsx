'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calculator,
  CheckCircle2,
  MapPin,
  Search,
  Target,
} from 'lucide-react';
import { CollegeCutoffItem } from '@/types/database';

interface PredictedMatch extends CollegeCutoffItem {
  chance: 'Safe' | 'Target';
  margin: number;
}

const CATEGORIES = [
  'OPEN',
  'OBC',
  'SC',
  'ST',
  'EWS',
  'NT1',
  'NT2',
  'NT3',
  'VJ',
  'SBC',
  'TFWS',
  'ALL',
];

export default function CollegePredictorClient() {
  const [percentile, setPercentile] = useState('');
  const [category, setCategory] = useState('OPEN');
  const [rank, setRank] = useState('');
  const [city, setCity] = useState('');
  const [branch, setBranch] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<PredictedMatch[] | null>(null);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const numPercentile = Number(percentile);
    if (!percentile || Number.isNaN(numPercentile) || numPercentile < 0 || numPercentile > 100) {
      setError('Please enter a valid MHT-CET percentile between 0 and 100.');
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        percentile: String(numPercentile),
        category,
      });
      if (rank.trim()) params.set('rank', rank.trim());
      if (city.trim()) params.set('city', city.trim());
      if (branch.trim()) params.set('branch', branch.trim());

      const res = await fetch(`/api/predict?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to fetch predictions.');
        setResults(null);
      } else {
        setResults(data.results ?? []);
      }
    } catch {
      setError('Network error while querying predictions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* CAP Disclaimer Banner */}
      <div
        className="rounded-2xl border border-blue-200 p-5 flex items-start gap-3.5"
        style={{
          background: 'linear-gradient(135deg, #EFF6FF 0%, #E0F2FE 100%)',
        }}
      >
        <AlertTriangle className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
        <div className="text-sm text-[#0F172A] space-y-1">
          <p className="font-bold">Important CAP Cutoff Disclaimer</p>
          <p className="text-[#475569] leading-relaxed">
            Predictions are strictly based on previous year CAP Round closing percentile data stored
            in our database. Actual cutoffs vary each year based on seat matrix, difficulty level,
            and applicant pool. Always verify official allotment rules on{' '}
            <a
              href="https://cetcell.mahacet.org/cap/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1D4ED8] font-semibold underline"
            >
              cetcell.mahacet.org/cap
            </a>
            .
          </p>
        </div>
      </div>

      {/* Predictor Form */}
      <form onSubmit={handlePredict} className="academic-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">Enter Your MHT-CET Details</h2>
            <p className="text-xs text-[#475569]">
              Matches colleges where closing percentile is at or below your score.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              MHT-CET Percentile <span className="text-red-600">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="100"
              required
              value={percentile}
              onChange={(e) => setPercentile(e.target.value)}
              placeholder="e.g. 96.45"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'ALL' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              State Merit Rank (Optional)
            </label>
            <input
              type="number"
              min="1"
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              placeholder="e.g. 8500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Preferred City (Optional)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Pune, Mumbai, Nagpur"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Preferred Branch (Optional)
            </label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="e.g. Computer, IT, ENTC, Mechanical, Pharmacy"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-4 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#166534]" />
              <strong>Safe:</strong> &ge; 2.0 percentile above cutoff
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" />
              <strong>Target:</strong> Within 0&ndash;2.0 percentile
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary-gradient px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            {loading ? 'Predicting Colleges...' : 'Predict Eligible Colleges'}
          </button>
        </div>
      </form>

      {/* Results Section */}
      {results !== null && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0F172A]">
              Eligible Matches ({results.length})
            </h3>
            <span className="text-xs font-medium text-[#475569]">
              Sorted by highest closing percentile
            </span>
          </div>

          {results.length === 0 ? (
            <div className="academic-card p-8 text-center space-y-2">
              <Building2 className="w-8 h-8 text-[#475569] mx-auto" />
              <p className="text-base font-bold text-[#0F172A]">
                No matching cutoffs found
              </p>
              <p className="text-sm text-[#475569]">
                Try removing city/branch filters, selecting &ldquo;All Categories&rdquo;, or
                verify that cutoff data has been imported in the Admin panel.
              </p>
            </div>
          ) : (
            <div className="academic-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-[#E2E8F0] text-xs font-bold uppercase tracking-wider text-[#475569]">
                      <th className="py-3.5 px-4">Chance</th>
                      <th className="py-3.5 px-4">College Name</th>
                      <th className="py-3.5 px-4">Branch</th>
                      <th className="py-3.5 px-4">City</th>
                      <th className="py-3.5 px-4">Category / Seat</th>
                      <th className="py-3.5 px-4 text-right">Closing %ile</th>
                      <th className="py-3.5 px-4 text-right">Closing Rank</th>
                      <th className="py-3.5 px-4">Year</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-sm">
                    {results.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {row.chance === 'Safe' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#166534]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Safe
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#FEF3C7] text-[#92400E]">
                              <Target className="w-3.5 h-3.5" />
                              Target
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#0F172A]">
                          {row.college_name}
                        </td>
                        <td className="py-3.5 px-4 text-[#475569]">{row.branch}</td>
                        <td className="py-3.5 px-4 text-[#475569] whitespace-nowrap">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {row.city}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-xs font-semibold text-[#0F172A]">
                            {row.category}
                          </span>{' '}
                          <span className="text-xs text-[#475569]">{row.seat_type}</span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-[#1D4ED8] whitespace-nowrap">
                          {Number(row.closing_percentile).toFixed(2)}%
                        </td>
                        <td className="py-3.5 px-4 text-right text-[#475569] whitespace-nowrap">
                          {row.closing_rank ?? '—'}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap">
                          {row.year_label}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

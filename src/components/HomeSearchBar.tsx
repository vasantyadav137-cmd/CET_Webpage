'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';

export default function HomeSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<'hsc' | 'mht-cet' | 'counseling'>('mht-cet');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    const base = `/${target}`;
    router.push(q ? `${base}?q=${encodeURIComponent(q)}` : base);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-2 shadow-xl border border-white/20 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-2 flex-1 px-3">
        <Search className="w-5 h-5 text-[#475569] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes, PYQs, syllabus, or colleges..."
          className="w-full py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none bg-transparent"
        />
      </div>

      <div className="flex items-center gap-2">
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value as 'hsc' | 'mht-cet' | 'counseling')}
          aria-label="Search category"
          className="px-3 py-2.5 rounded-xl bg-slate-100 text-xs sm:text-sm font-semibold text-[#0F172A] border border-[#E2E8F0] focus:outline-none"
        >
          <option value="mht-cet">MHT-CET</option>
          <option value="hsc">12th HSC</option>
          <option value="counseling">Colleges</option>
        </select>

        <button
          type="submit"
          className="btn-primary-gradient px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
        >
          Search
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

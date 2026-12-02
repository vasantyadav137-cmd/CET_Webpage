import { getSupabasePublicServerClient } from '@/lib/supabase/server';
import { ResourceItem } from '@/types/database';
import ResourceLibrary from '@/components/ResourceLibrary';
import { Sparkles } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getCetResources(): Promise<ResourceItem[]> {
  const supabase = getSupabasePublicServerClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from('resources')
    .select('*')
    .eq('exam_category', 'mht_cet')
    .order('created_at', { ascending: false });

  return (data as ResourceItem[]) ?? [];
}

export default async function MhtCetPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const resources = await getCetResources();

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
            <Sparkles className="w-3.5 h-3.5" />
            <span>State CET Cell Maharashtra</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            MHT-CET Preparation Portal (PCM &amp; PCB)
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl">
            Toggle between PCM (Engineering) and PCB (Pharmacy / Agriculture) to access formula
            sheets, chapter-wise notes, shift-wise PYQs, important topics, syllabus, and schedules.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ResourceLibrary
          examCategory="mht_cet"
          initialResources={resources}
          initialSearch={searchParams.q ?? ''}
        />
      </div>
    </div>
  );
}

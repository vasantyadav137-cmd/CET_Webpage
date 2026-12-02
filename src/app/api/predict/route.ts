import { NextRequest, NextResponse } from 'next/server';
import { getSupabasePublicServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const percentileRaw = searchParams.get('percentile');
    const category = searchParams.get('category')?.trim();
    const city = searchParams.get('city')?.trim();
    const branch = searchParams.get('branch')?.trim();
    const rankRaw = searchParams.get('rank')?.trim();

    if (!percentileRaw) {
      return NextResponse.json(
        { error: 'Percentile is required.' },
        { status: 400 }
      );
    }

    const studentPercentile = Number(percentileRaw);
    if (Number.isNaN(studentPercentile) || studentPercentile < 0 || studentPercentile > 100) {
      return NextResponse.json(
        { error: 'Percentile must be a number between 0 and 100.' },
        { status: 400 }
      );
    }

    const supabase = getSupabasePublicServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: 'Supabase is not configured on the server.' },
        { status: 500 }
      );
    }

    let query = supabase
      .from('college_cutoffs')
      .select('*')
      .lte('closing_percentile', studentPercentile)
      .order('closing_percentile', { ascending: false })
      .limit(150);

    if (category && category !== 'ALL') {
      query = query.ilike('category', `%${category}%`);
    }

    if (city) {
      query = query.ilike('city', `%${city}%`);
    }

    if (branch) {
      query = query.ilike('branch', `%${branch}%`);
    }

    if (rankRaw) {
      const studentRank = Number(rankRaw);
      if (!Number.isNaN(studentRank) && studentRank > 0) {
        query = query.or(`closing_rank.is.null,closing_rank.gte.${studentRank}`);
      }
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const results = (data ?? []).map((row) => {
      const margin = studentPercentile - Number(row.closing_percentile);
      const chance = margin >= 2 ? 'Safe' : 'Target';
      return {
        ...row,
        chance,
        margin: Number(margin.toFixed(2)),
      };
    });

    return NextResponse.json({ results });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

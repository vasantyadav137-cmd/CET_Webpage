import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getSupabaseAdminClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, count, error } = await supabase
      .from('college_cutoffs')
      .select('*', { count: 'exact' })
      .order('closing_percentile', { ascending: false })
      .limit(100);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ cutoffs: data ?? [], totalCount: count ?? 0 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch cutoffs';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const rows = Array.isArray(body.rows) ? body.rows : [];

    if (rows.length === 0) {
      return NextResponse.json({ error: 'No cutoff rows provided.' }, { status: 400 });
    }

    const sanitized = rows
      .map((r: Record<string, unknown>) => ({
        college_name: String(r.college_name ?? '').trim(),
        city: String(r.city ?? '').trim(),
        branch: String(r.branch ?? '').trim(),
        category: String(r.category ?? '').trim().toUpperCase(),
        seat_type: String(r.seat_type ?? '').trim().toUpperCase(),
        closing_percentile: Number(r.closing_percentile),
        closing_rank:
          r.closing_rank !== null && r.closing_rank !== undefined && r.closing_rank !== ''
            ? Number(r.closing_rank)
            : null,
        year_label: String(r.year_label ?? '2024-25').trim(),
      }))
      .filter(
        (r: {
          college_name: string;
          branch: string;
          category: string;
          closing_percentile: number;
        }) =>
          r.college_name &&
          r.branch &&
          r.category &&
          !Number.isNaN(r.closing_percentile)
      );

    if (sanitized.length === 0) {
      return NextResponse.json(
        { error: 'No valid cutoff rows found after validation.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from('college_cutoffs')
      .insert(sanitized)
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ inserted: data?.length ?? sanitized.length }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to import cutoffs';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Cutoff id is required.' }, { status: 400 });
    }

    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.from('college_cutoffs').delete().eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete cutoff';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

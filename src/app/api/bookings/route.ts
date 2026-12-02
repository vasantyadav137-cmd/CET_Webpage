import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdminClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const student_name = String(body.student_name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const email = String(body.email ?? '').trim();
    const exam_target = String(body.exam_target ?? '').trim();
    const percentile_or_score = body.percentile_or_score
      ? String(body.percentile_or_score).trim()
      : null;
    const selected_plan = String(body.selected_plan ?? '').trim();
    const message = body.message ? String(body.message).trim() : null;

    if (!student_name || !phone || !email || !exam_target || !selected_plan) {
      return NextResponse.json(
        { error: 'Please fill in all required fields (name, phone, email, exam target, plan).' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from('bookings')
      .insert([
        {
          student_name,
          phone,
          email,
          exam_target,
          percentile_or_score,
          selected_plan,
          message,
          status: 'Pending',
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ booking: data }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to submit booking';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

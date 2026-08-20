import { NextResponse } from 'next/server';
import { MOCK_DOCTOR_PROFILES } from '@/lib/store';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const doctor = MOCK_DOCTOR_PROFILES.find((d) => d.id === id || d.userId === id);

  if (!doctor) {
    return NextResponse.json({ success: false, error: 'Doctor not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, doctor });
}

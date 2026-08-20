import { NextResponse } from 'next/server';
import { MOCK_RECORDS, MOCK_CONSULTATIONS } from '@/lib/store';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const record = MOCK_RECORDS.find((r) => r.id === id || r.consultationId === id);

  if (!record) {
    return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
  }

  const consultation = MOCK_CONSULTATIONS.find((c) => c.id === record.consultationId);

  return NextResponse.json({
    success: true,
    record,
    consultation,
  });
}

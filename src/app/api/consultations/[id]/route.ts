import { NextResponse } from 'next/server';
import { MOCK_CONSULTATIONS, MOCK_MESSAGES, MOCK_MEDICAL_IMAGES, MOCK_RECORDS } from '@/lib/store';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const consultation = MOCK_CONSULTATIONS.find((c) => c.id === id);

  if (!consultation) {
    return NextResponse.json({ success: false, error: 'Consultation not found' }, { status: 404 });
  }

  const messages = MOCK_MESSAGES.filter((m) => m.consultationId === id);
  const images = MOCK_MEDICAL_IMAGES.filter((img) => img.consultationId === id);
  const records = MOCK_RECORDS.filter((r) => r.consultationId === id);

  return NextResponse.json({
    success: true,
    consultation,
    messages,
    images,
    records,
  });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { status } = await req.json();

  const consultation = MOCK_CONSULTATIONS.find((c) => c.id === id);
  if (!consultation) {
    return NextResponse.json({ success: false, error: 'Consultation not found' }, { status: 404 });
  }

  if (status) {
    consultation.status = status;
    if (status === 'COMPLETED') consultation.endedAt = new Date().toISOString();
  }

  return NextResponse.json({ success: true, consultation });
}

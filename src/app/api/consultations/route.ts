import { NextResponse } from 'next/server';
import { MOCK_CONSULTATIONS, MOCK_DOCTOR_PROFILES, MOCK_PATIENT_PROFILES } from '@/lib/store';
import { Consultation } from '@/lib/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const patientId = searchParams.get('patientId');
  const doctorId = searchParams.get('doctorId');

  let list = [...MOCK_CONSULTATIONS];
  if (patientId) list = list.filter((c) => c.patientId === patientId);
  if (doctorId) list = list.filter((c) => c.doctorId === doctorId);

  return NextResponse.json({ success: true, consultations: list });
}

export async function POST(req: Request) {
  try {
    const { patientId, doctorId, specialization, communicationMode } = await req.json();

    const doctor = MOCK_DOCTOR_PROFILES.find((d) => d.id === doctorId);
    const patient = MOCK_PATIENT_PROFILES.find((p) => p.id === patientId) || MOCK_PATIENT_PROFILES[0];

    const newConsultation: Consultation = {
      id: `consult-${Date.now()}`,
      patientId: patient.id,
      patient,
      doctorId: doctorId || 'doc-1',
      doctor: doctor || MOCK_DOCTOR_PROFILES[0],
      specialization: specialization || 'Dermatologist',
      status: 'IN_PROGRESS',
      communicationMode: communicationMode || 'VIDEO',
      scheduledAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    MOCK_CONSULTATIONS.unshift(newConsultation);

    return NextResponse.json({ success: true, consultation: newConsultation });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create consultation' }, { status: 500 });
  }
}

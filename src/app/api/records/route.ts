import { NextResponse } from 'next/server';
import { MOCK_RECORDS, MOCK_CONSULTATIONS, MOCK_PATIENT_PROFILES } from '@/lib/store';
import { SummaryAgent } from '@/lib/agents/summaryAgent';
import { ConsultationRecord } from '@/lib/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const consultationId = searchParams.get('consultationId');
  const patientId = searchParams.get('patientId');

  let list = [...MOCK_RECORDS];
  if (consultationId) list = list.filter((r) => r.consultationId === consultationId);

  return NextResponse.json({ success: true, records: list });
}

export async function POST(req: Request) {
  try {
    const {
      consultationId = 'consult-demo-1',
      patientComplaint,
      doctorAssessment,
      treatment,
      medicines = [],
      instructions,
      followUpDate,
      patientLanguage = 'hi',
    } = await req.json();

    const summary = await SummaryAgent.generatePatientSummary(
      {
        patientComplaint,
        doctorAssessment,
        treatment,
        medicines,
        instructions,
        followUpDate,
      },
      patientLanguage
    );

    const newRecord: ConsultationRecord = {
      id: `rec-${Date.now()}`,
      consultationId,
      patientComplaint,
      doctorAssessment,
      treatment,
      medicines,
      instructions,
      followUpDate,
      doctorApproved: true,
      translatedRecords: {
        [patientLanguage]: {
          patientComplaint,
          doctorAssessment: summary.doctorAssessment,
          treatment: summary.treatment,
          medicines: summary.medicines,
          instructions: summary.instructions,
          followUpDate,
        },
      },
      createdAt: new Date().toISOString(),
    };

    MOCK_RECORDS.unshift(newRecord);

    // Update consultation status to completed
    const consult = MOCK_CONSULTATIONS.find((c) => c.id === consultationId);
    if (consult) consult.status = 'COMPLETED';

    return NextResponse.json({
      success: true,
      record: newRecord,
      patientSummary: summary,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create record' }, { status: 500 });
  }
}

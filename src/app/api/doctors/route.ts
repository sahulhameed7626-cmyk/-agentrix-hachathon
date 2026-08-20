import { NextResponse } from 'next/server';
import { MOCK_DOCTOR_PROFILES } from '@/lib/store';
import { MatchingAgent } from '@/lib/agents/matchingAgent';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const specialization = searchParams.get('specialization') || undefined;
  const language = searchParams.get('language') || undefined;
  const location = searchParams.get('location') || undefined;

  let doctors = [...MOCK_DOCTOR_PROFILES];

  if (specialization) {
    doctors = doctors.filter(
      (d) => d.specialization.toLowerCase().includes(specialization.toLowerCase())
    );
  }

  if (language) {
    doctors = doctors.filter((d) => d.languages.includes(language));
  }

  if (location) {
    doctors = doctors.filter((d) =>
      d.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  const ranked = MatchingAgent.rankDoctors(doctors, {
    specialization,
    patientLanguage: language,
    location,
  });

  return NextResponse.json({ success: true, doctors: ranked });
}

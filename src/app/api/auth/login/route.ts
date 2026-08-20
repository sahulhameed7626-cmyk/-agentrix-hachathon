import { NextResponse } from 'next/server';
import { MOCK_USERS, MOCK_PATIENT_PROFILES, MOCK_DOCTOR_PROFILES } from '@/lib/store';

export async function POST(req: Request) {
  try {
    const { email, role } = await req.json();

    const user = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email?.toLowerCase() || (role && u.role === role)
    ) || MOCK_USERS[0];

    const patientProfile = MOCK_PATIENT_PROFILES.find((p) => p.userId === user.id);
    const doctorProfile = MOCK_DOCTOR_PROFILES.find((d) => d.userId === user.id);

    return NextResponse.json({
      success: true,
      user,
      patientProfile,
      doctorProfile,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Login failed' }, { status: 500 });
  }
}

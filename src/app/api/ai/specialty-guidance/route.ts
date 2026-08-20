import { NextResponse } from 'next/server';
import { AIOrchestrator } from '@/lib/agents';

export async function POST(req: Request) {
  try {
    const { concern, language = 'hi' } = await req.json();

    if (!concern) {
      return NextResponse.json({ success: false, error: 'Concern text required' }, { status: 400 });
    }

    const result = await AIOrchestrator.handlePatientSymptomInput(concern, language);

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Specialty guidance failed' }, { status: 500 });
  }
}

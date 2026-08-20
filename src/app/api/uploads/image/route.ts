import { NextResponse } from 'next/server';
import { MOCK_MEDICAL_IMAGES } from '@/lib/store';
import { MedicalImage } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const { patientId = 'patient-1', consultationId = 'consult-demo-1', fileUrl, caption } = await req.json();

    const sampleImages = [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
    ];

    const finalUrl = fileUrl || sampleImages[0];

    const newImage: MedicalImage = {
      id: `img-${Date.now()}`,
      patientId,
      consultationId,
      fileUrl: finalUrl,
      caption: caption || 'Patient uploaded symptom photo (skin rash / itching area)',
      aiNotes: 'Visual Assistance: Erythematous rash with localized swelling. Doctor clinical assessment required.',
      uploadedAt: new Date().toISOString(),
    };

    MOCK_MEDICAL_IMAGES.push(newImage);

    return NextResponse.json({ success: true, image: newImage });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to upload image' }, { status: 500 });
  }
}

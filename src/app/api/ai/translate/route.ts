import { NextResponse } from 'next/server';
import { LanguageAgent } from '@/lib/agents/languageAgent';

export async function POST(req: Request) {
  try {
    const { text, sourceLang, targetLang } = await req.json();

    if (!text) {
      return NextResponse.json({ success: false, error: 'Text required' }, { status: 400 });
    }

    const result = await LanguageAgent.translate(text, sourceLang || 'hi', targetLang || 'en');

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Translation failed' }, { status: 500 });
  }
}

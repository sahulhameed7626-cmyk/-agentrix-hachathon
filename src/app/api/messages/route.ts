import { NextResponse } from 'next/server';
import { MOCK_MESSAGES, MOCK_USERS } from '@/lib/store';
import { CommunicationAgent } from '@/lib/agents/communicationAgent';
import { Message } from '@/lib/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const consultationId = searchParams.get('consultationId');

  let msgs = [...MOCK_MESSAGES];
  if (consultationId) msgs = msgs.filter((m) => m.consultationId === consultationId);

  return NextResponse.json({ success: true, messages: msgs });
}

export async function POST(req: Request) {
  try {
    const {
      consultationId,
      senderId,
      content,
      senderLanguage = 'hi',
      receiverLanguage = 'en',
      messageType = 'TEXT',
      mediaUrl,
    } = await req.json();

    if (!content && !mediaUrl) {
      return NextResponse.json({ success: false, error: 'Content or media URL required' }, { status: 400 });
    }

    const processed = await CommunicationAgent.processMessage(
      content || '',
      senderLanguage,
      receiverLanguage,
      messageType
    );

    const sender = MOCK_USERS.find((u) => u.id === senderId) || MOCK_USERS[0];

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      consultationId: consultationId || 'consult-demo-1',
      senderId: sender.id,
      sender,
      originalContent: processed.originalContent,
      originalLanguage: processed.originalLanguage,
      translatedContent: processed.translatedContent,
      translatedLanguage: processed.translatedLanguage,
      messageType: processed.messageType,
      mediaUrl,
      timestamp: new Date().toISOString(),
    };

    MOCK_MESSAGES.push(newMessage);

    return NextResponse.json({ success: true, message: newMessage });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to send message' }, { status: 500 });
  }
}

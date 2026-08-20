import { LanguageAgent } from './languageAgent';

export interface ProcessedMessagePayload {
  originalContent: string;
  originalLanguage: string;
  translatedContent: string;
  translatedLanguage: string;
  messageType: 'TEXT' | 'VOICE' | 'IMAGE' | 'SYSTEM';
  audioPromptUrl?: string;
}

export class CommunicationAgent {
  /**
   * Translates incoming message between Patient and Doctor
   */
  static async processMessage(
    content: string,
    senderLanguage: string,
    receiverLanguage: string,
    messageType: 'TEXT' | 'VOICE' | 'IMAGE' | 'SYSTEM' = 'TEXT'
  ): Promise<ProcessedMessagePayload> {
    const { translatedText } = await LanguageAgent.translate(content, senderLanguage, receiverLanguage);

    return {
      originalContent: content,
      originalLanguage: senderLanguage,
      translatedContent: translatedText,
      translatedLanguage: receiverLanguage,
      messageType,
    };
  }
}

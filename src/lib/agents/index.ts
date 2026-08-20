import { LanguageAgent } from './languageAgent';
import { SpecialtyAgent } from './specialtyAgent';
import { MatchingAgent } from './matchingAgent';
import { CommunicationAgent } from './communicationAgent';
import { SummaryAgent } from './summaryAgent';

export {
  LanguageAgent,
  SpecialtyAgent,
  MatchingAgent,
  CommunicationAgent,
  SummaryAgent,
};

export class AIOrchestrator {
  static async handlePatientSymptomInput(symptomText: string, patientLanguage: string) {
    // 1. Detect / Translate symptom text if needed
    const { translatedText: englishSymptom } = await LanguageAgent.translate(
      symptomText,
      patientLanguage,
      'en'
    );

    // 2. Determine suggested specialty
    const specialtySuggestion = SpecialtyAgent.analyzeConcern(englishSymptom);

    return {
      originalSymptom: symptomText,
      englishSymptom,
      suggestion: specialtySuggestion,
    };
  }
}

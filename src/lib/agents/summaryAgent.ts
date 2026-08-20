import { Medicine } from '../types';
import { LanguageAgent } from './languageAgent';
import { getLanguage } from '../languages';

export interface DoctorInputNotes {
  patientComplaint: string;
  doctorAssessment: string;
  treatment: string;
  medicines: Medicine[];
  instructions: string;
  followUpDate?: string;
}

export interface PatientFriendlySummary {
  patientComplaint: string;
  doctorAssessment: string;
  treatment: string;
  medicines: Medicine[];
  instructions: string;
  followUpDate?: string;
  languageCode: string;
  simplifiedNote: string;
  audioPromptText: string;
}

export class SummaryAgent {
  /**
   * Reads doctor-approved notes, simplifies medical terminology, and translates into patient's native language
   */
  static async generatePatientSummary(
    doctorNotes: DoctorInputNotes,
    patientLanguage: string
  ): Promise<PatientFriendlySummary> {
    const langObj = getLanguage(patientLanguage);

    // Translate Assessment
    const assessmentTrans = await LanguageAgent.translate(
      doctorNotes.doctorAssessment,
      'en',
      patientLanguage
    );

    // Translate Treatment
    const treatmentTrans = await LanguageAgent.translate(
      doctorNotes.treatment,
      'en',
      patientLanguage
    );

    // Translate Instructions
    const instructionsTrans = await LanguageAgent.translate(
      doctorNotes.instructions,
      'en',
      patientLanguage
    );

    // Translate Medicines dosage/instructions
    const translatedMedicines = await Promise.all(
      doctorNotes.medicines.map(async (m) => {
        const dosageTrans = await LanguageAgent.translate(m.dosage, 'en', patientLanguage);
        const freqTrans = await LanguageAgent.translate(m.frequency, 'en', patientLanguage);
        const instrTrans = m.instructions
          ? await LanguageAgent.translate(m.instructions, 'en', patientLanguage)
          : undefined;

        return {
          name: m.name,
          dosage: dosageTrans.translatedText,
          frequency: freqTrans.translatedText,
          duration: m.duration,
          instructions: instrTrans?.translatedText,
        };
      })
    );

    const simplifiedNote = `${langObj.nativeName}: ${assessmentTrans.translatedText}. ${treatmentTrans.translatedText}.`;
    const audioPromptText = `${langObj.nativeName}: ${assessmentTrans.translatedText}. ${instructionsTrans.translatedText}.`;

    return {
      patientComplaint: doctorNotes.patientComplaint,
      doctorAssessment: assessmentTrans.translatedText,
      treatment: treatmentTrans.translatedText,
      medicines: translatedMedicines,
      instructions: instructionsTrans.translatedText,
      followUpDate: doctorNotes.followUpDate,
      languageCode: patientLanguage,
      simplifiedNote,
      audioPromptText,
    };
  }
}

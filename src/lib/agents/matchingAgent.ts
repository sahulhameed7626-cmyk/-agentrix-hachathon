import { DoctorProfile } from '../types';

export interface DoctorMatchCriteria {
  specialization?: string;
  patientLanguage?: string;
  location?: string;
  minExperience?: number;
}

export class MatchingAgent {
  /**
   * Ranks doctors based on specialization match, language overlap, and experience
   */
  static rankDoctors(doctors: DoctorProfile[], criteria: DoctorMatchCriteria): DoctorProfile[] {
    return [...doctors].sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;

      // Specialization match (+50 pts)
      if (criteria.specialization) {
        if (a.specialization.toLowerCase() === criteria.specialization.toLowerCase()) scoreA += 50;
        if (b.specialization.toLowerCase() === criteria.specialization.toLowerCase()) scoreB += 50;
      }

      // Language overlap (+30 pts for preferred, +20 for spoken)
      if (criteria.patientLanguage) {
        if (a.languages.includes(criteria.patientLanguage)) scoreA += 30;
        if (b.languages.includes(criteria.patientLanguage)) scoreB += 30;
        if (a.preferredLanguage === criteria.patientLanguage) scoreA += 10;
        if (b.preferredLanguage === criteria.patientLanguage) scoreB += 10;
      }

      // Rating (+10 pts per star)
      scoreA += (a.rating || 4.5) * 10;
      scoreB += (b.rating || 4.5) * 10;

      // Experience (+2 pts per year)
      scoreA += a.experienceYears * 2;
      scoreB += b.experienceYears * 2;

      return scoreB - scoreA;
    });
  }
}

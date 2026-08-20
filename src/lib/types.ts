export type Role = 'PATIENT' | 'DOCTOR' | 'ADMIN';

export type ConsultationStatus = 'REQUESTED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export type MessageType = 'TEXT' | 'VOICE' | 'IMAGE' | 'SYSTEM';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  preferredLanguage: string;
}

export interface PatientProfile {
  id: string;
  userId: string;
  age?: number;
  gender?: string;
  location?: string;
  communicationPreference: 'VOICE' | 'TEXT' | 'BOTH';
  emergencyContact?: string;
  user?: User;
}

export interface DoctorProfile {
  id: string;
  userId: string;
  specialization: String;
  subSpecialization?: string;
  experienceYears: number;
  location: string;
  hospitalName?: string;
  languages: string[]; // e.g. ["en", "hi", "ta"]
  preferredLanguage: string;
  bio?: string;
  licenseNumber: string;
  consultationModes: string[]; // ["VIDEO", "AUDIO", "CHAT"]
  availabilityStatus: boolean;
  rating: number;
  photoUrl?: string;
  user?: User;
}

export interface Consultation {
  id: string;
  patientId: string;
  patient?: PatientProfile;
  doctorId: string;
  doctor?: DoctorProfile;
  specialization: string;
  status: ConsultationStatus;
  communicationMode: string;
  scheduledAt: string;
  startedAt?: string;
  endedAt?: string;
  createdAt: string;
  messages?: Message[];
  medicalImages?: MedicalImage[];
  records?: ConsultationRecord[];
}

export interface Message {
  id: string;
  consultationId: string;
  senderId: string;
  originalContent: string;
  originalLanguage: string;
  translatedContent?: string;
  translatedLanguage?: string;
  messageType: MessageType;
  mediaUrl?: string;
  timestamp: string;
  sender?: User;
}

export interface MedicalImage {
  id: string;
  patientId: string;
  consultationId?: string;
  fileUrl: string;
  caption?: string;
  aiNotes?: string;
  uploadedAt: string;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface ConsultationRecord {
  id: string;
  consultationId: string;
  patientComplaint: string;
  doctorAssessment: string;
  treatment: string;
  medicines: Medicine[];
  instructions: string;
  followUpDate?: string;
  doctorApproved: boolean;
  translatedRecords?: Record<string, {
    patientComplaint: string;
    doctorAssessment: string;
    treatment: string;
    medicines: Medicine[];
    instructions: string;
    followUpDate?: string;
  }>;
  createdAt: string;
}

export interface SpecialtySuggestion {
  suggestedSpecialist: string;
  confidence: number;
  reasoning: string;
  disclaimer: string;
  keySymptoms: string[];
}

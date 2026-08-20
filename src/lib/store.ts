import { User, PatientProfile, DoctorProfile, Consultation, Message, MedicalImage, ConsultationRecord } from './types';

// In-Memory Seed Data for Hackathon Demo & Offline Resilience
export const MOCK_USERS: User[] = [
  {
    id: 'user-ravi',
    name: 'Ravi Kumar',
    email: 'ravi.kumar@example.com',
    phone: '+91 98765 43210',
    role: 'PATIENT',
    preferredLanguage: 'hi',
  },
  {
    id: 'user-priya',
    name: 'Dr. Priya Sharma',
    email: 'dr.priya@medimentor.org',
    phone: '+91 98765 88888',
    role: 'DOCTOR',
    preferredLanguage: 'en',
  },
  {
    id: 'user-arun',
    name: 'Dr. Arun Patel',
    email: 'dr.arun@medimentor.org',
    phone: '+91 98765 77777',
    role: 'DOCTOR',
    preferredLanguage: 'en',
  },
  {
    id: 'user-meena',
    name: 'Dr. Meena Iyer',
    email: 'dr.meena@medimentor.org',
    phone: '+91 98765 66666',
    role: 'DOCTOR',
    preferredLanguage: 'ta',
  },
  {
    id: 'user-suresh',
    name: 'Dr. Suresh Reddy',
    email: 'dr.suresh@medimentor.org',
    phone: '+91 98765 55555',
    role: 'DOCTOR',
    preferredLanguage: 'te',
  }
];

export const MOCK_PATIENT_PROFILES: PatientProfile[] = [
  {
    id: 'patient-1',
    userId: 'user-ravi',
    age: 38,
    gender: 'Male',
    location: 'Sitapur, Uttar Pradesh',
    communicationPreference: 'VOICE',
    emergencyContact: '+91 98765 00000',
    user: MOCK_USERS[0],
  }
];

export const MOCK_DOCTOR_PROFILES: DoctorProfile[] = [
  {
    id: 'doc-1',
    userId: 'user-priya',
    specialization: 'Dermatologist',
    subSpecialization: 'Pediatric Dermatology & Skin Infections',
    experienceYears: 10,
    location: 'Chennai, Tamil Nadu',
    hospitalName: 'Apollo Speciality Hospital',
    languages: ['en', 'hi', 'ta'],
    preferredLanguage: 'en',
    bio: 'Senior Dermatologist with 10 years experience in diagnosing rural skin conditions, eczema, contact dermatitis, and allergic reactions.',
    licenseNumber: 'TN-MC-84920',
    consultationModes: ['VIDEO', 'AUDIO', 'CHAT'],
    availabilityStatus: true,
    rating: 4.9,
    photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    user: MOCK_USERS[1],
  },
  {
    id: 'doc-2',
    userId: 'user-arun',
    specialization: 'Cardiologist',
    subSpecialization: 'Preventive Cardiology & Hypertension',
    experienceYears: 14,
    location: 'Mumbai, Maharashtra',
    hospitalName: 'Fortis Healthcare',
    languages: ['en', 'hi', 'mr', 'gu'],
    preferredLanguage: 'en',
    bio: 'Interventional and preventive cardiologist specializing in chest pain triage and hypertension management.',
    licenseNumber: 'MH-MC-59201',
    consultationModes: ['VIDEO', 'AUDIO', 'CHAT'],
    availabilityStatus: true,
    rating: 4.8,
    photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    user: MOCK_USERS[2],
  },
  {
    id: 'doc-3',
    userId: 'user-meena',
    specialization: 'Pediatrician',
    subSpecialization: 'Child Nutrition & Infections',
    experienceYears: 12,
    location: 'Bengaluru, Karnataka',
    hospitalName: 'Rainbow Children Hospital',
    languages: ['en', 'ta', 'kn', 'ml'],
    preferredLanguage: 'ta',
    bio: 'Dedicated pediatrician helping rural families with child fever, immunity, and developmental guidance.',
    licenseNumber: 'KA-MC-93021',
    consultationModes: ['VIDEO', 'AUDIO', 'CHAT'],
    availabilityStatus: true,
    rating: 4.95,
    photoUrl: 'https://images.unsplash.com/photo-1594824813566-8185b98f2604?auto=format&fit=crop&q=80&w=400',
    user: MOCK_USERS[3],
  },
  {
    id: 'doc-4',
    userId: 'user-suresh',
    specialization: 'General Physician',
    subSpecialization: 'Internal Medicine & Primary Care',
    experienceYears: 16,
    location: 'Hyderabad, Telangana',
    hospitalName: 'Yashoda Hospital',
    languages: ['en', 'hi', 'te'],
    preferredLanguage: 'te',
    bio: 'Expert general physician focused on accessible tele-health consultations for rural fever, respiratory, and gastric symptoms.',
    licenseNumber: 'TS-MC-30491',
    consultationModes: ['VIDEO', 'AUDIO', 'CHAT'],
    availabilityStatus: true,
    rating: 4.7,
    photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    user: MOCK_USERS[4],
  }
];

export const MOCK_CONSULTATIONS: Consultation[] = [
  {
    id: 'consult-demo-1',
    patientId: 'patient-1',
    patient: MOCK_PATIENT_PROFILES[0],
    doctorId: 'doc-1',
    doctor: MOCK_DOCTOR_PROFILES[0],
    specialization: 'Dermatologist',
    status: 'IN_PROGRESS',
    communicationMode: 'VIDEO',
    scheduledAt: new Date().toISOString(),
    startedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    consultationId: 'consult-demo-1',
    senderId: 'user-ravi',
    originalContent: 'Mujhe teen din se skin par itching aur redness hai.',
    originalLanguage: 'hi',
    translatedContent: 'I have had itching and redness on my skin for three days.',
    translatedLanguage: 'en',
    messageType: 'VOICE',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    sender: MOCK_USERS[0],
  },
  {
    id: 'msg-2',
    consultationId: 'consult-demo-1',
    senderId: 'user-priya',
    originalContent: 'Please show me the affected area and tell me if you have a fever.',
    originalLanguage: 'en',
    translatedContent: 'कृपया मुझे प्रभावित क्षेत्र दिखाएं और बताएं कि क्या आपको बुखार है।',
    translatedLanguage: 'hi',
    messageType: 'TEXT',
    timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    sender: MOCK_USERS[1],
  }
];

export const MOCK_MEDICAL_IMAGES: MedicalImage[] = [
  {
    id: 'img-1',
    patientId: 'patient-1',
    consultationId: 'consult-demo-1',
    fileUrl: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600',
    caption: 'Visible red rash on lower forearm with mild swelling',
    aiNotes: 'Visual Assistance: Shows erythematous rash with localized swelling. Doctor clinical assessment required.',
    uploadedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
  }
];

export const MOCK_RECORDS: ConsultationRecord[] = [
  {
    id: 'rec-1',
    consultationId: 'consult-demo-1',
    patientComplaint: 'Skin itching and redness on forearm for 3 days',
    doctorAssessment: 'Mild Contact Dermatitis / Localized Skin Allergy',
    treatment: 'Topical anti-inflammatory lotion and antihistamine tablets for 5 days',
    medicines: [
      { name: 'Calamine Lotion', dosage: 'Apply thin layer', frequency: 'Twice daily', duration: '5 days', instructions: 'Wash area with clean water before applying' },
      { name: 'Cetirizine 10mg', dosage: '1 Tablet', frequency: 'Once daily (Night)', duration: '5 days', instructions: 'Take after food' }
    ],
    instructions: 'Avoid harsh soaps, keep area dry, and do not scratch. Return for follow-up if redness spreads or fever develops.',
    followUpDate: '2026-08-27',
    doctorApproved: true,
    translatedRecords: {
      hi: {
        patientComplaint: 'तीन दिनों से बांह पर त्वचा में खुजली और लाली',
        doctorAssessment: 'माइल्ड कांटेक्ट डर्मेटाइटिस (त्वचा की एलर्जी)',
        treatment: '5 दिनों के लिए एंटी-इन्फ्लेमेटरी लोशन और एंटीहिस्टामाइन गोलियां',
        medicines: [
          { name: 'कैलामाइन लोशन (Calamine Lotion)', dosage: 'हल्की परत लगाएं', frequency: 'दिन में दो बार', duration: '5 दिन', instructions: 'लगाने से पहले साफ पानी से धोएं' },
          { name: 'सेटीरिज़िन 10mg (Cetirizine 10mg)', dosage: '1 गोली', frequency: 'रोजाना रात को', duration: '5 दिन', instructions: 'खाना खाने के बाद लें' }
        ],
        instructions: 'कठोर साबुन का प्रयोग न करें, त्वचा को सूखा रखें और खुजली न करें। यदि लाली बढ़े तो तुरंत संपर्क करें।',
        followUpDate: '2026-08-27'
      }
    },
    createdAt: new Date().toISOString()
  }
];

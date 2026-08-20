'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, PatientProfile, DoctorProfile } from '@/lib/types';
import { MOCK_USERS, MOCK_PATIENT_PROFILES, MOCK_DOCTOR_PROFILES } from '@/lib/store';

interface AuthContextType {
  user: User | null;
  patientProfile: PatientProfile | null;
  doctorProfile: DoctorProfile | null;
  currentLanguage: string;
  setLanguage: (langCode: string) => void;
  loginPatient: (data: { name: string; phone: string; preferredLanguage: string; age?: number; location?: string }) => void;
  loginDoctor: (data: { name: string; phone: string; specialization: string; licenseNumber: string; preferredLanguage: string; experienceYears?: number; location?: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(MOCK_USERS[0]); // Default Ravi Kumar Patient
  const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(MOCK_PATIENT_PROFILES[0]);
  const [doctorProfile, setDoctorProfile] = useState<DoctorProfile | null>(MOCK_DOCTOR_PROFILES[0]);
  const [currentLanguage, setCurrentLanguageState] = useState<string>('hi');

  // Load from LocalStorage if available
  useEffect(() => {
    const savedUser = localStorage.getItem('medimentor_user');
    const savedLang = localStorage.getItem('medimentor_lang');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed.user);
        setPatientProfile(parsed.patientProfile);
        setDoctorProfile(parsed.doctorProfile);
        setCurrentLanguageState(parsed.user?.preferredLanguage || savedLang || 'hi');
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const setLanguage = (langCode: string) => {
    setCurrentLanguageState(langCode);
    localStorage.setItem('medimentor_lang', langCode);
    if (user) {
      const updatedUser = { ...user, preferredLanguage: langCode };
      setUser(updatedUser);
      localStorage.setItem('medimentor_user', JSON.stringify({ user: updatedUser, patientProfile, doctorProfile }));
    }
  };

  const loginPatient = (data: { name: string; phone: string; preferredLanguage: string; age?: number; location?: string }) => {
    const newUser: User = {
      id: `patient-usr-${Date.now()}`,
      name: data.name,
      email: `${data.phone}@patient.medimentor.org`,
      phone: data.phone,
      role: 'PATIENT',
      preferredLanguage: data.preferredLanguage,
    };

    const newPatientProfile: PatientProfile = {
      id: `patient-prof-${Date.now()}`,
      userId: newUser.id,
      age: data.age || 35,
      location: data.location || 'Rural Area',
      communicationPreference: 'VOICE',
      user: newUser,
    };

    setUser(newUser);
    setPatientProfile(newPatientProfile);
    setDoctorProfile(null);
    setCurrentLanguageState(data.preferredLanguage);

    localStorage.setItem('medimentor_user', JSON.stringify({ user: newUser, patientProfile: newPatientProfile, doctorProfile: null }));
    localStorage.setItem('medimentor_lang', data.preferredLanguage);
  };

  const loginDoctor = (data: {
    name: string;
    phone: string;
    specialization: string;
    licenseNumber: string;
    preferredLanguage: string;
    experienceYears?: number;
    location?: string;
  }) => {
    const newUser: User = {
      id: `doc-usr-${Date.now()}`,
      name: data.name,
      email: `${data.phone}@doctor.medimentor.org`,
      phone: data.phone,
      role: 'DOCTOR',
      preferredLanguage: data.preferredLanguage,
    };

    const newDoctorProfile: DoctorProfile = {
      id: `doc-prof-${Date.now()}`,
      userId: newUser.id,
      specialization: data.specialization,
      experienceYears: data.experienceYears || 8,
      location: data.location || 'General Hospital',
      licenseNumber: data.licenseNumber,
      languages: [data.preferredLanguage, 'en'],
      preferredLanguage: data.preferredLanguage,
      consultationModes: ['VIDEO', 'AUDIO', 'CHAT'],
      availabilityStatus: true,
      rating: 4.9,
      user: newUser,
    };

    setUser(newUser);
    setDoctorProfile(newDoctorProfile);
    setPatientProfile(null);
    setCurrentLanguageState(data.preferredLanguage);

    localStorage.setItem('medimentor_user', JSON.stringify({ user: newUser, patientProfile: null, doctorProfile: newDoctorProfile }));
    localStorage.setItem('medimentor_lang', data.preferredLanguage);
  };

  const logout = () => {
    setUser(null);
    setPatientProfile(null);
    setDoctorProfile(null);
    localStorage.removeItem('medimentor_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        patientProfile,
        doctorProfile,
        currentLanguage,
        setLanguage,
        loginPatient,
        loginDoctor,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

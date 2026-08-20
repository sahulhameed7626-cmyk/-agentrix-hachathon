'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { SUPPORTED_LANGUAGES, getLanguage, getFormText, getUIText, getSpecializationText } from '@/lib/languages';
import { Stethoscope, Phone, Award, Globe, Sparkles, ArrowRight, ShieldCheck, Building } from 'lucide-react';

export default function DoctorLoginPage() {
  const router = useRouter();
  const { loginDoctor, currentLanguage, setLanguage } = useAuth();

  const [selectedLang, setSelectedLang] = useState('en');
  const [name, setName] = useState('Dr. Priya Sharma');
  const [phone, setPhone] = useState('9812345678');
  const [specialization, setSpecialization] = useState('Dermatologist');
  const [licenseNumber, setLicenseNumber] = useState('MCI-84920');
  const [hospitalName, setHospitalName] = useState('Apollo Telehealth Clinic');

  const handleLanguageChange = (code: string) => {
    setSelectedLang(code);
    setLanguage(code);

    if (code === 'ta') {
      setName('டாக்டர். பிரியா சர்மா');
    } else if (code === 'hi') {
      setName('डॉ. प्रिया शर्मा');
    } else if (code === 'te') {
      setName('డాక్టర్ ప్రియా శర్మ');
    } else if (code === 'bn') {
      setName('ডঃ প্রিয়া শর্মা');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !licenseNumber) return;

    loginDoctor({
      name,
      phone,
      specialization,
      licenseNumber,
      location: hospitalName,
      preferredLanguage: selectedLang,
    });

    router.push('/doctor/dashboard');
  };

  const langObj = getLanguage(selectedLang);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      <Navbar currentLang={selectedLang} onLanguageChange={handleLanguageChange} />

      <main className="max-w-xl mx-auto px-4 pt-10">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          {/* Header Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-3xl mx-auto mb-3 border border-blue-200">
              🩺
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {getUIText('doctorLogin', selectedLang)}
            </h1>
            <p className="text-xs text-blue-700 font-bold mt-1">
              Select your communication language. Workspace and patient messages will auto-translate!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: CHOOSE DOCTOR LANGUAGE FIRST */}
            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-500/80 shadow-sm space-y-2">
              <label className="block text-xs font-black text-blue-900 uppercase tracking-wider flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-blue-700 animate-pulse" />
                <span>{getFormText('selectLanguageFirst', selectedLang)}</span>
              </label>
              <select
                value={selectedLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-white border border-blue-300 text-slate-900 font-extrabold text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Doctor Name */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span>{getFormText('doctorNameLabel', selectedLang)}</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Priya Sharma"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* 3. Mobile Phone */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>{getFormText('phoneLabel', selectedLang)}</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9812345678"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* 4. Specialization */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Medical Specialization</span>
              </label>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                <option value="Dermatologist">{getSpecializationText('Dermatologist', selectedLang)}</option>
                <option value="Cardiologist">{getSpecializationText('Cardiologist', selectedLang)}</option>
                <option value="Pediatrician">{getSpecializationText('Pediatrician', selectedLang)}</option>
                <option value="General Physician">{getSpecializationText('General Physician', selectedLang)}</option>
                <option value="Orthopedic Doctor">{getSpecializationText('Orthopedic Doctor', selectedLang)}</option>
                <option value="Ophthalmologist">{getSpecializationText('Ophthalmologist', selectedLang)}</option>
                <option value="ENT Specialist">{getSpecializationText('ENT Specialist', selectedLang)}</option>
              </select>
            </div>

            {/* 5. License ID Proof Number */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{getFormText('licenseLabel', selectedLang)}</span>
              </label>
              <input
                type="text"
                required
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="e.g. MCI-84920"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-extrabold text-sm focus:ring-2 focus:ring-emerald-500 outline-none uppercase font-mono"
              />
            </div>

            {/* 6. Hospital Name */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Building className="w-4 h-4 text-blue-600" />
                <span>{getFormText('hospitalLabel', selectedLang)}</span>
              </label>
              <input
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                placeholder="e.g. Apollo Speciality Hospital"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <span>{getFormText('submitDoctorBtn', selectedLang)}</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

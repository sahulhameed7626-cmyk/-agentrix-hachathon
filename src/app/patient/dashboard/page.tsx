'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { AudioPlayer } from '@/components/AudioPlayer';
import { getUIText, getLanguage } from '@/lib/languages';
import { useAuth } from '@/context/AuthContext';
import {
  Mic,
  Search,
  MessageSquare,
  FileText,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';

export default function PatientDashboard() {
  const { user, patientProfile, currentLanguage, setLanguage } = useAuth();

  const patientLang = currentLanguage || 'hi';
  const langObj = getLanguage(patientLang);
  const patientName = user?.name || 'Ravi Kumar';
  const patientPhone = user?.phone || '9876543210';
  const patientLocation = patientProfile?.location || 'Sitapur, UP';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      <Navbar currentLang={patientLang} onLanguageChange={setLanguage} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Welcome Rural Accessibility Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-700 via-teal-800 to-cyan-900 text-white shadow-xl relative overflow-hidden mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center space-x-2 text-teal-200 text-xs font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>{getUIText('patientPortalTitle', patientLang)}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
                {getUIText('welcomeUser', patientLang)}, {patientName} 👋
              </h1>
              <p className="text-sm text-teal-100 mt-1 font-medium">
                {langObj.samplePrompt}
              </p>
            </div>

            {/* Audio Read-Aloud Prompt in Patient's Selected Language */}
            <AudioPlayer
              text={`${getUIText('welcomeUser', patientLang)} ${patientName}. ${langObj.samplePrompt}`}
              langCode={patientLang}
              label={getUIText('listen', patientLang)}
              size="lg"
            />
          </div>
        </div>

        {/* Active Patient Registered Profile Pill */}
        <div className="mb-8 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl border border-teal-200">
              👨‍🌾
            </div>
            <div>
              <p className="text-xs font-bold text-teal-700 uppercase flex items-center space-x-1">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Registered Patient Profile</span>
              </p>
              <p className="text-sm font-extrabold text-slate-900">
                {patientName} ({patientPhone}) • {patientLocation}
              </p>
            </div>
          </div>
          <Link
            href="/auth/patient"
            className="text-xs px-3 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold border border-teal-300 transition-colors"
          >
            Language: {langObj.flag} {langObj.nativeName} (Change)
          </Link>
        </div>

        {/* Large Touch Accessible Action Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* 1. Speak About Your Problem */}
          <Link
            href="/patient/symptom-checker"
            className="p-8 rounded-3xl bg-gradient-to-br from-teal-600 to-cyan-700 hover:from-teal-500 hover:to-cyan-600 text-white shadow-lg shadow-teal-600/20 transition-all transform hover:-translate-y-1 flex flex-col justify-between group min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                <Mic className="w-8 h-8 animate-pulse" />
              </div>
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-white/20">
                Voice AI
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-black tracking-tight text-white mb-1">
                🎙 {getUIText('speakProblem', patientLang)}
              </h2>
              <p className="text-xs text-teal-100 font-medium">
                Speak your health concerns in {langObj.nativeName}. AI will recommend the right medical specialist category.
              </p>
            </div>
          </Link>

          {/* 2. Find a Doctor */}
          <Link
            href="/patient/doctors"
            className="p-8 rounded-3xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 flex flex-col justify-between group min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Search className="w-8 h-8" />
              </div>
              <ChevronRight className="w-6 h-6 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                👨‍⚕️ {getUIText('findDoctor', patientLang)}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Find specialists based on language spoken ({langObj.nativeName}), experience, and ratings.
              </p>
            </div>
          </Link>

          {/* 3. Active Consultations */}
          <Link
            href="/consultation/consult-demo-1"
            className="p-8 rounded-3xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 flex flex-col justify-between group min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <MessageSquare className="w-8 h-8" />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Active Chat</span>
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                💬 {getUIText('myConsultations', patientLang)}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Live consultation with Dr. Priya Sharma. Messages auto-translate to {langObj.nativeName}.
              </p>
            </div>
          </Link>

          {/* 4. My Medical Records */}
          <Link
            href="/patient/records/rec-1"
            className="p-8 rounded-3xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 flex flex-col justify-between group min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <FileText className="w-8 h-8" />
              </div>
              <ChevronRight className="w-6 h-6 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                📄 {getUIText('myRecords', patientLang)}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Listen to doctor instructions in {langObj.nativeName} or download PDF medical summary.
              </p>
            </div>
          </Link>
        </div>

        {/* Medical Safety Notice */}
        <div className="mt-12 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center space-x-3 text-xs text-slate-600 font-medium">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p>
            <strong>MediMentor Safety Note:</strong> AI helps translate communication into {langObj.nativeName}. Medical decisions are approved by qualified doctors.
          </p>
        </div>
      </main>
    </div>
  );
}

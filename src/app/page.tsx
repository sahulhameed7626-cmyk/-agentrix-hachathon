'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { SUPPORTED_LANGUAGES, getLanguage, getUIText, getDoctorNameText, getSpecializationText } from '@/lib/languages';
import {
  Stethoscope,
  Globe,
  Mic,
  Video,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  HeartHandshake,
} from 'lucide-react';

export default function LandingPage() {
  const { currentLanguage, setLanguage } = useAuth();
  const activeLang = currentLanguage || 'hi';
  const langObj = getLanguage(activeLang);

  const demoDocName = getDoctorNameText('Dr. Priya Sharma', activeLang);
  const demoSpec = getSpecializationText('Dermatologist', activeLang);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-teal-500 selection:text-white font-sans">
      <Navbar currentLang={activeLang} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs sm:text-sm font-bold mb-8 shadow-xs">
            <Sparkles className="w-4 h-4 text-teal-600 animate-pulse" />
            <span>Healthcare Without Language or Distance Barriers</span>
          </div>

          {/* Headline in Active Language */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.15] text-slate-900">
            {activeLang === 'ta' ? (
              <>உங்கள் மொழியில் பேசுங்கள். <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700">உங்கள் மருத்துவர் அவர் மொழியில் புரிந்துகொள்வார்.</span></>
            ) : activeLang === 'te' ? (
              <>మీ భాషలో మాట్లాడండి. <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700">మీ వైద్యుడు వారి భాషలో అర్థం చేసుకుంటారు.</span></>
            ) : activeLang === 'bn' ? (
              <>আপনার ভাষায় বলুন। <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700">আপনার ডাক্তার তাঁর ভাষায় বুঝতে পারবেন।</span></>
            ) : activeLang === 'hi' ? (
              <>अपनी भाषा में बोलें। <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700">आपके डॉक्टर अपनी भाषा में समझेंगे।</span></>
            ) : (
              <>Speak in Your Language. <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700">Your Doctor Understands in Theirs.</span></>
            )}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
            <strong className="text-teal-700 font-bold">MediMentor</strong> connects rural and underserved patients with qualified specialist doctors through AI real-time translation across 12 Indian languages ({langObj.flag} {langObj.nativeName}).
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/patient/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-base shadow-lg shadow-teal-600/20 transition-all flex items-center justify-center space-x-2 group"
            >
              <span>👨‍🌾 {getUIText('patientPortalTitle', activeLang)}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-white" />
            </Link>

            <Link
              href="/patient/symptom-checker"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-base shadow-sm transition-all flex items-center justify-center space-x-2"
            >
              <Mic className="w-5 h-5 text-teal-600" />
              <span>🎙 {getUIText('speakProblem', activeLang)}</span>
            </Link>
          </div>

          {/* Demo Story Card */}
          <div className="mt-14 max-w-4xl mx-auto bg-white border border-teal-200/80 rounded-2xl p-6 sm:p-8 shadow-xl relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-xs font-extrabold uppercase px-4 py-1 rounded-full tracking-wider shadow-md">
              ⚡ Live Hackathon Multilingual Story ({langObj.nativeName})
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-left">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">👨‍🌾</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Ravi Kumar (Patient)</h4>
                    <p className="text-xs text-teal-700 font-semibold">Language: {langObj.flag} {langObj.nativeName}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-700 italic bg-white p-2.5 rounded-lg border border-slate-200 mt-2 font-medium">
                  "{langObj.samplePrompt}"
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">🩺</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{demoDocName}</h4>
                    <p className="text-xs text-blue-700 font-semibold">{demoSpec}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-700 italic bg-white p-2.5 rounded-lg border border-slate-200 mt-2 font-medium">
                  Receives translated message in English / Doctor language in real-time.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center space-x-1 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Real-Time Translation Active for {langObj.nativeName}</span>
              </span>
              <Link href="/patient/symptom-checker" className="text-teal-700 hover:underline font-bold">
                Start Patient Journey →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Supported */}
      <section className="py-12 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-6">
            Supporting 12+ Indian Languages + English
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center space-x-2 border transition-all ${
                  activeLang === lang.code
                    ? 'bg-teal-50 border-teal-500 text-teal-900 font-extrabold ring-2 ring-teal-500/20'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{lang.flag}</span>
                <span className="font-bold">{lang.nativeName}</span>
                <span className="text-xs text-slate-500">({lang.name})</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

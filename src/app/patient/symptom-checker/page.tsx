'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { AudioPlayer } from '@/components/AudioPlayer';
import { getLanguage, getUIText, getSpecializationText } from '@/lib/languages';
import { useAuth } from '@/context/AuthContext';
import { SpecialtySuggestion } from '@/lib/types';
import {
  Mic,
  MicOff,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  Heart,
  Eye,
  Baby,
  Bone,
  Ear,
  Brain,
} from 'lucide-react';

export default function SymptomCheckerPage() {
  const router = useRouter();
  const { currentLanguage, setLanguage } = useAuth();
  const patientLang = currentLanguage || 'hi';

  const [inputText, setInputText] = useState(
    patientLang === 'ta'
      ? 'எனக்கு மூன்று நாட்களாக கால் வலி மற்றும் வீக்கம் உள்ளது.'
      : patientLang === 'hi'
      ? 'मुझे तीन दिन से पैर दर्द और सूजन है।'
      : 'I have leg pain and swelling for three days.'
  );

  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [suggestion, setSuggestion] = useState<SpecialtySuggestion | null>(null);

  const langObj = getLanguage(patientLang);

  const handleVoiceRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        if (patientLang === 'ta') {
          setInputText('எனக்கு மூன்று நாட்களாக கால் வலி உள்ளது.');
        } else if (patientLang === 'hi') {
          setInputText('मुझे तीन दिन से पैर दर्द है।');
        } else {
          setInputText('I have leg pain for three days.');
        }
      }, 3000);
    }
  };

  const handleAnalyze = async () => {
    if (!inputText) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/ai/specialty-guidance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concern: inputText, language: patientLang }),
      });
      const data = await res.json();
      if (data.success) {
        setSuggestion(data.suggestion);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Category list rendered 100% in patient's selected language
  const categories = [
    {
      name: getUIText('catBone', patientLang),
      specialist: getSpecializationText('Orthopedic Doctor', patientLang),
      specKey: 'Orthopedic Doctor',
      icon: Bone,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      name: getUIText('catSkin', patientLang),
      specialist: getSpecializationText('Dermatologist', patientLang),
      specKey: 'Dermatologist',
      icon: Sparkles,
      color: 'bg-rose-50 text-rose-600 border-rose-200',
    },
    {
      name: getUIText('catHeart', patientLang),
      specialist: getSpecializationText('Cardiologist', patientLang),
      specKey: 'Cardiologist',
      icon: Heart,
      color: 'bg-red-50 text-red-600 border-red-200',
    },
    {
      name: getUIText('catChild', patientLang),
      specialist: getSpecializationText('Pediatrician', patientLang),
      specKey: 'Pediatrician',
      icon: Baby,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
    {
      name: getUIText('catEye', patientLang),
      specialist: getSpecializationText('Ophthalmologist', patientLang),
      specKey: 'Ophthalmologist',
      icon: Eye,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    },
    {
      name: getUIText('catENT', patientLang),
      specialist: getSpecializationText('ENT Specialist', patientLang),
      specKey: 'ENT Specialist',
      icon: Ear,
      color: 'bg-teal-50 text-teal-600 border-teal-200',
    },
    {
      name: getUIText('catGeneral', patientLang),
      specialist: getSpecializationText('General Physician', patientLang),
      specKey: 'General Physician',
      icon: Stethoscope,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      <Navbar currentLang={patientLang} onLanguageChange={setLanguage} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold mb-3 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>AI Specialist Guidance • {langObj.nativeName}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {getUIText('describeHealthProblem', patientLang)}
          </h1>
          <p className="text-sm text-slate-600 mt-2 font-medium">
            {getUIText('speakOrTypeSubtitle', patientLang)} ({langObj.flag} {langObj.nativeName})
          </p>
        </div>

        {/* Voice & Text Input Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl relative mb-10">
          <div className="flex flex-col items-center text-center mb-6">
            {/* Microphone Recording Button */}
            <button
              onClick={handleVoiceRecordToggle}
              className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all transform hover:scale-105 shadow-xl mb-3 ${
                isRecording
                  ? 'bg-rose-600 text-white animate-bounce ring-8 ring-rose-200'
                  : 'bg-gradient-to-tr from-teal-600 to-cyan-600 text-white shadow-teal-600/30'
              }`}
            >
              {isRecording ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>

            <span className="text-sm font-bold text-slate-900">
              {isRecording ? '🎙 Listening...' : getUIText('pressMicToSpeak', patientLang)}
            </span>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              "{langObj.samplePrompt}"
            </p>
          </div>

          {/* Quick Preset Samples in Tamil / Hindi / English */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="text-xs text-slate-500 font-semibold mr-1">Quick Preset:</span>
            <button
              onClick={() => setInputText('எனக்கு மூன்று நாட்களாக கால் வலி உள்ளது.')}
              className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-xs text-amber-900 font-bold border border-amber-200 transition-colors"
            >
              "கால் வலி" (Tamil Leg Pain)
            </button>
            <button
              onClick={() => setInputText('मुझे तीन दिन से पैर दर्द है।')}
              className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-xs text-teal-900 font-bold border border-teal-200 transition-colors"
            >
              "पैर दर्द" (Hindi Leg Pain)
            </button>
            <button
              onClick={() => setInputText('I have skin itching and redness for three days.')}
              className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-xs text-rose-900 font-bold border border-rose-200 transition-colors"
            >
              "Skin Rash" (Skin)
            </button>
          </div>

          {/* Textarea Input */}
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={3}
              placeholder={`${getUIText('describeHealthProblem', patientLang)}...`}
              className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 font-bold"
            />
            {inputText && (
              <div className="absolute bottom-3 right-3">
                <AudioPlayer text={inputText} langCode={patientLang} size="sm" label={getUIText('listen', patientLang)} />
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !inputText}
            className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-base shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>🧠 Analyzing Symptoms in {langObj.nativeName}...</span>
              </>
            ) : (
              <>
                <span>{getUIText('findSpecialistRecommendation', patientLang)}</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </>
            )}
          </button>
        </div>

        {/* AI Specialty Guidance Output Card */}
        {suggestion && (
          <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-teal-500/60 shadow-xl relative mb-12 animate-fade-in">
            <div className="flex items-center space-x-2 text-teal-700 text-xs font-bold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
              <span>AI Specialist Guidance Result</span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-semibold text-slate-500">Suggested Specialist Category:</span>
                <h3 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-teal-700 to-cyan-700">
                  {getSpecializationText(suggestion.suggestedSpecialist, patientLang)}
                </h3>
              </div>

              <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 font-extrabold text-sm">
                Match Confidence: {Math.round(suggestion.confidence * 100)}%
              </div>
            </div>

            <p className="text-sm text-slate-700 font-bold mb-4">{suggestion.reasoning}</p>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-2 mb-6 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
              <p>
                <strong>Important Medical Disclaimer:</strong> {suggestion.disclaimer}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                href={`/patient/doctors?specialization=${encodeURIComponent(suggestion.suggestedSpecialist)}`}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm shadow-md transition-all text-center"
              >
                Accept & Find {getSpecializationText(suggestion.suggestedSpecialist, patientLang)} →
              </Link>

              <button
                onClick={() => setSuggestion(null)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                Choose Manually Instead
              </button>
            </div>
          </div>
        )}

        {/* Manual Categories Section in 100% Patient's Selected Language */}
        <div className="pt-4">
          <h3 className="text-xl font-extrabold text-slate-900 mb-4">
            {getUIText('selectCategoryManually', patientLang)}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => {
              const IconComp = cat.icon;
              return (
                <Link
                  key={i}
                  href={`/patient/doctors?specialization=${encodeURIComponent(cat.specKey)}`}
                  className="p-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-teal-300 shadow-xs transition-all flex items-center space-x-3 group"
                >
                  <div className={`w-12 h-12 rounded-2xl border ${cat.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-teal-700 transition-colors">
                      {cat.name}
                    </h4>
                    <p className="text-[11px] text-slate-600 font-bold">{cat.specialist}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

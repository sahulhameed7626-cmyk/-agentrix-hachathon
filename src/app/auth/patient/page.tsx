'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { SUPPORTED_LANGUAGES, getLanguage, getFormText, getUIText } from '@/lib/languages';
import { User, Phone, MapPin, Globe, Sparkles, ArrowRight, Calendar } from 'lucide-react';

export default function PatientLoginPage() {
  const router = useRouter();
  const { loginPatient, currentLanguage, setLanguage } = useAuth();

  const [selectedLang, setSelectedLang] = useState(currentLanguage || 'hi');
  const [name, setName] = useState('Ravi Kumar');
  const [age, setAge] = useState<number>(38);
  const [phone, setPhone] = useState('9876543210');
  const [location, setLocation] = useState('Sitapur, UP');

  const handleLanguageChange = (code: string) => {
    setSelectedLang(code);
    setLanguage(code);

    if (code === 'ta') {
      setName('ரவி குமார்');
      setLocation('சீதாபூர், உத்தரப் பிரதேசம்');
    } else if (code === 'te') {
      setName('రవి కుమార్');
      setLocation('సీతాపూర్, ఉత్తర ప్రదేశ్');
    } else if (code === 'bn') {
      setName('রবি কুমার');
      setLocation('সীতাপুর, উত্তর প্রদেশ');
    } else if (code === 'hi') {
      setName('रवि कुमार');
      setLocation('सीतापुर, उत्तर प्रदेश');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    loginPatient({
      name,
      age,
      phone,
      location,
      preferredLanguage: selectedLang,
    });

    router.push('/patient/dashboard');
  };

  const langObj = getLanguage(selectedLang);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      <Navbar currentLang={selectedLang} onLanguageChange={handleLanguageChange} />

      <main className="max-w-xl mx-auto px-4 pt-10">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          {/* Header Title in Selected Language */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-3xl mx-auto mb-3 border border-teal-200">
              👨‍🌾
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {getUIText('patientLogin', selectedLang)}
            </h1>
            <p className="text-xs text-teal-700 font-bold mt-1">
              Select language first. All inputs, age labels, and receipt downloads adapt!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: CHOOSE LANGUAGE FIRST (AT THE VERY TOP) */}
            <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-500/80 shadow-sm space-y-2">
              <label className="block text-xs font-black text-teal-900 uppercase tracking-wider flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-teal-700 animate-pulse" />
                <span>{getFormText('selectLanguageFirst', selectedLang)}</span>
              </label>
              <select
                value={selectedLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-white border border-teal-300 text-slate-900 font-extrabold text-sm focus:ring-2 focus:ring-teal-500 outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Full Name */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <User className="w-4 h-4 text-teal-600" />
                <span>{getFormText('fullNameLabel', selectedLang)} ({langObj.nativeName})</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={getFormText('fullNamePlaceholder', selectedLang)}
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            {/* 3. Patient Age (NEW AGE FIELD) */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-teal-600" />
                <span>{getFormText('ageLabel', selectedLang)}</span>
              </label>
              <input
                type="number"
                min={1}
                max={120}
                required
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                placeholder="e.g. 38"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            {/* 4. Phone Number */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-teal-600" />
                <span>{getFormText('phoneLabel', selectedLang)}</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            {/* 5. Location */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 uppercase mb-1.5 flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-teal-600" />
                <span>{getFormText('locationLabel', selectedLang)}</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={getFormText('locationPlaceholder', selectedLang)}
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            {/* Live Sample Notice */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1 font-medium">
              <p className="font-bold text-teal-800 flex items-center space-x-1">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>Selected Language: {langObj.flag} {langObj.nativeName} ({langObj.name})</span>
              </p>
              <p className="italic text-slate-600">
                "{langObj.samplePrompt}"
              </p>
            </div>

            {/* Submit Button in Selected Language */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <span>{getFormText('submitPatientBtn', selectedLang)}</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

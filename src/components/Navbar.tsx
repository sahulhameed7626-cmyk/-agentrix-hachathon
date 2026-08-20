'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Stethoscope, Globe, User, ChevronDown, LogOut, UserCheck } from 'lucide-react';
import { SUPPORTED_LANGUAGES, getLanguage, getUIText } from '@/lib/languages';
import { useAuth } from '@/context/AuthContext';

interface NavbarProps {
  currentLang?: string;
  onLanguageChange?: (code: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, onLanguageChange }) => {
  const router = useRouter();
  const { user, currentLanguage, setLanguage, logout } = useAuth();
  const [showLangModal, setShowLangModal] = useState(false);

  const activeLangCode = currentLang || currentLanguage || 'hi';
  const selectedLang = getLanguage(activeLangCode);

  const handleSelectLanguage = (code: string) => {
    setLanguage(code);
    if (onLanguageChange) onLanguageChange(code);
    setShowLangModal(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200/80 text-slate-800 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-600 flex items-center justify-center shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-xl tracking-tight text-slate-900">
                    MediMentor
                  </span>
                  <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                    AI Multilingual
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
                  Rural & Underserved Telehealth Platform
                </p>
              </div>
            </Link>

            {/* Quick Language Selector & User Auth State */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Active User Identity Pill */}
              {user ? (
                <div className="hidden sm:flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
                  <span className="text-base">{user.role === 'PATIENT' ? '👨‍🌾' : '🩺'}</span>
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-[10px] text-teal-700 font-bold uppercase">{user.role} • {selectedLang.nativeName}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="ml-1 text-slate-400 hover:text-rose-600 p-1"
                    title="Logout Session"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : null}

              {/* Dynamic Language Selection Dropdown Button */}
              <button
                onClick={() => setShowLangModal(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs sm:text-sm font-bold transition-all shadow-xs"
                title="Change Application Language"
              >
                <Globe className="w-4 h-4 text-teal-600 animate-pulse" />
                <span>{selectedLang.flag} {selectedLang.nativeName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-teal-700" />
              </button>

              {/* Login / Portal Buttons */}
              <Link
                href="/auth/patient"
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center space-x-1.5"
              >
                <User className="w-4 h-4" />
                <span>Patient Login</span>
              </Link>

              <Link
                href="/auth/doctor"
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5"
              >
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span className="hidden md:inline">Doctor Registration</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Language Selection Modal */}
      {showLangModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Globe className="w-6 h-6 text-teal-600" />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Select Application Language</h3>
                  <p className="text-xs text-slate-500">अपनी भाषा चुनें • நீங்கள் பேசும் மொழியை தேர்ந்தெடுக்கவும்</p>
                </div>
              </div>
              <button
                onClick={() => setShowLangModal(false)}
                className="text-slate-400 hover:text-slate-700 text-xl font-bold w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6 max-h-96 overflow-y-auto pr-1">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between group ${
                    activeLangCode === lang.code
                      ? 'bg-teal-50 border-teal-500 text-teal-900 ring-2 ring-teal-500/20 font-bold'
                      : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{lang.flag}</span>
                      <span className="font-semibold text-sm">{lang.nativeName}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-0.5">{lang.name}</span>
                  </div>
                  {activeLangCode === lang.code && (
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-600 shadow-xs"></span>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>🔊 Web page text & voice prompts change dynamically</span>
              <button
                onClick={() => setShowLangModal(false)}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-500 transition-colors shadow-xs"
              >
                Apply Language
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { DoctorProfile } from '@/lib/types';
import { MOCK_DOCTOR_PROFILES } from '@/lib/store';
import {
  getLanguage,
  getUIText,
  getDoctorNameText,
  getSpecializationText,
  SUPPORTED_LANGUAGES,
} from '@/lib/languages';
import {
  Search,
  Filter,
  Star,
  MapPin,
  Globe,
  Award,
  Video,
  CheckCircle2,
  Stethoscope,
  Sparkles,
} from 'lucide-react';

function DoctorSearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSpec = searchParams.get('specialization') || 'ALL';

  const { currentLanguage, setLanguage } = useAuth();
  const patientLang = currentLanguage || 'hi';
  const langObj = getLanguage(patientLang);

  const [doctors, setDoctors] = useState<DoctorProfile[]>(MOCK_DOCTOR_PROFILES);
  const [selectedSpec, setSelectedSpec] = useState<string>(initialSpec);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch('/api/doctors');
        const data = await res.json();
        if (data.success && data.doctors) {
          setDoctors(data.doctors);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchDoctors();
  }, []);

  const handleStartConsultation = async (doctor: DoctorProfile) => {
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor.id,
          specialization: doctor.specialization,
          communicationMode: 'VIDEO',
          patientLanguage: patientLang,
        }),
      });
      const data = await res.json();
      if (data.success && data.consultation) {
        router.push(`/consultation/${data.consultation.id}`);
        return;
      }
    } catch (e) {
      console.error(e);
    }
    router.push('/consultation/consult-demo-1');
  };

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSpec =
      selectedSpec === 'ALL' ||
      doc.specialization.toLowerCase() === selectedSpec.toLowerCase();

    const translatedName = getDoctorNameText(doc.user?.name || '', patientLang);
    const translatedSpec = getSpecializationText(doc.specialization, patientLang);

    const matchesQuery =
      !searchQuery ||
      translatedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      translatedSpec.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSpec && matchesQuery;
  });

  const specializations = [
    'ALL',
    'Orthopedic Doctor',
    'Dermatologist',
    'Cardiologist',
    'Pediatrician',
    'General Physician',
    'Ophthalmologist',
    'ENT Specialist',
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      <Navbar currentLang={patientLang} onLanguageChange={setLanguage} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-teal-700 font-extrabold text-xs uppercase tracking-wider mb-1">
              <Stethoscope className="w-4 h-4 text-teal-600" />
              <span>Verified Multilingual Specialist Doctors • {langObj.nativeName}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {getUIText('findDoctor', patientLang)}
            </h1>
            <p className="text-xs text-slate-600 font-bold mt-1">
              All doctor names, specializations, View Profile buttons, and live chat translate into {langObj.flag} {langObj.nativeName}!
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4 mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search doctor name, specialization, or city in ${langObj.nativeName}...`}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm font-bold focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {specializations.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpec(spec)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                  selectedSpec === spec
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {spec === 'ALL' ? 'All Specialists' : getSpecializationText(spec, patientLang)}
              </button>
            ))}
          </div>
        </div>

        {/* Doctor Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8">
            <p className="text-base font-bold text-slate-700">No doctors matched your criteria.</p>
            <button
              onClick={() => {
                setSelectedSpec('ALL');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs"
            >
              Reset Search Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => {
              const docNameTranslated = getDoctorNameText(doc.user?.name || 'Dr. Priya Sharma', patientLang);
              const docSpecTranslated = getSpecializationText(doc.specialization, patientLang);

              return (
                <div
                  key={doc.id}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={doc.photoUrl || ''}
                          alt={docNameTranslated}
                          className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-xs"
                        />
                        <div>
                          <h3 className="font-extrabold text-slate-900 text-base leading-tight">
                            {docNameTranslated}
                          </h3>
                          <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[11px] font-black border border-teal-200">
                            {docSpecTranslated}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 text-amber-900 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span>{doc.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>{doc.location}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span>
                          Languages:{' '}
                          <strong className="text-slate-900 font-bold">
                            {doc.languages
                              .map((c) => getLanguage(c).nativeName)
                              .join(', ')}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 text-slate-500">
                        <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>License: {doc.licenseNumber}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions in Patient's Native Language */}
                  <div className="pt-3 border-t border-slate-100 flex items-center space-x-3">
                    <button
                      onClick={() => setSelectedDoctor(doc)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
                    >
                      {getUIText('viewProfile', patientLang)}
                    </button>

                    <button
                      onClick={() => handleStartConsultation(doc)}
                      className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-xs shadow-xs transition-all flex items-center justify-center space-x-1"
                    >
                      <Video className="w-3.5 h-3.5 text-white" />
                      <span>{getUIText('consultDoctor', patientLang)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Doctor Profile Modal */}
        {selectedDoctor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative">
              <button
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl font-bold"
              >
                ✕
              </button>

              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={selectedDoctor.photoUrl || ''}
                  alt={getDoctorNameText(selectedDoctor.user?.name || '', patientLang)}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-sm"
                />
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {getDoctorNameText(selectedDoctor.user?.name || '', patientLang)}
                  </h3>
                  <p className="text-xs text-teal-700 font-bold">
                    {getSpecializationText(selectedDoctor.specialization, patientLang)}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedDoctor.experienceYears} Years Experience</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-700 my-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
                <p><strong>Hospital:</strong> {selectedDoctor.hospitalName || 'Apollo Telehealth Clinic'}</p>
                <p><strong>Location:</strong> {selectedDoctor.location}</p>
                <p><strong>Languages Spoken:</strong> {selectedDoctor.languages.map((c) => getLanguage(c).nativeName).join(', ')}</p>
              </div>

              <button
                onClick={() => handleStartConsultation(selectedDoctor)}
                className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Video className="w-4 h-4 text-white" />
                <span>{getUIText('startConsultationNow', patientLang)}</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function DoctorSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center font-bold">Loading Doctor Search...</div>}>
      <DoctorSearchContent />
    </Suspense>
  );
}

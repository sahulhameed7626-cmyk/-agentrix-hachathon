'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { getLanguage, getUIText, getDoctorNameText, getSpecializationText } from '@/lib/languages';
import {
  Users,
  Clock,
  CheckCircle2,
  FileCheck,
  Video,
  Plus,
  Trash2,
  Sparkles,
  ShieldAlert,
  Award,
  ShieldCheck,
  Building,
} from 'lucide-react';

export default function DoctorDashboardPage() {
  const router = useRouter();
  const { user, doctorProfile, currentLanguage, setLanguage } = useAuth();

  const doctorLang = currentLanguage || 'en';
  const langObj = getLanguage(doctorLang);

  const docName = getDoctorNameText(user?.name || 'Dr. Priya Sharma', doctorLang);
  const docPhone = user?.phone || '9812345678';
  const docSpecialization = getSpecializationText(doctorProfile?.specialization || 'Dermatologist', doctorLang);
  const docLicense = doctorProfile?.licenseNumber || 'MCI-84920';
  const docHospital = doctorProfile?.location || 'Apollo Telehealth Clinic';

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'REQUESTS' | 'ACTIVE_CONSULT' | 'RX_FORM'>('ACTIVE_CONSULT');

  // Doctor Form States for Rx Approval (Doctor types in their own language)
  const [patientComplaint, setPatientComplaint] = useState('Skin itching and redness on forearm for 3 days');
  const [doctorAssessment, setDoctorAssessment] = useState('Mild Contact Dermatitis / Localized Skin Allergy');
  const [treatment, setTreatment] = useState('Topical anti-inflammatory lotion and antihistamine tablets for 5 days');
  const [instructions, setInstructions] = useState('Avoid harsh soaps, keep skin dry, do not scratch area.');
  const [followUpDate, setFollowUpDate] = useState('2026-08-27');
  const [medicines, setMedicines] = useState([
    { name: 'Calamine Lotion', dosage: 'Apply thin layer', frequency: 'Twice daily', duration: '5 days', instructions: 'Wash skin with clean water before applying' },
    { name: 'Cetirizine 10mg', dosage: '1 Tablet', frequency: 'Once daily (Night)', duration: '5 days', instructions: 'Take after food' },
  ]);

  const [isSubmittingRecord, setIsSubmittingRecord] = useState(false);

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const handleRemoveMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const handleUpdateMedicine = (index: number, field: string, val: string) => {
    const updated = [...medicines];
    (updated[index] as any)[field] = val;
    setMedicines(updated);
  };

  // Submit Doctor Rx - Automatically translates to Patient's registered language!
  const handleApproveRecord = async () => {
    setIsSubmittingRecord(true);
    // Get patient's selected language from session or context
    const targetPatientLang = localStorage.getItem('medimentor_lang') || currentLanguage || 'hi';
    const targetLangObj = getLanguage(targetPatientLang);

    try {
      const res = await fetch('/api/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId: 'consult-demo-1',
          patientComplaint,
          doctorAssessment,
          treatment,
          medicines,
          instructions,
          followUpDate,
          patientLanguage: targetPatientLang,
        }),
      });

      const data = await res.json();
      if (data.success) {
        alert(`Doctor clinical notes approved! AI has translated the prescription and PDF receipt into ${targetLangObj.nativeName} (${targetLangObj.name}) for the patient.`);
        router.push(`/patient/records/${data.record.id}`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmittingRecord(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      <Navbar currentLang={doctorLang} onLanguageChange={setLanguage} />

      {/* Doctor Header Banner */}
      <div className="bg-white border-b border-slate-200 py-6 px-4 sm:px-6 lg:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-3xl border-2 border-blue-500 shadow-sm">
              🩺
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-slate-900">{docName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-xs font-extrabold border border-blue-200 flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>ID Verified Doctor</span>
                </span>
              </div>
              <p className="text-xs text-blue-700 font-bold flex items-center space-x-2 mt-0.5">
                <span>{docSpecialization}</span>
                <span>•</span>
                <span>License: {docLicense}</span>
                <span>•</span>
                <span>{docHospital}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Workspace Language: <strong className="text-slate-900">{langObj.flag} {langObj.name} ({langObj.nativeName})</strong> | Phone: {docPhone}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/auth/doctor"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              Edit Profile / License
            </Link>

            <Link
              href="/consultation/consult-demo-1"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs shadow-sm transition-all flex items-center space-x-1.5"
            >
              <Video className="w-4 h-4" />
              <span>Join Active Consultation</span>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-slate-200 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('ACTIVE_CONSULT')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'ACTIVE_CONSULT'
                ? 'bg-teal-50 text-teal-800 border border-teal-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Active Consultation Room</span>
          </button>

          <button
            onClick={() => setActiveTab('RX_FORM')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'RX_FORM'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Prescription & Clinical Form</span>
          </button>

          <button
            onClick={() => setActiveTab('REQUESTS')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'REQUESTS'
                ? 'bg-teal-50 text-teal-800 border border-teal-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Patient Requests (1)</span>
          </button>
        </div>

        {/* TAB 1: ACTIVE CONSULTATION WORKSPACE */}
        {activeTab === 'ACTIVE_CONSULT' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl">
                    👨‍🌾
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Ravi Kumar (38 yrs)</h3>
                    <p className="text-xs text-teal-700 font-semibold">Patient Language: Hindi / Tamil / Native</p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Chief Complaint: Skin itching & redness for 3 days</p>
                  </div>
                </div>

                <Link
                  href="/consultation/consult-demo-1"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-xs"
                >
                  Open Live Consultation Room →
                </Link>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md">
                <h4 className="font-bold text-slate-900 text-sm mb-3">Uploaded Symptom Images</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
                    <img src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600" alt="Rash" className="w-full h-44 object-cover rounded-xl border border-slate-200" />
                    <p className="text-xs font-bold text-slate-900 mt-2">Skin rash on forearm</p>
                    <p className="text-[11px] text-teal-800 mt-1">AI Assist Note: Erythematous macular lesions visible.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-slate-200 shadow-md flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Doctor Workspace Summary</h3>
                <p className="text-xs text-slate-500 mb-6 font-medium">
                  Type your notes below in your language. AI will translate the prescription & downloadable PDF receipt into the patient's language!
                </p>

                <div className="space-y-4 mb-6 text-xs text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Doctor Name:</span>
                    <span className="font-bold text-slate-900">{docName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ID Proof License:</span>
                    <span className="font-bold text-blue-700 font-mono">{docLicense}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Specialization:</span>
                    <span className="font-bold text-teal-700">{docSpecialization}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('RX_FORM')}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <FileCheck className="w-5 h-5 text-white" />
                <span>Fill & Approve Prescription Form →</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: RX FORM */}
        {activeTab === 'RX_FORM' && (
          <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-200">
              <FileCheck className="w-7 h-7 text-emerald-600" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Doctor Clinical Notes & Prescription Form</h2>
                <p className="text-xs text-slate-500 font-medium">
                  Type in your preferred language. AI will auto-translate the final PDF receipt into the patient's language.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Patient Chief Complaint</label>
                <input
                  type="text"
                  value={patientComplaint}
                  onChange={(e) => setPatientComplaint(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Clinical Diagnosis / Assessment</label>
                <input
                  type="text"
                  value={doctorAssessment}
                  onChange={(e) => setDoctorAssessment(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Treatment Plan</label>
                <textarea
                  rows={2}
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Medicines List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">Prescribed Medicines</label>
                  <button onClick={handleAddMedicine} className="text-xs text-emerald-700 font-bold flex items-center space-x-1">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Medicine</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {medicines.map((m, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-5 gap-3 items-center text-xs">
                      <input
                        type="text"
                        placeholder="Medicine Name"
                        value={m.name}
                        onChange={(e) => handleUpdateMedicine(idx, 'name', e.target.value)}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold"
                      />
                      <input
                        type="text"
                        placeholder="Dosage"
                        value={m.dosage}
                        onChange={(e) => handleUpdateMedicine(idx, 'dosage', e.target.value)}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-900 font-medium"
                      />
                      <input
                        type="text"
                        placeholder="Frequency"
                        value={m.frequency}
                        onChange={(e) => handleUpdateMedicine(idx, 'frequency', e.target.value)}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-900 font-medium"
                      />
                      <input
                        type="text"
                        placeholder="Duration"
                        value={m.duration}
                        onChange={(e) => handleUpdateMedicine(idx, 'duration', e.target.value)}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-900 font-medium"
                      />
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Instructions"
                          value={m.instructions}
                          onChange={(e) => handleUpdateMedicine(idx, 'instructions', e.target.value)}
                          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-900 font-medium flex-1"
                        />
                        <button onClick={() => handleRemoveMedicine(idx)} className="text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Additional Patient Instructions</label>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
                <ShieldAlert className="w-4 h-4 text-emerald-600" />
                <span>Digitally Signed by {docName} ({docLicense})</span>
              </div>

              <button
                onClick={handleApproveRecord}
                disabled={isSubmittingRecord}
                className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-md transition-all flex items-center space-x-2"
              >
                {isSubmittingRecord ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin text-white" />
                    <span>Translating Record into Patient Language...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    <span>Approve & Auto-Translate Receipt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: REQUESTS */}
        {activeTab === 'REQUESTS' && (
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Patient Consultation Requests</h3>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">👨‍🌾</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Ravi Kumar</h4>
                  <p className="text-xs text-teal-700 font-semibold">Native Language: Hindi / Tamil / Native • Complaint: Skin itching</p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('ACTIVE_CONSULT')}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs shadow-xs"
              >
                Accept Consultation
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

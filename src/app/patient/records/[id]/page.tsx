'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { AudioPlayer } from '@/components/AudioPlayer';
import { useAuth } from '@/context/AuthContext';
import { ConsultationRecord, Consultation, Medicine } from '@/lib/types';
import { MOCK_RECORDS, MOCK_CONSULTATIONS } from '@/lib/store';
import { getLanguage, getUIText, getDoctorNameText, getSpecializationText, getPdfText, getFormText } from '@/lib/languages';
import { LanguageAgent } from '@/lib/agents/languageAgent';
import {
  Download,
  Stethoscope,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function ConsultationRecordPage() {
  const params = useParams();
  const recordId = (params.id as string) || 'rec-1';
  const { currentLanguage, setLanguage, user, patientProfile } = useAuth();

  const patientLang = currentLanguage || 'hi';
  const langObj = getLanguage(patientLang);

  const [record, setRecord] = useState<ConsultationRecord | null>(MOCK_RECORDS[0]);
  const [consultation, setConsultation] = useState<Consultation | null>(MOCK_CONSULTATIONS[0]);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Dynamic Translated State for Patient's Active Selected Language
  const [liveAssessment, setLiveAssessment] = useState<string>('');
  const [liveTreatment, setLiveTreatment] = useState<string>('');
  const [liveInstructions, setLiveInstructions] = useState<string>('');
  const [liveMedicines, setLiveMedicines] = useState<Medicine[]>([]);

  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger celebration confetti
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

    const fetchAndTranslateRecord = async () => {
      try {
        const res = await fetch(`/api/records/${recordId}`);
        const data = await res.json();
        const activeRec: ConsultationRecord = (data.success && data.record) ? data.record : MOCK_RECORDS[0];

        setRecord(activeRec);
        if (data.consultation) setConsultation(data.consultation);

        // Check if pre-translated for patient's language
        const preTrans = activeRec.translatedRecords?.[patientLang];
        if (preTrans) {
          setLiveAssessment(preTrans.doctorAssessment);
          setLiveTreatment(preTrans.treatment);
          setLiveInstructions(preTrans.instructions);
          setLiveMedicines(preTrans.medicines);
        } else {
          // Perform instant real-time translation into patient's language
          const assRes = await LanguageAgent.translate(activeRec.doctorAssessment, 'en', patientLang);
          const trtRes = await LanguageAgent.translate(activeRec.treatment, 'en', patientLang);
          const insRes = await LanguageAgent.translate(activeRec.instructions, 'en', patientLang);

          const transMeds = await Promise.all(
            activeRec.medicines.map(async (m) => {
              const dosageRes = await LanguageAgent.translate(m.dosage, 'en', patientLang);
              const freqRes = await LanguageAgent.translate(m.frequency, 'en', patientLang);
              const instrRes = m.instructions ? await LanguageAgent.translate(m.instructions, 'en', patientLang) : undefined;
              return {
                name: m.name,
                dosage: dosageRes.translatedText,
                frequency: freqRes.translatedText,
                duration: m.duration,
                instructions: instrRes?.translatedText,
              };
            })
          );

          setLiveAssessment(assRes.translatedText);
          setLiveTreatment(trtRes.translatedText);
          setLiveInstructions(insRes.translatedText);
          setLiveMedicines(transMeds);
        }
      } catch (e) {
        console.error(e);
      }
    };

    fetchAndTranslateRecord();
  }, [recordId, patientLang]);

  // Download PDF Handler capturing full translated HTML card
  const handleDownloadPDF = async () => {
    if (!printRef.current) return;
    setIsGeneratingPdf(true);

    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`MediMentor_Medical_Receipt_${langObj.code}_${recordId}.pdf`);
    } catch (e) {
      console.error('PDF Generation Error:', e);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const patientName = user?.name || 'Ravi Kumar';
  const patientAgeNum = patientProfile?.age || 38;
  const docName = getDoctorNameText('Dr. Priya Sharma', patientLang);
  const docSpec = getSpecializationText('Dermatologist', patientLang);

  const displayedAssessment = liveAssessment || record?.doctorAssessment || 'Mild Contact Dermatitis';
  const displayedTreatment = liveTreatment || record?.treatment || 'Topical lotion and antihistamines';
  const displayedMedicines = liveMedicines.length > 0 ? liveMedicines : (record?.medicines || []);
  const displayedInstructions = liveInstructions || record?.instructions || 'Keep area clean and dry';

  const readAloudText = `${langObj.nativeName}: ${getPdfText('certTitle', patientLang)}. Doctor ${docName}. Assessment: ${displayedAssessment}. Treatment: ${displayedTreatment}. Instructions: ${displayedInstructions}.`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20">
      <Navbar currentLang={patientLang} onLanguageChange={setLanguage} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Header Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <Link
            href="/patient/dashboard"
            className="inline-flex items-center space-x-2 text-xs font-bold text-teal-700 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard ({langObj.nativeName})</span>
          </Link>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <AudioPlayer
              text={readAloudText}
              langCode={patientLang}
              label={`🔊 Listen (${langObj.nativeName})`}
              size="md"
            />

            <button
              onClick={handleDownloadPDF}
              disabled={isGeneratingPdf}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center space-x-2 disabled:opacity-50"
            >
              {isGeneratingPdf ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-white" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-white" />
                  <span>{getUIText('downloadPdf', patientLang)}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* PRINTABLE / DOWNLOADABLE MEDICAL RECEIPT CARD IN PATIENT'S LANGUAGE */}
        <div
          ref={printRef}
          className="bg-white border-2 border-teal-500/40 rounded-3xl p-8 sm:p-10 shadow-xl space-y-8 text-slate-900 relative overflow-hidden"
        >
          {/* Watermark Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
            <Stethoscope className="w-[400px] h-[400px] text-teal-600" />
          </div>

          {/* Document Header in Patient's Language */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-slate-200 gap-4">
            <div>
              <div className="flex items-center space-x-2 text-teal-700 font-black text-sm uppercase tracking-widest mb-1">
                <Stethoscope className="w-5 h-5 text-teal-600" />
                <span>MEDIMENTOR TELEHEALTH PLATFORM • {langObj.nativeName}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {getPdfText('certTitle', patientLang)}
              </h1>
              <p className="text-xs text-slate-600 font-extrabold mt-1">
                {getPdfText('certSub', patientLang)} ({langObj.flag} {langObj.nativeName})
              </p>
            </div>

            <div className="text-right sm:text-right">
              <span className="inline-flex items-center space-x-1 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{getPdfText('doctorApprovedStamp', patientLang)}</span>
              </span>
              <p className="text-xs text-slate-500 mt-1.5 font-mono font-bold">Receipt ID: {recordId}</p>
              <p className="text-xs text-slate-500 font-mono">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Demographics in Patient's Selected Language with AGE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 font-bold uppercase tracking-wider block mb-1">
                {getPdfText('patientDetailsHead', patientLang)}
              </span>
              <p className="text-sm font-extrabold text-slate-900">{patientName}</p>
              <p className="text-teal-900 font-extrabold mt-0.5">
                {getFormText('ageText', patientLang)}: {patientAgeNum} {getFormText('yearsOld', patientLang)}
              </p>
              <p className="text-slate-700 font-medium">Location: {patientProfile?.location || 'Sitapur, UP'}</p>
              <p className="text-teal-800 font-extrabold mt-1">
                Language: {langObj.flag} {langObj.nativeName} ({langObj.name})
              </p>
            </div>

            <div>
              <span className="text-slate-500 font-bold uppercase tracking-wider block mb-1">
                {getPdfText('doctorDetailsHead', patientLang)}
              </span>
              <p className="text-sm font-extrabold text-slate-900">{docName}</p>
              <p className="text-slate-700 font-bold">{docSpec}</p>
              <p className="text-slate-500">License: MCI-84920 • Apollo Speciality Hospital</p>
            </div>
          </div>

          {/* Clinical Assessment Section in Patient's Language */}
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-teal-50/80 border border-teal-200 space-y-2">
              <span className="text-xs font-black text-teal-900 uppercase tracking-wider">
                {getPdfText('secDiagnosis', patientLang)}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">{displayedAssessment}</h3>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider">
                {getPdfText('secTreatment', patientLang)}
              </span>
              <p className="text-sm font-extrabold text-slate-900 leading-relaxed">{displayedTreatment}</p>
            </div>
          </div>

          {/* Prescribed Medications Table in Patient's Language */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
              <span>{getPdfText('secMedicines', patientLang)}</span>
            </h4>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-slate-100 text-teal-900 font-black uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Medicine Name</th>
                    <th className="p-3.5">Dosage</th>
                    <th className="p-3.5">Frequency</th>
                    <th className="p-3.5">Duration</th>
                    <th className="p-3.5">Instructions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {displayedMedicines.map((m, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3.5 font-extrabold text-slate-900">{m.name}</td>
                      <td className="p-3.5 text-teal-800 font-bold">{m.dosage}</td>
                      <td className="p-3.5">{m.frequency}</td>
                      <td className="p-3.5">{m.duration}</td>
                      <td className="p-3.5 text-slate-600 italic">{m.instructions || 'As advised'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Special Instructions & Follow-up in Patient's Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="font-extrabold text-slate-700 block mb-1">
                {getPdfText('secInstructions', patientLang)}:
              </span>
              <p className="text-slate-800 font-semibold leading-relaxed">{displayedInstructions}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="font-extrabold text-slate-700 block mb-1">
                  {getPdfText('followUpDate', patientLang)}:
                </span>
                <p className="text-base font-extrabold text-teal-700 flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{record?.followUpDate || '2026-08-27'}</span>
                </p>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 font-medium">Return immediately if symptoms worsen or fever develops.</p>
            </div>
          </div>

          {/* Footer Verification Stamp */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>{getPdfText('digitalSignature', patientLang)} • {docName}</span>
            </div>

            <div className="text-right">
              <p className="font-mono text-[10px] text-slate-500 font-bold">Digital Stamp: MM-VERIFIED-2026-OK</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

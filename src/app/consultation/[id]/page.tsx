'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { AudioPlayer } from '@/components/AudioPlayer';
import { useAuth } from '@/context/AuthContext';
import { Message, MedicalImage, Consultation } from '@/lib/types';
import { MOCK_MESSAGES, MOCK_MEDICAL_IMAGES, MOCK_CONSULTATIONS } from '@/lib/store';
import { getLanguage, SUPPORTED_LANGUAGES } from '@/lib/languages';
import { LanguageAgent } from '@/lib/agents/languageAgent';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Send,
  Image as ImageIcon,
  Globe,
  Sparkles,
  Stethoscope,
  ShieldAlert,
  UserCheck,
  CheckCircle2,
  FileCheck,
} from 'lucide-react';

export default function ConsultationRoomPage() {
  const params = useParams();
  const consultationId = (params.id as string) || 'consult-demo-1';
  const { currentLanguage, setLanguage } = useAuth();

  const patientLang = currentLanguage || 'hi';
  const doctorLang = 'en';

  const [viewRole, setViewRole] = useState<'PATIENT' | 'DOCTOR'>('PATIENT');
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [images, setImages] = useState<MedicalImage[]>(MOCK_MEDICAL_IMAGES);
  const [consultation, setConsultation] = useState<Consultation | null>(MOCK_CONSULTATIONS[0]);

  // Real-time Controls
  const [textInput, setTextInput] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isVideoActive, setIsVideoActive] = useState(true);
  const [liveCaption, setLiveCaption] = useState<string | null>(null);

  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isDoctorTyping, setIsDoctorTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activePatientLangObj = getLanguage(patientLang);
  const activeDoctorLangObj = getLanguage(doctorLang);

  // Fetch consultation messages & details
  const fetchConsultationData = async () => {
    try {
      const res = await fetch(`/api/consultations/${consultationId}`);
      const data = await res.json();
      if (data.success && data.messages) {
        setMessages(data.messages);
        setConsultation(data.consultation);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchConsultationData();
  }, [consultationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Doctor Auto-Reply Simulation in Patient's Language
  const triggerDoctorAutoResponse = async (patientMsg: string) => {
    setIsDoctorTyping(true);

    setTimeout(async () => {
      // Craft doctor response based on patient concern
      let doctorEnglishReply = 'Hello! I have reviewed your concern. Please take rest, stay hydrated, and follow the prescribed dosage instructions.';

      const lower = patientMsg.toLowerCase();
      if (lower.includes('கால்') || lower.includes('leg') || lower.includes('knee') || lower.includes('दर्द') || lower.includes('pain')) {
        doctorEnglishReply = 'Hello! I have examined your leg pain concern. Please avoid heavy walking, elevate your leg while resting, apply a warm compress, and take the prescribed pain-relief lotion. Are you having any fever?';
      } else if (lower.includes('தோல்') || lower.includes('skin') || lower.includes('itching') || lower.includes('rash')) {
        doctorEnglishReply = 'Hello! I see the skin rash symptom. Please apply the Calamine lotion twice daily, do not scratch the area, and keep it clean and dry.';
      }

      // Translate doctor's reply into patient's native language
      const transRes = await LanguageAgent.translate(doctorEnglishReply, 'en', patientLang);

      try {
        const res = await fetch('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            consultationId,
            senderId: 'user-priya', // Dr. Priya Sharma
            content: doctorEnglishReply,
            senderLanguage: 'en',
            receiverLanguage: patientLang,
            messageType: 'TEXT',
          }),
        });
        const data = await res.json();
        if (data.success) {
          setMessages((prev) => [...prev, data.message]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsDoctorTyping(false);
      }
    }, 1800);
  };

  // Send message handler supporting ALL languages dynamically
  const handleSendMessage = async (
    customText?: string,
    msgType: 'TEXT' | 'VOICE' | 'IMAGE' = 'TEXT',
    mediaUrl?: string
  ) => {
    const textToSend = customText || textInput;
    if (!textToSend && !mediaUrl) return;

    const senderId = viewRole === 'PATIENT' ? 'user-ravi' : 'user-priya';
    const senderLanguage = viewRole === 'PATIENT' ? patientLang : doctorLang;
    const receiverLanguage = viewRole === 'PATIENT' ? doctorLang : patientLang;

    // Show live subtitle caption on video room
    if (isVideoActive) {
      const recLangObj = getLanguage(receiverLanguage);
      setLiveCaption(`[AI Subtitle in ${recLangObj.name} (${recLangObj.nativeName})]: "${textToSend}"`);
      setTimeout(() => setLiveCaption(null), 5000);
    }

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId,
          senderId,
          content: textToSend,
          senderLanguage,
          receiverLanguage,
          messageType: msgType,
          mediaUrl,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [...prev, data.message]);
        if (!customText) setTextInput('');

        // Trigger AI Doctor Auto-Reply when Patient speaks
        if (viewRole === 'PATIENT') {
          triggerDoctorAutoResponse(textToSend);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Voice message recorder simulator
  const handleVoiceRecord = () => {
    if (isRecordingVoice) {
      setIsRecordingVoice(false);
    } else {
      setIsRecordingVoice(true);
      setTimeout(() => {
        setIsRecordingVoice(false);
        if (viewRole === 'PATIENT') {
          const voiceMsg = patientLang === 'ta' ? 'எனக்கு மூன்று நாட்களாக கால் வலி உள்ளது.' : 'मुझे तीन दिन से पैर दर्द है।';
          handleSendMessage(voiceMsg, 'VOICE');
        } else {
          handleSendMessage('Please show me the affected area and tell me if you have a fever.', 'VOICE');
        }
      }, 3000);
    }
  };

  // Medical image upload simulator
  const handleImageUpload = async () => {
    setIsUploadingImage(true);
    try {
      const res = await fetch('/api/uploads/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: 'patient-1',
          consultationId,
          caption: 'Skin rash photo uploaded by patient',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setImages((prev) => [...prev, data.image]);
        handleSendMessage('I have uploaded a photo of the affected area.', 'IMAGE', data.image.fileUrl);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsUploadingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">
      <Navbar currentLang={patientLang} onLanguageChange={setLanguage} />

      {/* Top Banner: Multilingual Consultation Room Controls */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-bold text-slate-900 text-sm">
              Live Telehealth Consultation Room • 12 Languages Active
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-bold border border-teal-200">
              {activePatientLangObj.flag} Patient: {activePatientLangObj.nativeName} ({activePatientLangObj.name})
            </span>
          </div>

          {/* Toggle View Role for Demo */}
          <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-600 px-2">Role View:</span>
            <button
              onClick={() => setViewRole('PATIENT')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                viewRole === 'PATIENT' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              👨‍🌾 Patient Mode ({activePatientLangObj.nativeName})
            </button>
            <button
              onClick={() => setViewRole('DOCTOR')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                viewRole === 'DOCTOR' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              🩺 Doctor Mode ({activeDoctorLangObj.name})
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Video Stream (Left 7 Cols) + Real-Time Translated Chat Stream (Right 5 Cols) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Video Room & Media Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden relative flex flex-col justify-between h-[480px]">
            {/* Top Video Header */}
            <div className="p-4 bg-slate-900/80 backdrop-blur-md flex items-center justify-between text-white z-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold">
                  🩺
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Dr. Priya Sharma (Dermatologist)</h3>
                  <p className="text-[11px] text-teal-300">Live Video Consultation • MCI-84920</p>
                </div>
              </div>

              <div className="px-3 py-1 rounded-full bg-slate-800 text-emerald-400 font-mono text-xs font-bold border border-slate-700">
                REC • LIVE 04:12
              </div>
            </div>

            {/* Video Viewport Area */}
            <div className="relative flex-1 bg-slate-950 flex items-center justify-center overflow-hidden">
              {isVideoActive ? (
                <div className="relative w-full h-full">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
                    alt="Doctor Video"
                    className="w-full h-full object-cover"
                  />

                  {/* Patient Self Video Picture-in-Picture */}
                  <div className="absolute top-4 right-4 w-28 h-36 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
                      alt="Patient"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-slate-900/80 text-[10px] font-bold text-white">
                      You ({activePatientLangObj.nativeName})
                    </div>
                  </div>

                  {/* Live Translated Subtitles Overlay */}
                  {liveCaption && (
                    <div className="absolute bottom-4 left-4 right-36 bg-slate-900/90 border border-teal-400 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl animate-fade-in">
                      <div className="flex items-center space-x-2 text-[11px] font-bold text-teal-300 mb-0.5">
                        <Globe className="w-3.5 h-3.5 animate-spin text-teal-400" />
                        <span>AI Live Subtitles ({viewRole === 'PATIENT' ? activePatientLangObj.nativeName : activeDoctorLangObj.name})</span>
                      </div>
                      <p className="text-sm font-semibold text-white tracking-wide">{liveCaption}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-slate-400">
                  <VideoOff className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-xs">Camera is turned off</p>
                </div>
              )}
            </div>

            {/* Video Controls Bar */}
            <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-center space-x-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-3 rounded-full transition-all ${
                  isMuted ? 'bg-rose-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsCameraOn(!isCameraOn)}
                className={`p-3 rounded-full transition-all ${
                  !isCameraOn ? 'bg-rose-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="Toggle Camera"
              >
                {isCameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                onClick={handleImageUpload}
                disabled={isUploadingImage}
                className="px-4 py-2.5 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold flex items-center space-x-1.5 border border-teal-200"
              >
                <ImageIcon className="w-4 h-4 text-teal-600" />
                <span>{isUploadingImage ? 'Uploading...' : '📷 Share Medical Photo'}</span>
              </button>

              <button
                onClick={() => setIsVideoActive(!isVideoActive)}
                className="p-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30"
                title="End Call"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Uploaded Symptom Images Panel */}
          {images.length > 0 && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                  <ImageIcon className="w-5 h-5 text-teal-600" />
                  <span>Uploaded Symptom Images ({images.length})</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {images.map((img) => (
                  <div key={img.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                    <img src={img.fileUrl} alt="Uploaded Symptom" className="w-full h-40 object-cover rounded-xl border border-slate-200" />
                    <p className="text-xs font-bold text-slate-900">{img.caption}</p>
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-200 text-[11px] text-teal-800 font-medium">
                      <strong>AI Visual Note:</strong> {img.aiNotes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Real-Time Dual Translated Chat Stream (5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-[700px] rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-teal-600 animate-spin" />
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Multilingual Real-Time Chat</h3>
                <p className="text-[10px] text-slate-500 font-medium">
                  {viewRole === 'PATIENT'
                    ? `Patient Language: ${activePatientLangObj.flag} ${activePatientLangObj.nativeName}`
                    : `Doctor Language: ${activeDoctorLangObj.flag} ${activeDoctorLangObj.name}`}
                </p>
              </div>
            </div>

            <Link
              href="/doctor/dashboard"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center space-x-1 shadow-xs"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Rx Form</span>
            </Link>
          </div>

          {/* Messages Stream Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg) => {
              const isPatientSender = msg.senderId === 'user-ravi';
              const isCurrentViewUser = (viewRole === 'PATIENT' && isPatientSender) || (viewRole === 'DOCTOR' && !isPatientSender);

              const senderLangObj = getLanguage(msg.originalLanguage);
              const targetLangCode = viewRole === 'PATIENT' ? patientLang : doctorLang;
              const targetLangObj = getLanguage(targetLangCode);

              // Determine text to read aloud for current viewer
              const textToSpeak = viewRole === 'PATIENT'
                ? (isPatientSender ? msg.originalContent : (msg.translatedContent || msg.originalContent))
                : (!isPatientSender ? msg.originalContent : (msg.translatedContent || msg.originalContent));

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isCurrentViewUser ? 'items-end' : 'items-start'} max-w-[90%] ${
                    isCurrentViewUser ? 'ml-auto' : 'mr-auto'
                  }`}
                >
                  <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-500 font-medium">
                    <span className="font-bold text-slate-900">
                      {isPatientSender ? '👨‍🌾 Patient' : '🩺 Doctor'}
                    </span>
                    <span>•</span>
                    <span className="uppercase text-teal-800 font-bold">{senderLangObj.nativeName} ({senderLangObj.name})</span>
                  </div>

                  <div
                    className={`p-4 rounded-2xl space-y-2 shadow-xs ${
                      isCurrentViewUser
                        ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-tr-none'
                        : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
                    }`}
                  >
                    {/* Message Content */}
                    <div>
                      <span className={`text-[10px] uppercase font-bold block ${isCurrentViewUser ? 'text-teal-100' : 'text-slate-500'}`}>
                        Sent in {senderLangObj.nativeName}:
                      </span>
                      <p className="text-sm font-semibold">{msg.originalContent}</p>
                    </div>

                    {/* Auto Translated Content into Target Language */}
                    {msg.translatedContent && (
                      <div className={`pt-2 border-t ${isCurrentViewUser ? 'border-white/20' : 'border-slate-100'}`}>
                        <span className={`text-[10px] uppercase font-bold flex items-center space-x-1 ${isCurrentViewUser ? 'text-teal-200' : 'text-teal-700'}`}>
                          <Globe className="w-3 h-3 inline" />
                          <span>AI Translation ({targetLangObj.nativeName}):</span>
                        </span>
                        <p className={`text-sm font-bold italic ${isCurrentViewUser ? 'text-teal-50' : 'text-slate-800'}`}>
                          {msg.translatedContent}
                        </p>
                      </div>
                    )}

                    {/* Image Attachment inside Message */}
                    {msg.mediaUrl && (
                      <img src={msg.mediaUrl} alt="Attached symptom" className="w-full h-32 object-cover rounded-xl border border-slate-200 mt-2" />
                    )}

                    {/* Audio Synthesis Read Aloud in Target Language */}
                    <div className="pt-1 flex items-center justify-between text-[11px]">
                      <AudioPlayer
                        text={textToSpeak}
                        langCode={targetLangCode}
                        size="sm"
                        label={`🔊 Listen (${targetLangObj.nativeName})`}
                      />
                      <span className={`text-[10px] ${isCurrentViewUser ? 'text-white/80' : 'text-slate-400'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Doctor Typing Indicator */}
            {isDoctorTyping && (
              <div className="flex flex-col items-start max-w-[80%] mr-auto animate-pulse">
                <div className="p-3 rounded-2xl bg-white border border-teal-300 text-teal-800 text-xs font-bold flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-teal-600 animate-spin" />
                  <span>🩺 Dr. Priya Sharma is replying in {activePatientLangObj.nativeName}...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Controls */}
          <div className="p-4 bg-white border-t border-slate-200 space-y-3">
            <div className="flex items-center space-x-2">
              {/* Mic Record Button */}
              <button
                onClick={handleVoiceRecord}
                className={`p-3 rounded-xl transition-all ${
                  isRecordingVoice ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-100 hover:bg-slate-200 text-teal-700 border border-slate-200'
                }`}
                title="Speak voice message"
              >
                <Mic className="w-5 h-5" />
              </button>

              {/* Text Input */}
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={
                  viewRole === 'PATIENT'
                    ? `Type message in ${activePatientLangObj.nativeName}...`
                    : `Type message in ${activeDoctorLangObj.name}...`
                }
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
              />

              {/* Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!textInput}
                className="p-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white shadow-md transition-all disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium px-1">
              <span>Press Enter to Send</span>
              <span className="text-teal-700 font-bold">
                Auto-Translating into {viewRole === 'PATIENT' ? activePatientLangObj.nativeName : activeDoctorLangObj.name}
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

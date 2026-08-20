'use client';

import React, { useState } from 'react';
import { Volume2, Pause } from 'lucide-react';
import { getLanguage } from '@/lib/languages';

interface AudioPlayerProps {
  text: string;
  langCode?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  text,
  langCode = 'en',
  label = 'Listen',
  size = 'md',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = () => {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser environment.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel(); // Reset previous utterances

    const utterance = new SpeechSynthesisUtterance(text);
    const langObj = getLanguage(langCode);
    utterance.lang = langObj.speechCode || 'en-US';
    utterance.rate = 0.9; // Slightly slower for low-literacy clarity

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      onClick={handleSpeak}
      type="button"
      className={`inline-flex items-center space-x-2 rounded-lg transition-all border font-semibold ${
        isPlaying
          ? 'bg-teal-600 text-white border-teal-500 shadow-md shadow-teal-500/20 animate-pulse'
          : 'bg-white hover:bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-300 shadow-xs'
      } ${
        size === 'sm'
          ? 'px-2.5 py-1 text-xs'
          : size === 'lg'
          ? 'px-5 py-3 text-base font-bold rounded-xl'
          : 'px-3.5 py-1.5 text-sm'
      }`}
      title="Listen to audio translation"
    >
      {isPlaying ? (
        <>
          <Pause className="w-4 h-4 text-white animate-spin" />
          <span>Playing...</span>
          <span className="flex space-x-0.5 items-center">
            <span className="w-1 h-3 bg-white rounded-full animate-bounce"></span>
            <span className="w-1 h-4 bg-white rounded-full animate-bounce delay-75"></span>
            <span className="w-1 h-2 bg-white rounded-full animate-bounce delay-150"></span>
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-teal-600" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

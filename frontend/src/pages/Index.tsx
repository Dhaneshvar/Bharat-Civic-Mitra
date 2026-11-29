import React, { useState } from 'react';
import { FileText, Home, Navigation, ShieldAlert } from 'lucide-react';
import HomePage from '@/components/HomePage';
import LogoMark, { Wordmark } from '@/components/LogoMark';
import JourneyView from '@/components/JourneyView';
import CivicDashboard from '@/components/CivicDashboard';
import VoiceFormAssistant from '@/components/VoiceFormAssistant';
import '../App.css';

type TabType = 'home' | 'journey' | 'civic' | 'forms';

const TABS = [
  { id: 'home' as const, icon: Home, label: 'Home' },
  { id: 'journey' as const, icon: Navigation, label: 'Civic AI' },
  { id: 'civic' as const, icon: ShieldAlert, label: 'Civic Plus' },
  { id: 'forms' as const, icon: FileText, label: 'Voice Forms' },
];

export default function Index() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  return (
    <div className="h-[100dvh] flex flex-col relative overflow-hidden bg-gradient-to-br from-[#0b1110] via-[#102b28] to-[#18131d] text-[#fff8e8]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-emerald-700 rounded-full blur-3xl opacity-25 animate-blob" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-fuchsia-500 rounded-full blur-3xl opacity-15 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-amber-500 rounded-full blur-3xl opacity-10 animate-blob animation-delay-4000" />
      </div>

      <header className="relative z-20 shrink-0 backdrop-blur-xl bg-[#0b1110]/80 border-b border-[#f5d7a1]/15 px-4 py-3">
        <button onClick={() => setActiveTab('home')} className="max-w-6xl mx-auto flex items-center gap-3 text-left">
          <LogoMark size={38} className="drop-shadow-[0_4px_10px_rgba(37,99,235,0.45)]" />
          <div>
            <h1 className="text-base leading-tight font-bold">Bharat Civic Mitra <span className="text-[#d8b4fe] font-semibold">Civic Plus</span></h1>
            <p className="text-xs text-[#f5d7a1]/65 leading-tight">Voice-first civic reporting for India · Wispr Flow track</p>
          </div>
        </button>
      </header>

      <main className="relative z-10 flex-1 min-h-0">
        {activeTab === 'home' && (
          <HomePage onLaunch={() => setActiveTab('journey')} onItinerary={() => setActiveTab('civic')} />
        )}
        {activeTab === 'civic' && <div className="h-full"><CivicDashboard /></div>}
        {activeTab === 'journey' && <div className="absolute inset-0"><JourneyView /></div>}
        {activeTab === 'forms' && <div className="h-full"><VoiceFormAssistant /></div>}
      </main>

      <nav className="relative z-20 shrink-0 backdrop-blur-xl bg-[#0b1110]/85 border-t border-[#f5d7a1]/15 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-xl mx-auto grid grid-cols-4 gap-1 px-2 py-2">
          {TABS.map(({ id, icon: Icon, label }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center py-2 rounded-xl transition-colors ${
                  active ? 'bg-[#d8b4fe]/15 text-[#f2d6ff]' : 'text-[#f5d7a1]/55 hover:text-[#fff8e8] hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="text-xs font-semibold">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

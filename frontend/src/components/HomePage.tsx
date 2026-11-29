import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Mic, MapPinned, Route, ListChecks, Sparkles, ArrowRight, Search, Brain, Navigation } from 'lucide-react';
import FluidOrb from '@/components/ui/fluid-orb';
import LogoMark, { Wordmark } from '@/components/LogoMark';

interface Props {
  onLaunch: () => void;
  onItinerary: () => void;
}

const FEATURES = [
  {
    icon: Mic,
    title: 'Voice-first civic reporting',
    text: 'Speak naturally in Kannada, Hindi, English or mixed language. The app turns your words into a confirmed civic report.',
  },
  {
    icon: Search,
    title: 'Speak in your own language',
    text: 'Wispr Flow is designed for natural speech, corrections and mixed-language input. LookAte keeps the transcript visible before sending.',
  },
  {
    icon: Camera,
    title: 'Voice plus evidence',
    text: 'Add one or more photos. AI compares what you said with what the image shows before preparing the report.',
  },
  {
    icon: MapPinned,
    title: 'Location without typing',
    text: 'GPS captures the report location, while a map pin lets you correct it. The app resolves area, city, state and pincode.',
  },
  {
    icon: Route,
    title: 'Confirm before sending',
    text: 'The assistant reads back the issue, risk, confidence and department. Nothing is submitted until the citizen confirms.',
  },
  {
    icon: ListChecks,
    title: 'Civic incident dashboard',
    text: 'After confirmation, citizens receive an incident number, WhatsApp update and a map-based progress view.',
  },
];

const STEPS = [
  { icon: Mic, title: 'Speak', text: 'Describe the problem naturally in your language.' },
  { icon: Brain, title: 'Verify', text: 'AI checks the words, photo, risk and location.' },
  { icon: Navigation, title: 'Confirm', text: 'Review the report, send it and track the response.' },
];

const VOICE_LANGUAGES = [
  ['हिंदी', 'गड्ढा रिपोर्ट करें'], ['ಕನ್ನಡ', 'ಗುಂಡಿ ವರದಿ ಮಾಡಿ'],
  ['தமிழ்', 'சாலையைப் புகாரளிக்கவும்'], ['తెలుగు', 'గుంతను నివేదించండి'],
  ['বাংলা', 'রাস্তার সমস্যা জানান'], ['मराठी', 'खड्डा नोंदवा'],
  ['മലയാളം', 'റോഡ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്യൂ'], ['English', 'Report a civic issue'],
] as const;

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

export default function HomePage({ onLaunch, onItinerary }: Props) {
  const [voiceLanguage, setVoiceLanguage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setVoiceLanguage((current) => (current + 1) % VOICE_LANGUAGES.length), 2600);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="h-full overflow-y-auto scroll-smooth">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 pt-10 pb-16 md:pt-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-5">
            <LogoMark size={60} className="drop-shadow-[0_8px_24px_rgba(37,99,235,0.55)]" />
            <div className="flex items-baseline gap-2"><span className="text-3xl font-bold text-[#fff8e8]">Bharat Civic Mitra</span><span className="text-xl md:text-2xl font-semibold text-[#d8b4fe]">Civic Plus</span></div>
          </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#d8b4fe]/10 border border-[#d8b4fe]/30 px-3 py-1 text-xs font-medium text-[#f2d6ff]">
            <Sparkles className="w-3.5 h-3.5" /> India Runs on Voice · Civic services track
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Report a problem.
            <span className="block bg-gradient-to-r from-[#f5c36b] via-[#f0a35b] to-[#d8b4fe] bg-clip-text text-transparent">
              Speak. Report. Follow up.
            </span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-blue-100/80 max-w-xl">
            Bharat Civic Mitra helps people across India report civic problems by speaking. Wispr Flow brings natural voice input; our AI verifies the evidence, finds the right authority and creates a trackable report.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={onLaunch}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#f5c36b] to-[#e58f5b] font-semibold text-[#17110b] shadow-lg shadow-amber-900/30 hover:scale-[1.03] transition-all"
            >
              Open Civic AI
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#how" className="inline-flex items-center px-6 py-3.5 rounded-full bg-white/5 border border-[#f5d7a1]/20 font-semibold text-[#fff8e8] hover:bg-white/10 transition-colors">
              How it works
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center py-12 mt-6 md:mt-0 md:py-6"
        >
          <div className="absolute w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative flex items-center justify-center">
            <FluidOrb size={260} color="#d8b4fe" className="relative shadow-[0_0_90px_rgba(216,180,254,0.35)]" />
            <div className="absolute flex items-end gap-1 h-24 pointer-events-none" aria-hidden="true">
              {[18, 34, 52, 76, 44, 28, 60, 38, 22].map((height, index) => <motion.span key={index} animate={{ height: [`${height * 0.35}px`, `${height}px`, `${height * 0.5}px`, `${height}px`] }} transition={{ duration: 1.05 + index * 0.07, repeat: Infinity, ease: 'easeInOut', delay: index * 0.05 }} className="w-1.5 rounded-full bg-[#f5c36b]/80" />)}
            </div>
            <div className="absolute w-24 h-24 rounded-full bg-[#111817]/75 border border-[#f5d7a1]/50 flex items-center justify-center shadow-[0_0_30px_rgba(245,195,107,0.28)]">
              <Mic className="w-11 h-11 text-[#f5c36b]" />
              <span className="absolute -inset-3 rounded-full border border-[#d8b4fe]/50 animate-ping opacity-30" />
            </div>
            <div className="absolute inset-[-112px] pointer-events-none" aria-label="Multilingual voice examples">
              {[
                ['हिंदी', 'गड्ढा रिपोर्ट करें'],
                ['ಕನ್ನಡ', 'ಗುಂಡಿ ವರದಿ ಮಾಡಿ'],
                ['தமிழ்', 'சாலையைப் புகாரளிக்கவும்'],
                ['తెలుగు', 'గుంతను నివేదించండి'],
                ['বাংলা', 'রাস্তার সমস্যা জানান'],
                ['मराठी', 'खड्डा नोंदवा'],
                ['മലയാളം', 'റോഡ് പ്രശ്നം റിപ്പോർട്ട് ചെയ്യൂ'],
                ['English', 'Report a civic issue'],
              ].map(([language, phrase], index) => null)}
              <AnimatePresence mode="wait">
                <motion.span key={voiceLanguage} initial={{ opacity: 0, scale: 0.8, x: 0, y: -116 }} animate={{ opacity: [0, 1, 1, 1, 0], scale: [0.8, 1, 1, 1, 0.8], x: [0, 82, 116, 82, 0, -82, -116, -82, 0], y: [-116, -82, 0, 82, 116, 82, 0, -82, -116] }} exit={{ opacity: 0 }} transition={{ duration: 2.55, ease: 'linear' }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#f5d7a1]/35 bg-[#111817]/95 px-4 py-2 text-xs text-[#fff8e8] shadow-[0_8px_30px_rgba(0,0,0,.3)]"><span className="text-[#f5c36b]">{VOICE_LANGUAGES[voiceLanguage][0]}</span><span className="mx-1.5 text-[#d6cbb8]/60">·</span>{VOICE_LANGUAGES[voiceLanguage][1]}</motion.span>
              </AnimatePresence>
            </div>
          </div>
          {['“Report this pothole”', '“Is this road flooded?”', '“Garbage is overflowing here”'].map((t, i) => (
            <motion.span
              key={t}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
              className={`hidden text-xs md:text-sm px-3 py-1.5 rounded-full bg-[#111817]/85 backdrop-blur border border-[#f5d7a1]/20 text-[#fff8e8] ${
                ['top-2 left-0', 'top-1/2 -right-2 md:-right-6', 'bottom-2 left-4'][i]
              }`}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-5 pb-16">
        <motion.h2 {...fade} className="text-2xl md:text-3xl font-bold text-center">Civic reporting without the form</motion.h2>
        <p className="text-center text-blue-200/70 mt-2 mb-8">Speak naturally, confirm the details and know what happens next.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              {...fade}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl bg-[#fff8e8]/5 border border-[#f5d7a1]/15 backdrop-blur-lg p-5 hover:bg-[#fff8e8]/10 hover:border-[#d8b4fe]/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f5c36b] to-[#d8b4fe] flex items-center justify-center shadow-lg shadow-amber-900/20">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="mt-4 font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-blue-100/70 leading-relaxed">{text}</p>
            </motion.div>
          ))}
          <motion.button
            {...fade}
            onClick={onItinerary}
            className="rounded-2xl border border-dashed border-[#d8b4fe]/45 p-5 text-left text-[#f2d6ff] hover:bg-[#d8b4fe]/10 transition-colors flex flex-col justify-center"
          >
            <span className="font-semibold">Open Civic Plus dashboard</span>
            <span className="text-sm text-blue-100/70 mt-1 flex items-center gap-1">View live incidents <ArrowRight className="w-4 h-4" /></span>
          </motion.button>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-5xl mx-auto px-5 pb-16 scroll-mt-4">
        <motion.h2 {...fade} className="text-2xl md:text-3xl font-bold text-center mb-8">How it works</motion.h2>
        <div className="grid md:grid-cols-3 gap-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <motion.div key={title} {...fade} transition={{ duration: 0.5, delay: i * 0.1 }} className="relative rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-blue-600 text-sm font-bold flex items-center justify-center border-2 border-slate-950">{i + 1}</span>
              <Icon className="w-8 h-8 text-cyan-300 mx-auto" />
              <h3 className="mt-3 font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-blue-100/70">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech + CTA */}
      <section className="max-w-4xl mx-auto px-5 pb-20 text-center">
        <p className="text-xs uppercase tracking-widest text-blue-200/50">Powered by</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {['Wispr Flow voice-first input', 'Azure OpenAI vision and reasoning', 'OpenStreetMap + GPS', 'React + Flask + Twilio'].map(t => (
            <span key={t} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-blue-100">{t}</span>
          ))}
        </div>
        <button
          onClick={onLaunch}
          className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#f5c36b] to-[#e58f5b] font-semibold text-[#17110b] shadow-lg shadow-amber-900/30 hover:scale-[1.03] transition-transform"
        >
          Open Civic AI <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}

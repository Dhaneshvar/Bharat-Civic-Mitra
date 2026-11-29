import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight, FileText, Mic, Send, ShieldCheck, Train, Volume2 } from 'lucide-react';

type Fields = { from: string; to: string; date: string; passengers: string; className: string };
const empty: Fields = { from: '', to: '', date: '', passengers: '', className: '' };

function extractSpeech(text: string): Fields {
  const value = text.toLowerCase();
  // Intent-based extraction: locations are captured from the user's grammar,
  // not from a hard-coded city list. This supports places in any country.
  const cleanPlace = (raw: string) => raw.replace(/\s+(tomorrow|today|tonight|for|on|by|with|and|i\s+am|we\s+are|please)\b.*$/i, '').replace(/[.,!?]+$/, '').trim().replace(/\s+/g, ' ');
  const fromMatch = value.match(/(?:from|starting\s+(?:at|from)|leaving\s+(?:from|at))\s+(.+?)(?=\s+(?:to|towards|going\s+to|travel(?:ling|ing)?\s+to)\s+|\s+(?:tomorrow|today|on|for|i\s+am|we\s+are)\b|$)/i);
  const toMatch = value.match(/(?:to|towards|going\s+to|travel(?:ling|ing)?\s+to)\s+(.+?)(?=\s+(?:tomorrow|today|on|for|with|and|i\s+am|we\s+are|please)\b|$)/i);
  const from = fromMatch ? cleanPlace(fromMatch[1]) : '';
  const to = toMatch ? cleanPlace(toMatch[1]) : '';
  const date = value.includes('tomorrow') ? 'Tomorrow' : value.includes('today') ? 'Today' : '';
  const passengers = value.match(/(\d+)\s*(adult|passenger|person)/)?.[1] || (value.includes('one adult') ? '1' : '');
  const className = value.includes('sleeper') ? 'Sleeper' : value.includes('3a') ? '3A' : value.includes('2a') ? '2A' : '';
  return { from, to, date, passengers, className };
}

export default function VoiceFormAssistant() {
  const [transcript, setTranscript] = useState('');
  const [fields, setFields] = useState<Fields>(empty);
  const [listening, setListening] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [message, setMessage] = useState('I’m ready. Tell me any detail in any order.');
  const recognitionRef = useRef<any>(null);
  const keepListeningRef = useRef(false);
  const missing = useMemo(() => Object.entries(fields).filter(([, value]) => !value).map(([key]) => key), [fields]);

  const nextQuestion = (nextFields: Fields) => {
    const questions: Record<keyof Fields, string> = { from: 'Where are you travelling from?', to: 'Where would you like to travel to?', date: 'What date should I use?', passengers: 'How many passengers should I add?', className: 'Which travel class would you like?' };
    const key = (Object.keys(nextFields) as (keyof Fields)[]).find(k => !nextFields[k]);
    return key ? questions[key] : 'I have filled all the details. Please review them and approve when ready.';
  };
  const respond = (nextFields: Fields) => { const reply = nextQuestion(nextFields); setMessage(`Bharat Civic Mitra: ${reply}`); const synth = window.speechSynthesis; if (synth) { synth.cancel(); synth.speak(new SpeechSynthesisUtterance(reply)); } };

  const stopListening = () => { keepListeningRef.current = false; recognitionRef.current?.stop(); setListening(false); setMessage('Listening paused. Tap the microphone whenever you want to continue.'); };
  const listen = () => {
    if (keepListeningRef.current) { stopListening(); return; }
    const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Recognition) { setMessage('Voice input needs Chrome or Edge. You can type the instruction below.'); return; }
    keepListeningRef.current = true;
    const recognition = new Recognition(); recognitionRef.current = recognition; recognition.lang = 'en-IN'; recognition.interimResults = false; recognition.continuous = true; recognition.maxAlternatives = 1;
    recognition.onstart = () => { setListening(true); setMessage('I’m listening. Speak naturally; tap the button when you are finished.'); };
    recognition.onend = () => { if (keepListeningRef.current) { try { recognition.start(); } catch { /* browser is already restarting */ } } else setListening(false); };
    recognition.onresult = (event: any) => { const spoken = event.results?.[0]?.[0]?.transcript || ''; const nextFields = extractSpeech(`${transcript} ${spoken}`); setTranscript(prev => [prev, spoken].filter(Boolean).join(' ')); setFields(nextFields); setConfirmed(false); respond(nextFields); };
    recognition.onerror = (event: any) => { if (event.error === 'not-allowed' || event.error === 'service-not-allowed') { keepListeningRef.current = false; setListening(false); setMessage('Microphone permission is required. Allow microphone access and try again.'); } };
    recognition.start();
  };
  useEffect(() => () => { keepListeningRef.current = false; recognitionRef.current?.stop(); }, []);

  const fillExample = () => { const text = 'Book a train from Puducherry to Bengaluru tomorrow morning for one adult'; const nextFields = extractSpeech(text); setTranscript(text); setFields(nextFields); setConfirmed(false); respond(nextFields); };
  const fillDemo = fillExample;
  const update = (key: keyof Fields, value: string) => setFields(current => ({ ...current, [key]: value }));
  const speak = () => { const synth = window.speechSynthesis; if (synth) synth.speak(new SpeechSynthesisUtterance(`From ${fields.from || 'not set'} to ${fields.to || 'not set'}, ${fields.date || 'date not set'}, ${fields.passengers || 'passenger count not set'} passenger. Please review before continuing.`)); };

  return <div className="h-full overflow-y-auto p-4 md:p-8"><div className="max-w-5xl mx-auto space-y-6">
    <div><p className="text-[#f5c36b] text-sm font-semibold uppercase tracking-widest">Wispr Flow · Voice Forms</p><h2 className="text-3xl md:text-4xl font-bold mt-1">Your voice fills the form</h2><p className="text-[#d6cbb8]/75 mt-2 max-w-2xl">Speak naturally. I’ll identify each detail, place it in the right field and ask only for what is still missing.</p></div>
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-5">
      <section className="rounded-2xl bg-[#17221f] border border-[#d8b4fe]/25 p-5 space-y-4"><div className="flex items-center gap-3"><div className="w-11 h-11 rounded-full bg-[#f5c36b]/20 flex items-center justify-center"><Mic className="text-[#f5c36b]" /></div><div><h3 className="font-semibold">Tell me what to fill</h3><p className="text-xs text-[#d6cbb8]/65">Try a railway booking instruction</p></div></div><button onClick={listen} className={`w-full rounded-xl py-4 font-semibold flex items-center justify-center gap-2 ${listening ? 'bg-rose-500/25 text-rose-100 animate-pulse' : 'bg-gradient-to-r from-[#f5c36b] to-[#e58f5b] text-[#17110b]'}`}><Mic className="w-5 h-5" />{listening ? 'Listening…' : 'Speak instruction'}</button><button onClick={fillDemo} className="w-full rounded-xl border border-[#f5d7a1]/20 py-2 text-xs text-[#f5d7a1]">Load demo: Puducherry → Bengaluru</button><textarea value={transcript} onChange={e => { setTranscript(e.target.value); setFields(extractSpeech(e.target.value)); }} placeholder="Or type: Book a train from Puducherry to Bengaluru tomorrow for one adult" className="w-full min-h-24 rounded-xl bg-[#0f1715] border border-[#f5d7a1]/20 p-3 text-sm text-white placeholder-[#d6cbb8]/45 outline-none" /><p className="text-xs text-[#d6cbb8]/60">Voice is primary; typing is available as an accessibility fallback.</p></section>
      <section className="rounded-2xl bg-[#17221f] border border-[#f5c36b]/40 p-5 space-y-4"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><Train className="text-[#f5c36b]" /><h3 className="font-semibold">Railway booking form</h3></div><span className="text-[10px] uppercase tracking-widest text-[#d8b4fe]">Demo only</span></div><div className="flex flex-wrap gap-2">{Object.entries(fields).map(([key, value]) => <span key={key} className={`px-2.5 py-1 rounded-full text-xs ${value ? 'bg-emerald-400/15 text-emerald-200' : 'bg-amber-400/15 text-amber-200'}`}>{key}: {value || 'missing'}</span>)}</div><div className="grid sm:grid-cols-2 gap-3">{([['from', 'From'], ['to', 'To'], ['date', 'Date'], ['passengers', 'Passengers'], ['className', 'Class']] as [keyof Fields, string][]).map(([key, label]) => <label key={key} className="text-xs text-[#d6cbb8]/75">{label}<input value={fields[key]} onChange={e => update(key, e.target.value)} className="mt-1 w-full rounded-lg bg-[#0f1715] border border-[#f5d7a1]/20 p-2.5 text-sm text-white outline-none focus:border-[#f5c36b]" /></label>)}</div>{missing.length > 0 && <p className="rounded-lg bg-amber-400/10 border border-amber-300/20 p-3 text-xs text-amber-100">Missing: {missing.join(', ')}. The assistant would ask for these before continuing.</p>}{message && <p className="text-xs text-[#d6cbb8]/80">{message}</p>}<div className="flex gap-2"><button onClick={speak} className="rounded-lg bg-white/10 px-3 py-2 text-xs"><Volume2 className="inline w-3.5 h-3.5 mr-1" />Read back</button><button disabled={missing.length > 0} onClick={() => setConfirmed(true)} className="flex-1 rounded-lg bg-gradient-to-r from-[#f5c36b] to-[#e58f5b] py-2 text-xs font-semibold text-[#17110b] disabled:opacity-40"><ShieldCheck className="inline w-3.5 h-3.5 mr-1" />Review & approve</button></div>{confirmed && <div className="rounded-xl bg-emerald-400/10 border border-emerald-300/30 p-3"><p className="text-sm text-emerald-100 font-semibold"><Check className="inline w-4 h-4 mr-1" />User approval captured</p><p className="text-xs text-emerald-100/70 mt-1">In a real extension, the assistant can now navigate to the matching fields. Final booking and payment still require a separate confirmation.</p><button onClick={() => setMessage('Demo navigation complete. No real booking was submitted.')} className="mt-3 rounded-lg bg-emerald-400/20 px-3 py-2 text-xs text-emerald-100"><Send className="inline w-3.5 h-3.5 mr-1" />Continue demo navigation <ChevronRight className="inline w-3.5 h-3.5" /></button></div>}</section>
    </div>
    <div className="flex items-center gap-2 text-xs text-[#d6cbb8]/65"><FileText className="w-4 h-4 text-[#d8b4fe]" />Sensitive fields, OTPs, payments and final submissions are never completed without explicit user approval.</div>
  </div></div>;
}

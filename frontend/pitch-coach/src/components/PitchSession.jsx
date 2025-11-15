import { useState, useEffect, useRef } from 'react';
import InvestorModeModal from './InvestorModeModal';
import { analyzePitch } from '../utils/pitchAnalysis';

export default function PitchSession({ product, hotspot, onFinish }) {
  const [mode, setMode] = useState('text'); // or 'voice'
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);
  const [showInvestorMode, setShowInvestorMode] = useState(false);

  useEffect(() => {
    if (window.webkitSpeechRecognition || window.SpeechRecognition) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const r = new SR();
      r.lang = 'en-US';
      r.interimResults = false;
      r.onresult = (e) => { setText(prev => prev + ' ' + e.results[0][0].transcript); }
      r.onend = () => setRecording(false);
      recognitionRef.current = r;
    }
  }, [])

  function startRecording() {
    if (!recognitionRef.current) { alert('Web Speech API not supported in this browser. Use text mode.'); return; }
    setRecording(true);
    recognitionRef.current.start();
  }
  function stopRecording() { if (recognitionRef.current) { recognitionRef.current.stop(); setRecording(false); } }

  function analyzeAndFinish() {
    const report = analyzePitch(text || '');
    report.product = { id: product.id, name: product.name };
    report.hotspot = hotspot ? { id: hotspot.id, name: hotspot.name } : { id: null, name: null };
    onFinish(report);
  }

  return (
    <div className="bg-slate-800 text-gray-100 rounded-2xl p-6 shadow-md">
      <h3 className="text-lg font-semibold">Pitch Session — {hotspot ? hotspot.name : product.name}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-300">Try to explain the value of this component or product to an investor. Use text or record with your microphone.</p>

      <div className="mt-4 flex gap-3">
        <button onClick={() => setMode('text')} className={`px-3 py-2 rounded-md ${mode === 'text' ? 'bg-indigo-600 text-white' : 'border dark:border-slate-600'}`}>Text Mode</button>
        <button onClick={() => setMode('voice')} className={`px-3 py-2 rounded-md ${mode === 'voice' ? 'bg-indigo-600 text-white' : 'border dark:border-slate-600'}`}>Voice Mode</button>
        <button onClick={() => setShowInvestorMode(true)} className="px-3 py-2 rounded-md border dark:border-slate-600">Investor Mode</button>
      </div>

      <div className="mt-4">
        {mode === 'text' && (
          <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 rounded-md border dark:border-slate-600" placeholder="Type your pitch here..." />
        )}
        {mode === 'voice' && (
          <div className="p-4 rounded-md border dark:border-slate-600">
            <div className="mb-2">{recording ? 'Recording... Speak now' : 'Press Start to record with microphone'}</div>
            <div className="flex gap-2">
              <button onClick={startRecording} disabled={recording} className="px-3 py-2 rounded-md border dark:border-slate-600">Start</button>
              <button onClick={stopRecording} disabled={!recording} className="px-3 py-2 rounded-md border dark:border-slate-600">Stop</button>
              <button onClick={() => { setText(''); }} className="px-3 py-2 rounded-md">Clear</button>
            </div>
            <div className="mt-3 text-sm text-slate-500 dark:text-slate-300">Transcript (editable):</div>
            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-2 rounded-md border dark:border-slate-600 mt-2" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={analyzeAndFinish} className="px-4 py-2 rounded-md bg-green-600 text-white">Submit & Analyze</button>
        <div className="text-sm text-slate-500 dark:text-slate-300">Or try <em>Investor Mode</em> after submitting.</div>
      </div>

      <div className="mt-6 bg-slate-50 dark:bg-slate-600 p-4 rounded-md">
        <h4 className="font-medium">Ideal Talking Points</h4>
        <div className="text-sm text-slate-700 dark:text-slate-200 mt-2">{hotspot ? hotspot.idealTalkingPoints : product.description}</div>
      </div>

      {showInvestorMode && (
        <InvestorModeModal
          product={product}
          hotspot={hotspot}
          onClose={() => setShowInvestorMode(false)}
          onFinish={(transcript) => { const report = analyzePitch(transcript || ''); report.product = { id: product.id, name: product.name }; report.hotspot = hotspot ? { id: hotspot.id, name: hotspot.name } : { id: null, name: null }; localStorage.setItem('pp_last_report', JSON.stringify(report)); alert('Investor session finished — report saved.'); setShowInvestorMode(false); }}
        />
      )}
    </div>
  );
}
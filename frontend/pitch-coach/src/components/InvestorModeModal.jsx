import { useState, useEffect, useRef } from 'react';
import { analyzePitch } from '../utils/pitchAnalysis';

export default function InvestorModeModal({ product, hotspot, onClose, onFinish }) {
  const DUMMY_API = 'https://api.example.com/llm/investor';
  const DUMMY_API_KEY = 'DUMMY_API_KEY_12345';

  const [history, setHistory] = useState([]);
  const [currentQ, setCurrentQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const starter = hotspot ?
      `Hello — tell me briefly what problem your product ${product.name} solves, and why the component ${hotspot.name} is important.` :
      `Hello — tell me briefly what problem your product ${product.name} solves and who the target customer is.`;
    setCurrentQ(starter);
    setHistory([{ role: 'investor', text: starter }]);

    if (window.webkitSpeechRecognition || window.SpeechRecognition) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const r = new SR();
      r.lang = 'en-US';
      r.interimResults = false;
      r.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        handleFounderAnswer(transcript);
      };
      r.onend = () => setRecording(false);
      recognitionRef.current = r;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function callDummyLLM(payload) {
    try {
      setLoading(true);
      const res = await fetch(DUMMY_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': DUMMY_API_KEY
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Non-OK from dummy API');
      const j = await res.json();
      setLoading(false);
      return j;
    } catch (err) {
      setLoading(false);
      console.warn('LLM call failed, using fallback question. Error:', err.message);
      return { next_question: fallbackNextQuestion(payload) };
    }
  }

  function fallbackNextQuestion(payload) {
    const seq = [
      'Who is your target customer and how will you reach them?',
      'What are the unit economics — cost to make vs price?',
      'How do you plan to scale production and distribution?',
      'What is your current traction or any customer feedback you have?',
      'Who are your main competitors and what is your advantage?'
    ];
    const idx = payload && payload.history ? (payload.history.length % seq.length) : 0;
    return seq[idx];
  }

  async function handleFounderAnswer(transcript) {
    setHistory((h) => [...h, { role: 'founder', text: transcript }]);
    const payload = {
      product: { id: product.id, name: product.name, hotspot: hotspot ? hotspot.name : null },
      history: [...history, { role: 'founder', text: transcript }],
      question: currentQ
    };
    const result = await callDummyLLM(payload);
    const nextQ = result.next_question || 'Thanks — any final note you want to add?';
    setHistory((h) => [...h, { role: 'investor', text: nextQ }]);
    setCurrentQ(nextQ);
  }

  function startRecording() {
    if (!recognitionRef.current) { alert('Speech recognition not supported in this browser.'); return; }
    setRecording(true);
    recognitionRef.current.start();
  }
  function stopRecording() { if (recognitionRef.current) { recognitionRef.current.stop(); setRecording(false); } }

  function manualAnswerAndContinue() {
    const ans = prompt('Type your answer (used when speech is unavailable):');
    if (ans) handleFounderAnswer(ans);
  }

  function endSession() {
    const transcript = history.filter(h => h.role === 'founder').map((h, i) => `A${i + 1}: ${h.text}`).join('\n');
    onFinish(transcript);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-start justify-center p-6">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-800 dark:text-gray-100 rounded-2xl p-6 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Investor Mode — Live Mock Interview</h3>
            <div className="text-sm text-slate-500 dark:text-slate-300">Answer verbally — the mock investor (LLM) will ask follow-ups like in Shark Tank.</div>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-3 py-2 rounded-md border dark:border-slate-600">Close</button>
            <button onClick={endSession} className="px-3 py-2 rounded-md bg-indigo-600 text-white">End & Save</button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <div className="bg-slate-50 dark:bg-slate-600 p-4 rounded-lg">
              <div className="text-sm text-slate-500 dark:text-slate-300">Current question</div>
              <div className="mt-2 font-medium text-lg">{currentQ}</div>
              <div className="mt-4 flex gap-2">
                <button onClick={startRecording} disabled={recording} className="px-3 py-2 rounded-md border dark:border-slate-600">Start Recording</button>
                <button onClick={stopRecording} disabled={!recording} className="px-3 py-2 rounded-md border dark:border-slate-600">Stop</button>
                <button onClick={manualAnswerAndContinue} className="px-3 py-2 rounded-md border dark:border-slate-600">Type Answer</button>
                <div className="ml-auto text-sm text-slate-500 dark:text-slate-300">{loading ? 'Fetching next question...' : ''}</div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-medium">Conversation</h4>
              <div className="mt-2 max-h-72 overflow-auto p-2 space-y-2 border dark:border-slate-600 rounded-md">
                {history.map((h, i) => (
                  <div key={i} className={`${h.role === 'investor' ? 'text-left' : 'text-right'}`}>
                    <div className={`${h.role === 'investor' ? 'inline-block bg-indigo-50 p-2 rounded-lg' : 'inline-block bg-green-50 p-2 rounded-lg'}`}>
                      <div className="text-xs text-slate-500 dark:text-slate-300">{h.role.toUpperCase()}</div>
                      <div className="mt-1 text-sm">{h.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white dark:bg-slate-800 dark:text-gray-100 p-3 rounded-lg border dark:border-slate-600">
              <div className="text-sm text-slate-500 dark:text-slate-300">Session Info</div>
              <div className="mt-2 text-sm">Product: <strong>{product.name}</strong></div>
              <div className="text-sm">Component: <strong>{hotspot ? hotspot.name : '—'}</strong></div>
              <div className="mt-3 text-sm">Speech: {recognitionRef.current ? 'Supported' : 'Not supported'}</div>
              <div className="mt-3 text-sm text-slate-500 dark:text-slate-300">API: <em>dummy</em> (replace DUMMY_API and DUMMY_API_KEY in code)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
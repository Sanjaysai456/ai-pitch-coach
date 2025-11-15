import { useState } from 'react';
import HotspotSideModal from './HotspotSideModal';
import InvestorModeModal from './InvestorModeModal';
import { analyzePitch } from '../utils/pitchAnalysis';

export default function ProductView({ product, onUpdate, onStartPitch }) {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [showProductInvestor, setShowProductInvestor] = useState(false);
  return (
    <div className="bg-slate-800 text-gray-100 rounded-2xl p-6 shadow-md">
      <div className="flex items-start gap-6">
        <div className="w-2/3">
          <div className="relative bg-slate-100 rounded-lg overflow-hidden">
            <img src={product.img} alt={product.name} className="w-full h-96 object-cover" />
            {product.hotspots.map(h => (
              <button key={h.id} onClick={() => setActiveHotspot(h)} title={h.name}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg border dark:border-slate-600">
                <div className="w-4 h-4 rounded-full bg-indigo-500" />
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => window.alert('3D viewer placeholder — integrate <model-viewer> or Three.js for full 3D preview')} className="px-4 py-2 rounded-md border dark:border-slate-600">Open 3D</button>
            <button onClick={() => setShowProductInvestor(true)} className="px-4 py-2 rounded-md border dark:border-slate-600">Investor Mode (Product)</button>
          </div>
        </div>
        <div className="w-1/3">
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-300">{product.tagline}</p>
          <p className="mt-3 text-slate-700 dark:text-slate-200">{product.description}</p>
          <div className="mt-4">
            <h4 className="font-medium">Components</h4>
            <ul className="mt-2 space-y-2">
              {product.hotspots.map(h => (
                <li key={h.id} className="p-2 rounded-md bg-slate-50 dark:bg-slate-600 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{h.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-300">Focus: {h.focus}</div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => onStartPitch(h)} className="text-sm px-3 py-1 rounded-md bg-indigo-600 text-white">Pitch This</button>
                    <button onClick={() => { navigator.clipboard?.writeText(h.idealTalkingPoints); alert('Copied ideal talking points') }} className="text-xs px-2 py-1 rounded-md border dark:border-slate-600">Copy points</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {activeHotspot && (
        <HotspotSideModal hotspot={activeHotspot} onClose={() => setActiveHotspot(null)} onStartPitch={() => onStartPitch(activeHotspot)} />
      )}

      {showProductInvestor && (
        <InvestorModeModal
          product={product}
          hotspot={null}
          onClose={() => setShowProductInvestor(false)}
          onFinish={(transcript) => { const report = analyzePitch(transcript || ''); report.product = { id: product.id, name: product.name }; report.hotspot = { id: null, name: null }; localStorage.setItem('pp_last_report', JSON.stringify(report)); alert('Investor session finished — report saved.'); setShowProductInvestor(false); }}
        />
      )}

    </div>
  );
}
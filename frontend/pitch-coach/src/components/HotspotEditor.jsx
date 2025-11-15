import { useState } from 'react';

export default function HotspotEditor({ product, onSave }) {
  const [p, setP] = useState(product);
  function addHotspot() {
    const id = 'h-' + Math.random().toString(36).slice(2, 7);
    const newH = { id, name: 'New Part', x: 50, y: 50, idealTalkingPoints: 'Add talking points', focus: 'technical' };
    setP({ ...p, hotspots: [...p.hotspots, newH] });
  }
  function updateHotspot(id, upd) { setP({ ...p, hotspots: p.hotspots.map(h => h.id === id ? { ...h, ...upd } : h) }) }
  function removeHotspot(id) { setP({ ...p, hotspots: p.hotspots.filter(h => h.id !== id) }) }

  return (
    <div className="bg-slate-800 text-gray-100 rounded-2xl p-6 shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Hotspot Editor — {p.name}</h3>
        <div>
          <button onClick={() => onSave(p)} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Save</button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-6">
        <div>
          <div className="relative bg-slate-50 dark:bg-slate-600 rounded-lg overflow-hidden">
            <img src={p.img} className="w-full h-96 object-cover" alt="" />
            {p.hotspots.map(h => (
              <div key={h.id} style={{ left: `${h.x}%`, top: `${h.y}%` }} className="absolute transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs">{h.name.split(' ').map(s => s[0]).join('\n').slice(0, 2)}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={addHotspot} className="px-3 py-2 rounded-md border dark:border-slate-600">+ Add Hotspot</button>
            <div className="text-sm text-slate-500 dark:text-slate-300">Drag hotspots by editing X/Y below.</div>
          </div>
        </div>
        <div>
          <div className="space-y-4">
            {p.hotspots.map(h => (
              <div key={h.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-600">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{h.name}</div>
                  <button onClick={() => removeHotspot(h.id)} className="text-sm text-red-500">Delete</button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <input value={h.name} onChange={(e) => updateHotspot(h.id, { name: e.target.value })} className="p-2 rounded-md border dark:border-slate-600" />
                  <select value={h.focus} onChange={(e) => updateHotspot(h.id, { focus: e.target.value })} className="p-2 rounded-md border dark:border-slate-600">
                    <option>technical</option>
                    <option>emotional</option>
                    <option>performance</option>
                  </select>
                </div>
                <div className="mt-2">
                  <label className="text-xs text-slate-500 dark:text-slate-300">X (percent)</label>
                  <input type="range" min="0" max="100" value={h.x} onChange={(e) => updateHotspot(h.id, { x: Number(e.target.value) })} />
                  <div className="text-xs text-slate-400">{h.x}%</div>
                </div>
                <div className="mt-2">
                  <label className="text-xs text-slate-500 dark:text-slate-300">Y (percent)</label>
                  <input type="range" min="0" max="100" value={h.y} onChange={(e) => updateHotspot(h.id, { y: Number(e.target.value) })} />
                  <div className="text-xs text-slate-400">{h.y}%</div>
                </div>
                <textarea value={h.idealTalkingPoints} onChange={(e) => updateHotspot(h.id, { idealTalkingPoints: e.target.value })} className="mt-2 p-2 rounded-md border dark:border-slate-600 w-full" rows={3} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
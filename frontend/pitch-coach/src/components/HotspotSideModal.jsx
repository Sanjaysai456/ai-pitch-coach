export default function HotspotSideModal({ hotspot, onClose, onStartPitch }) {
  return (
    <div className="fixed right-8 top-24 w-96 bg-white dark:bg-slate-800 dark:text-gray-100 rounded-2xl shadow-lg p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-semibold">{hotspot.name}</div>
          <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Focus: {hotspot.focus}</div>
        </div>
        <button onClick={onClose} className="text-slate-400">✕</button>
      </div>
      <div className="mt-3 text-sm text-slate-700 dark:text-slate-200">{hotspot.idealTalkingPoints}</div>
      <div className="mt-4 flex gap-2">
        <button onClick={onStartPitch} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Pitch This</button>
        <button onClick={() => navigator.clipboard?.writeText(hotspot.idealTalkingPoints)} className="px-3 py-2 rounded-md border dark:border-slate-600">Copy</button>
      </div>
    </div>
  );
}
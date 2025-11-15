import StatCard from './StatCard';

export default function Dashboard({ products, onOpen }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <StatCard title="Products" value={products.length} />
        <StatCard title="Avg Pitch Score" value={() => { const r = JSON.parse(localStorage.getItem('pp_last_report') || 'null'); return r ? Math.round(r.totalScore) : '—'; }} />
        <StatCard title="Sessions" value={Math.floor(Math.random() * 40) + 5} />
      </div>

      <div className="bg-slate-800 text-gray-100 rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Featured Product</h3>
          <div className="text-sm text-slate-500 dark:text-slate-300">Ready for pitching</div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-600">
              <img src={p.img} className="h-36 w-full object-cover rounded-md mb-3" alt="p" />
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-slate-500 dark:text-slate-300 mb-3">{p.tagline}</div>
              <div className="flex gap-2">
                <button onClick={() => onOpen(p)} className="text-sm px-3 py-2 rounded-md bg-indigo-600 text-white">Open</button>
                <button className="text-sm px-3 py-2 rounded-md border dark:border-slate-600">Preview</button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
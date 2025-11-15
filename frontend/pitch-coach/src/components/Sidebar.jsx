import { createBlankProduct } from '../utils/pitchAnalysis';

export default function Sidebar({ products, onSelect, route, onNavigate }) {
  return (
    <div className="bg-white dark:bg-slate-800 dark:text-gray-100 rounded-2xl p-4 shadow-md sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Your Products</h3>
        <button onClick={() => { const newP = createBlankProduct(); products.unshift(newP); localStorage.setItem('pp_products_v1', JSON.stringify(products)); onSelect(newP); }} className="text-sm text-indigo-600">+ New</button>
      </div>
      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:bg-slate-600">
            <img src={p.img} alt="thumb" className="w-12 h-12 rounded-lg object-cover" />
            <div className="flex-1">
              <div className="font-medium">{p.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-300">{p.tagline}</div>
            </div>
            <div>
              <button onClick={() => onSelect(p)} className="text-sm text-indigo-600">Open</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border dark:border-slate-600-t pt-4 text-sm text-slate-500 dark:text-slate-300">
        <div className="mb-2">Quick Actions</div>
        <button onClick={() => onNavigate('report')} className="block w-full text-left py-2 px-3 rounded-md hover:bg-slate-50 dark:bg-slate-600">Last Report</button>
      </div>
    </div>
  );
}
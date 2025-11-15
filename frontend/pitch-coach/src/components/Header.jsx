export default function Header({ onNavigate, route, dark, setDark }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">PX</div>
        <div>
          <h1 className="text-2xl font-semibold">PitchX — Product Experience Studio</h1>
          <p className="text-sm text-slate-500 dark:text-slate-300">Design interactive product walkthroughs and practice investor-ready pitches.</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setDark(!dark)} className="px-3 py-2 rounded-md text-sm hover:bg-slate-100 dark:hover:bg-slate-700">{dark ? 'Light' : 'Dark'}</button>
        <button onClick={() => onNavigate('dashboard')} className="px-3 py-2 rounded-md text-sm hover:bg-slate-100">Dashboard</button>
        <button onClick={() => onNavigate('product')} className="px-3 py-2 rounded-md text-sm bg-indigo-600 text-white shadow">Open Product</button>
      </div>
    </div>
  );
}
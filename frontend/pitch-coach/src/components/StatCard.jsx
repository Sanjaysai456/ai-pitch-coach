export default function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-slate-800 dark:text-gray-100 p-4 rounded-2xl shadow-sm">
      <div className="text-sm text-slate-500 dark:text-slate-300">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </div>
  );
}
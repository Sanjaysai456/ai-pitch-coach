export default function PerformanceReport({ report }) {
  if (!report) return <div className="bg-slate-800 text-gray-100 p-6 rounded-2xl shadow-md">No report found — record a pitch to generate one.</div>
  return (
    <div className="bg-slate-800 text-gray-100 p-6 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold">Performance Report</h3>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <ScoreCard title="Clarity" value={report.clarityScore} />
        <ScoreCard title="Persuasion" value={report.persuasionScore} />
        <ScoreCard title="Technical Accuracy" value={report.technicalAccuracy} />
      </div>
      <div className="mt-4">
        <div className="text-2xl font-semibold">Total Score: {report.totalScore}/100</div>
        <div className="text-sm text-slate-500 dark:text-slate-300 mt-2">Word Count: {report.wordCount} | Filler Words: {report.fillerCount}</div>
      </div>
      <div className="mt-4">
        <h4 className="font-medium">Suggestions</h4>
        <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-200">
          {report.suggestions.map((s, i) => <li key={i}>• {s}</li>)}
        </ul>
      </div>
      <div className="mt-4">
        <h4 className="font-medium">Transcript</h4>
        <div className="mt-2 p-3 bg-slate-50 dark:bg-slate-600 rounded-md text-sm">{report.text}</div>
      </div>
    </div>
  );
}

function ScoreCard({ title, value }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-600 p-4 rounded-lg">
      <div className="text-sm text-slate-500 dark:text-slate-300">{title}</div>
      <div className="text-xl font-semibold mt-1">{value}/100</div>
    </div>
  );
}
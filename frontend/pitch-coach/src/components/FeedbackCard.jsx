import { RadarChart } from './RadarChart';

export function FeedbackCard({ feedback, transcript, onTryAgain, onInvestorMode }) {
  if (!feedback) return null;

  const { score, breakdown, strengths, improvements, highlighted_missing_points } = feedback;
  const getScoreColor = (score) => {
    if (score >= 80) return '#10B981'; // green
    if (score >= 60) return '#F59E0B'; // amber
    return '#EF4444'; // red
  };
  const scoreColor = getScoreColor(score);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Your Performance</h3>
        <div
          className="rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-4 relative overflow-hidden"
          style={{
            background: `conic-gradient(${scoreColor} ${score}%, #E5E7EB ${score}%)`,
          }}
        >
          <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center">
            <span className="text-3xl font-bold" style={{ color: scoreColor }}>{score}</span>
          </div>
        </div>
        <p className="text-gray-600">Overall Score</p>
      </div>

      <div className="border-t pt-6">
        <h4 className="font-semibold text-[#0F172A] mb-4">Score Breakdown</h4>
        <RadarChart breakdown={breakdown} />
      </div>

      <div className="border-t pt-6 grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-[#10B981] mb-3">✓ Strengths</h4>
          <ul className="space-y-2">
            {strengths.map((strength, idx) => (
              <li key={idx} className="text-sm text-gray-700 bg-green-50 p-2 rounded">
                • {strength}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[#7C3AED] mb-3">💡 Improvements</h4>
          <ul className="space-y-2">
            {improvements.map((improvement, idx) => (
              <li key={idx} className="text-sm text-gray-700 bg-purple-50 p-2 rounded">
                • {improvement}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t pt-6">
        <h4 className="font-semibold text-[#F59E0B] mb-3">⚠️ Missing Points</h4>
        <ul className="space-y-2">
          {highlighted_missing_points.map((point, idx) => (
            <li key={idx} className="text-sm text-gray-700 bg-yellow-50 p-2 rounded">
              • {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t pt-6 flex gap-3 flex-wrap">
        <button
          onClick={onTryAgain}
          className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={onInvestorMode}
          className="flex-1 px-4 py-2 bg-[#7C3AED] hover:bg-[#7C3AED]/80 text-white rounded-lg font-medium transition-colors"
        >
          Enter Investor Mode
        </button>
      </div>
    </div>
  );
}

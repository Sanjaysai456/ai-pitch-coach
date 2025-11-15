import { RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

export function RadarChart({ breakdown }) {
  const data = [
    { subject: 'Clarity', value: breakdown.clarity, fullMark: 20 },
    { subject: 'Persuasion', value: breakdown.persuasion, fullMark: 20 },
    { subject: 'Accuracy', value: breakdown.accuracy, fullMark: 20 },
    { subject: 'Structure', value: breakdown.structure, fullMark: 20 },
    { subject: 'Tone', value: breakdown.tone, fullMark: 20 }
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsRadar data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
        <PolarRadiusAxis angle={90} domain={[0, 20]} />
        <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
      </RechartsRadar>
    </ResponsiveContainer>
  );
}

export function analyzePitch(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const fillerWords = ['um', 'uh', 'like', 'you know', 'so', 'actually', 'basically', 'right'];
  const fillerCount = words.filter(w => fillerWords.includes(w.toLowerCase())).length;
  const clarityScore = Math.max(0, Math.min(100, 70 + (wordCount - 20) * 0.8 - fillerCount * 6));
  const persuasionScore = Math.max(0, Math.min(100, 50 + Math.min(30, wordCount * 0.4)));
  const technicalAccuracy = text.toLowerCase().includes('hours') || text.toLowerCase().includes('battery') ? 75 : 55;
  const totalScore = (clarityScore * 0.45 + persuasionScore * 0.35 + technicalAccuracy * 0.2);

  const suggestions = [];
  if (fillerCount > 0) suggestions.push(`Avoid filler words (${fillerCount}) — practice pausing instead.`);
  if (wordCount < 25) suggestions.push('Add more concrete details and numbers to strengthen credibility.');
  if (clarityScore < 65) suggestions.push('Structure: Start with problem → solution → impact.');
  if (persuasionScore < 60) suggestions.push('Use a short anecdote or user benefit sentence to increase persuasion.');

  return {
    text,
    wordCount,
    fillerCount,
    clarityScore: Math.round(clarityScore),
    persuasionScore: Math.round(persuasionScore),
    technicalAccuracy: Math.round(technicalAccuracy),
    totalScore: Math.round(totalScore),
    suggestions
  };
}

export function createBlankProduct() {
  return {
    id: 'p-' + Math.random().toString(36).slice(2, 7),
    name: 'New Product',
    tagline: 'Add a tagline',
    img: 'https://via.placeholder.com/400x300?text=New+Product',
    threeD: false,
    description: 'Add description',
    hotspots: []
  };
}
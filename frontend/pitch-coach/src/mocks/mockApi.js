function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getScoreForTranscription(transcription) {
  const seed = transcription.length;
  const baseScore = 70 + seededRandom(seed) * 25;
  return Math.round(baseScore);
}

export async function mockTranscribe(audioBlob) {
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 700));
  
  const textOptions = [
    "We included a 20 hour battery life and fast charge capability.",
    "Our recycled body is made from 100% ocean plastic with minimal environmental impact.",
    "The solar lid provides sustainable charging in any lighting condition."
  ];
  
  const transcription = textOptions[Math.floor(Math.random() * textOptions.length)];
  const fillerCount = Math.floor(Math.random() * 5);
  const durationSec = (Math.random() * 15 + 8).toFixed(2);
  
  return {
    transcription,
    filler_count: fillerCount,
    duration_sec: parseFloat(durationSec)
  };
}

export async function mockJudge(hotspotId, transcription) {
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500));
  
  const score = getScoreForTranscription(transcription);
  
  const strengthsPool = {
    lid: ["Mentioned battery life clearly", "Good pacing", "Clear technical details"],
    body: ["Emphasized sustainability", "Highlighted weight advantage", "Clear eco-focus"]
  };
  
  const improvementsPool = {
    lid: ["Add price point", "Mention warranty", "Discuss charging speed"],
    body: ["Add cost comparison", "Detail recycling process", "Compare competitor products"]
  };
  
  const missingPointsPool = {
    lid: ["thermal safety", "warranty coverage", "power specifications"],
    body: ["certification details", "durability testing", "market availability"]
  };
  
  return {
    score,
    breakdown: {
      clarity: Math.floor(score * 0.22) + (Math.random() > 0.5 ? 1 : -1),
      persuasion: Math.floor(score * 0.21) + (Math.random() > 0.5 ? 1 : -1),
      accuracy: Math.floor(score * 0.22) + (Math.random() > 0.5 ? 1 : -1),
      structure: Math.floor(score * 0.18) + (Math.random() > 0.5 ? 1 : -1),
      tone: Math.floor(score * 0.17) + (Math.random() > 0.5 ? 1 : -1)
    },
    strengths: strengthsPool[hotspotId]?.slice(0, 2) || ["Good articulation", "Clear message"],
    improvements: improvementsPool[hotspotId]?.slice(0, 2) || ["Add examples", "Increase detail"],
    highlighted_missing_points: missingPointsPool[hotspotId]?.slice(0, 2) || ["pricing", "warranty"]
  };
}

export async function mockInvestor(chatHistory, hotspotId) {
  await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));
  
  const questionsPool = {
    lid: [
      "How much does this solar lid cost as an upgrade?",
      "What's the real-world battery life in typical conditions?",
      "How does it compare to competitors in the market?"
    ],
    body: [
      "What's the cost differential compared to traditional plastics?",
      "How does ocean plastic sourcing scale?",
      "What certifications do you have for the recycled material?"
    ]
  };
  
  const followUpPool = {
    lid: ["What about cloudy days?", "Maintenance requirements?"],
    body: ["Supply chain details?", "Carbon footprint verification?"]
  };
  
  const questions = questionsPool[hotspotId] || [
    "Can you elaborate on your value proposition?",
    "How does pricing compare to alternatives?"
  ];
  
  const followUps = followUpPool[hotspotId] || ["Can you quantify that?", "What's the timeline?"];
  
  const reply = questions[Math.floor(Math.random() * questions.length)];
  
  return {
    reply,
    followUps: followUps.slice(0, 2)
  };
}

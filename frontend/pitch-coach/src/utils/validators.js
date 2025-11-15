export function validateTranscribeResponse(data) {
  if (!data || typeof data !== 'object') return false;
  return (
    typeof data.transcription === 'string' &&
    typeof data.filler_count === 'number' &&
    typeof data.duration_sec === 'number'
  );
}

export function validateJudgeResponse(data) {
  if (!data || typeof data !== 'object') return false;
  return (
    typeof data.score === 'number' &&
    data.score >= 0 && data.score <= 100 &&
    data.breakdown &&
    typeof data.breakdown === 'object' &&
    Array.isArray(data.strengths) &&
    Array.isArray(data.improvements) &&
    Array.isArray(data.highlighted_missing_points)
  );
}

export function validateInvestorResponse(data) {
  if (!data || typeof data !== 'object') return false;
  return (
    typeof data.reply === 'string' &&
    Array.isArray(data.followUps)
  );
}

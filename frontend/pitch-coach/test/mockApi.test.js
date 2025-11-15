import { describe, it, expect } from 'vitest';
import { mockTranscribe, mockJudge, mockInvestor } from '../src/mocks/mockApi';

describe('Mock API', () => {
  it('mockTranscribe returns valid response', async () => {
    const blob = new Blob(['test'], { type: 'audio/webm' });
    const response = await mockTranscribe(blob);

    expect(response).toHaveProperty('transcription');
    expect(response).toHaveProperty('filler_count');
    expect(response).toHaveProperty('duration_sec');
    expect(typeof response.transcription).toBe('string');
    expect(typeof response.filler_count).toBe('number');
    expect(typeof response.duration_sec).toBe('number');
  });

  it('mockJudge returns valid response', async () => {
    const response = await mockJudge('lid', 'Test transcription');

    expect(response).toHaveProperty('score');
    expect(response).toHaveProperty('breakdown');
    expect(response).toHaveProperty('strengths');
    expect(response).toHaveProperty('improvements');
    expect(response.score >= 0 && response.score <= 100).toBe(true);
    expect(Array.isArray(response.strengths)).toBe(true);
    expect(Array.isArray(response.improvements)).toBe(true);
  });

  it('mockInvestor returns valid response', async () => {
    const chatHistory = [{ role: 'system', content: 'You are an investor' }];
    const response = await mockInvestor(chatHistory, 'lid');

    expect(response).toHaveProperty('reply');
    expect(response).toHaveProperty('followUps');
    expect(typeof response.reply).toBe('string');
    expect(Array.isArray(response.followUps)).toBe(true);
  });

  it('mockTranscribe adds realistic delay', async () => {
    const start = Date.now();
    const blob = new Blob(['test'], { type: 'audio/webm' });
    await mockTranscribe(blob);
    const duration = Date.now() - start;

    expect(duration >= 500).toBe(true);
  });
});

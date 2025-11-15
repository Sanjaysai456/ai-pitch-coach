import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMediaRecorder } from '../hooks/useMediaRecorder';
import { config } from '../config';
import { mockTranscribe, mockJudge } from '../mocks/mockApi';
import { postMultipart, postJson } from '../lib/fetchWithApi';
import { validateTranscribeResponse, validateJudgeResponse } from '../utils/validators';
import { FeedbackCard } from './FeedbackCard';
import { InvestorChat } from './InvestorChat';

export function HotspotModal({ hotspot, onClose }) {
  const { isRecording, error, startRecording, stopRecording, retry } = useMediaRecorder();
  const [stage, setStage] = useState('idle');
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [recordingError, setRecordingError] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [investorPanelOpen, setInvestorPanelOpen] = useState(false);

  useEffect(() => {
    let interval;
    if (stage === 'recording') {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [stage]);

  // Keyboard accessibility: Space to toggle recording
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space' && stage !== 'uploading' && stage !== 'analyzing') {
        e.preventDefault();
        if (stage === 'idle') {
          handleStartRecording();
        } else if (stage === 'recording') {
          handleStopAndAnalyze();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [stage]);

  const handleStartRecording = async () => {
    setRecordingError(null);
    setStage('recording');
    await startRecording();
  };

  const handleStopAndAnalyze = async () => {
    setStage('uploading');
    const result = await stopRecording();
    if (!result) return;

    setRecordingError(null);

    try {
      let transcribeResponse;

      if (config.mockMode) {
        transcribeResponse = await mockTranscribe(result.blob);
      } else {
        const formData = new FormData();
        formData.append('audio', result.blob, 'recording.webm');
        transcribeResponse = await postMultipart('/api/transcribe', formData);
      }

      if (!validateTranscribeResponse(transcribeResponse)) {
        throw new Error('Invalid transcribe response format');
      }

      setTranscript(transcribeResponse.transcription);
      setStage('analyzing');

      let judgeResponse;

      if (config.mockMode) {
        judgeResponse = await mockJudge(hotspot.id, transcribeResponse.transcription);
      } else {
        judgeResponse = await postJson('/api/judge', {
          hotspotId: hotspot.id,
          transcription: transcribeResponse.transcription
        });
      }

      if (!validateJudgeResponse(judgeResponse)) {
        throw new Error('Invalid judge response format');
      }

      setFeedback(judgeResponse);
      setStage('result');
    } catch (err) {
      setRecordingError(err.message || 'Failed to analyze recording. Please try again.');
      console.error('Analysis error:', err);
      setStage('idle');
    }
  };

  const handleTryAgain = () => {
    setStage('idle');
    setTranscript('');
    setFeedback(null);
    setRecordingError(null);
  };

  const handleEnterInvestorMode = () => {
    setInvestorPanelOpen(true);
  };



  return (
    <>
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
        <motion.div
          className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.28 }}
        >
          <div className="bg-gradient-to-r from-[#0EA5A4] to-[#7C3AED] text-white p-6 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{hotspot.name}</h2>
              <p className="text-white/80 text-sm mt-1">Record your pitch for this feature</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="grid md:grid-cols-2 gap-6 p-6">
              {/* Left Column: Feature Info */}
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#0EA5A4] rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm">⚡</span>
                    </div>
                    <h3 className="font-semibold text-[#0F172A]">{hotspot.name}</h3>
                  </div>
                  <h4 className="font-medium text-gray-700 mb-2">Ideal Talking Points</h4>
                  <ul className="space-y-2">
                    {hotspot.idealTalkingPoints.map((point, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start">
                        <span className="text-[#0EA5A4] mr-2 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Recording Interface */}
              <div className="space-y-4">
                {/* Error Handling */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 font-semibold mb-2">⚠️ Microphone Error</p>
                    <p className="text-red-700 text-sm mb-3">{error}</p>
                    <button
                      onClick={retry}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      Retry Microphone
                    </button>
                  </div>
                )}

                {recordingError && !error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700 text-sm">{recordingError}</p>
                  </div>
                )}

                {/* Recording Interface */}
                <div className="flex flex-col items-center space-y-4">
                  {/* Record Button */}
                  <div className="relative">
                    <button
                      onClick={stage === 'idle' ? handleStartRecording : stage === 'recording' ? handleStopAndAnalyze : undefined}
                      disabled={stage === 'uploading' || stage === 'analyzing'}
                      className={`w-24 h-24 rounded-full font-medium transition-all duration-200 ${
                        stage === 'recording'
                          ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                          : 'bg-[#0EA5A4] hover:bg-[#0EA5A4]/80'
                      } text-white disabled:bg-gray-400`}
                      aria-label={stage === 'recording' ? 'Stop recording' : 'Start recording'}
                    >
                      {stage === 'recording' ? '⏹️' : '🎙️'}
                    </button>
                    {stage === 'recording' && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-ping"></div>
                    )}
                  </div>

                  {/* Status and Timer */}
                  <div className="text-center">
                    {stage === 'idle' && <p className="text-gray-600">Ready to record</p>}
                    {stage === 'recording' && (
                      <p className="text-red-600 font-medium">
                        Recording... {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                      </p>
                    )}
                    {stage === 'uploading' && <p className="text-gray-600">Uploading...</p>}
                    {stage === 'analyzing' && <p className="text-gray-600">Analyzing...</p>}
                  </div>

                  {/* Waveform Placeholder */}
                  {stage === 'recording' && (
                    <div className="flex items-end justify-center space-x-1 h-8">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-[#0EA5A4] animate-pulse"
                          style={{
                            height: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Transcript Area */}
                  {(stage === 'analyzing' || stage === 'result') && (
                    <div className="w-full">
                      <h4 className="font-medium text-gray-700 mb-2">Your Transcript</h4>
                      <div className="bg-gray-50 border rounded-lg p-3 min-h-[60px]">
                        <p className="text-gray-700 text-sm">{transcript || 'No transcript available'}</p>
                      </div>
                    </div>
                  )}

                  {/* Feedback */}
                  {stage === 'result' && feedback && (
                    <div aria-live="polite" aria-atomic="true">
                      <FeedbackCard
                        feedback={feedback}
                        transcript={transcript}
                        onTryAgain={handleTryAgain}
                        onInvestorMode={handleEnterInvestorMode}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Investor Panel */}
      {investorPanelOpen && feedback && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-60"
        >
          <InvestorChat
            hotspot={hotspot}
            feedback={feedback}
            onBack={() => setInvestorPanelOpen(false)}
            onClose={onClose}
          />
        </motion.div>
      )}
    </>
  );
}

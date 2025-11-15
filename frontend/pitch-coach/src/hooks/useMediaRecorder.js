import { useState, useRef } from 'react';

export function useMediaRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  async function startRecording() {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const mimeType = 'audio/webm;codecs=opus';
      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      
      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        setError('Microphone access denied. Please enable microphone permissions and try again.');
      } else if (err.name === 'NotFoundError') {
        setError('No microphone found. Please connect a microphone and try again.');
      } else {
        setError(`Error accessing microphone: ${err.message}`);
      }
      setIsRecording(false);
    }
  }

  async function stopRecording() {
    return new Promise((resolve) => {
      if (!mediaRecorderRef.current) {
        resolve(null);
        return;
      }

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const duration = mediaRecorderRef.current ? mediaRecorderRef.current.stream.getTracks()[0] : null;
        
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        
        resolve({
          blob,
          duration: audioChunksRef.current.length * 50,
          mimeType: 'audio/webm'
        });
        
        setIsRecording(false);
      };

      mediaRecorderRef.current.stop();
    });
  }

  function retry() {
    setError(null);
    audioChunksRef.current = [];
  }

  return {
    isRecording,
    error,
    startRecording,
    stopRecording,
    retry
  };
}

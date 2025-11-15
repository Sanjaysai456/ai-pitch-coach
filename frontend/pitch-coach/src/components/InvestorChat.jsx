import { useState, useEffect, useRef } from 'react';
import { config } from '../config';
import { mockInvestor } from '../mocks/mockApi';
import { postJson } from '../lib/fetchWithApi';
import { validateInvestorResponse } from '../utils/validators';

export function InvestorChat({ hotspot, feedback, onBack, onClose }) {
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'system',
      content: 'You are a skeptical investor asking tough questions about this product feature.'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  useEffect(() => {
    const initializeChat = async () => {
      try {
        setError(null);
        let investorResponse;
        
        if (config.mockMode) {
          investorResponse = await mockInvestor(chatHistory, hotspot.id);
        } else {
          investorResponse = await postJson('/api/investor', {
            hotspotId: hotspot.id,
            chatHistory: chatHistory
          });
        }

        if (!validateInvestorResponse(investorResponse)) {
          throw new Error('Invalid investor response format');
        }

        setChatHistory(prev => [
          ...prev,
          { role: 'assistant', content: investorResponse.reply }
        ]);
      } catch (err) {
        setError('Failed to get investor question. Please try again.');
        console.error('Investor error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initializeChat();
  }, []);

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { role: 'user', content: userInput };
    const updatedHistory = [...chatHistory, newMessage];
    
    setChatHistory(updatedHistory);
    setUserInput('');
    setIsLoading(true);

    try {
      setError(null);
      let investorResponse;
      
      if (config.mockMode) {
        investorResponse = await mockInvestor(updatedHistory, hotspot.id);
      } else {
        investorResponse = await postJson('/api/investor', {
          hotspotId: hotspot.id,
          chatHistory: updatedHistory
        });
      }

      if (!validateInvestorResponse(investorResponse)) {
        throw new Error('Invalid investor response format');
      }

      setChatHistory(prev => [
        ...prev,
        { role: 'assistant', content: investorResponse.reply }
      ]);
    } catch (err) {
      setError('Failed to get response. Please try again.');
      console.error('Send message error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gradient-to-r from-[#7C3AED] to-[#0EA5A4] text-white p-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Investor Q&A: {hotspot.name}</h2>
          <p className="text-white/80 text-sm mt-1">Score: {feedback.score}/100</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {chatHistory.map((msg, idx) => {
          if (msg.role === 'system') return null;

          const isAssistant = msg.role === 'assistant';
          return (
            <div key={idx} className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  isAssistant
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'bg-[#0EA5A4] text-white'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-900 px-4 py-3 rounded-lg shadow-sm">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t p-4 bg-white space-y-3">
        <div className="flex gap-3">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your response..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !userInput.trim()}
            className="px-4 py-2 bg-[#7C3AED] hover:bg-[#7C3AED]/80 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
          >
            Send
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
          >
            Back to Feedback
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
          >
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef } from 'react';
import { Bot, Send } from 'lucide-react';
import Lottie from 'lottie-react';
import assistantAnim from '../assets/lottie/ai-bot.json';
import { toast } from 'sonner';

export default function FinanceAI() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const chatContainerRef = useRef(null);

  const handleAsk = () => {
    if (!input.trim()) return;

    setLoading(true);
    const userMessage = { sender: 'user', text: input };
    setHistory((prev) => [...prev, userMessage]);

    // Simulate API response
    setTimeout(() => {
      const aiReply = {
        sender: 'ai',
        text: `Based on your question: "${input}"\n\nHere is a sample financial advice:\n- Track your expenses\n- Set monthly budget\n- Save at least 20% of your income\n- Consider investing in low-risk assets\n\nFor real advice, consult a certified financial planner.`,
      };
      setHistory((prev) => [...prev, aiReply]);
      setInput('');
      setLoading(false);

      // Auto-scroll to bottom
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;

      // Toast success
      toast.success('AI response ready');
    }, 800);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Lottie animationData={assistantAnim} className="w-16 h-16" />
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Finance AI Assistant</h1>
          <p className="text-gray-500 dark:text-gray-400">Ask your financial questions below</p>
        </div>
      </div>

      {/* Chat History */}
      <div
        ref={chatContainerRef}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 h-[400px] overflow-y-auto space-y-4 mb-6"
      >
        {history.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[80%] p-3 rounded-lg text-sm ${
              msg.sender === 'user'
                ? 'ml-auto bg-blue-600 text-white'
                : 'mr-auto bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="mr-auto bg-gray-200 dark:bg-gray-600 text-sm px-3 py-2 rounded-lg w-fit animate-pulse">
            AI is thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about budgeting, expenses, savings, investments..."
          className="flex-1 border border-gray-300 dark:border-gray-600 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        <button
          onClick={handleAsk}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2 flex items-center gap-2 transition-colors"
          disabled={loading}
        >
          <Send size={16} />
          <span>Ask</span>
        </button>
      </div>
    </div>
  );
}
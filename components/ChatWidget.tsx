
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Sparkles } from 'lucide-react';
import { getDesignAdvice } from '../services/gemini';

interface ChatWidgetProps {
  // Added brandName to fix Prop mismatch error
  brandName: string;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ brandName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: `Vanakkam! I am your ${brandName} Design Assistant. How can I help you style your space today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    // Pass the brandName to the Gemini service
    const botResponse = await getDesignAdvice(userMsg, brandName);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || "I am currently offline. Please try again later." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border border-[#E5E2D9] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#8B735B] p-4 flex justify-between items-center text-white">
            <div className="flex items-center">
              <Sparkles className="w-4 h-4 mr-2" />
              <span className="font-semibold">AI Design Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8F7F4]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  m.role === 'user' 
                  ? 'bg-[#8B735B] text-white rounded-br-none' 
                  : 'bg-white text-[#4A4A4A] border border-[#E5E2D9] rounded-bl-none shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E5E2D9] rounded-2xl px-4 py-2 text-xs text-[#8B735B] animate-pulse">
                  AI is thinking...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-[#E5E2D9] flex space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about ceramics, decor..."
              className="flex-1 border border-[#E5E2D9] rounded-full px-4 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-[#8B735B]"
            />
            <button 
              onClick={handleSend}
              className="bg-[#8B735B] text-white p-2 rounded-full hover:bg-[#6D5A47] transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#8B735B] text-white p-4 rounded-full shadow-lg hover:bg-[#6D5A47] transition-all hover:scale-110 flex items-center space-x-2"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="hidden sm:inline font-medium text-sm">Design Help</span>
        </button>
      )}
    </div>
  );
};

export default ChatWidget;

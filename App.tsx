
import React, { useState, useRef, useEffect } from 'react';
import { Message, MedicalTopic } from './types';
import { SUGGESTED_TOPICS } from './constants';
import { sendMessageToGemini } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import TopicCard from './components/TopicCard';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm HealthWise, your medical concept assistant. I can help explain complex medical topics in simple terms. \n\nWhat would you like to learn about today? (Please remember, I cannot provide diagnoses.)",
      timestamp: Date.now(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string = inputValue) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const { text: assistantResponse, sources } = await sendMessageToGemini(messages, text);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: assistantResponse,
        timestamp: Date.now(),
        sources
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error in conversation flow:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-slate-50">
      {/* Header */}
      <header className="glass-effect sticky top-0 z-10 px-6 py-4 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-100">
            <i className="fas fa-hand-holding-medical text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">HealthWise</h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Medical Information Assistant</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center text-xs text-amber-600 font-semibold bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
            <i className="fas fa-circle-exclamation mr-2"></i>
            Informational Only • No Diagnosis
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidden relative flex flex-col">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 md:px-8 py-8"
        >
          <div className="max-w-4xl mx-auto">
            {messages.length === 1 && (
              <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-center text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">Popular Topics</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {SUGGESTED_TOPICS.map(topic => (
                    <TopicCard 
                      key={topic.id} 
                      topic={topic} 
                      onClick={handleSendMessage} 
                    />
                  ))}
                </div>
              </div>
            )}

            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isLoading && (
              <div className="flex justify-start mb-6 animate-pulse">
                <div className="flex max-w-[85%] md:max-w-[75%] items-center">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-slate-400 mr-3">
                    <i className="fas fa-spinner fa-spin"></i>
                  </div>
                  <div className="px-5 py-3 bg-white border border-slate-100 rounded-2xl rounded-tl-none text-slate-400 text-sm">
                    Thinking... HealthWise is preparing an explanation...
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Bar */}
        <div className="glass-effect p-4 md:p-6 border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about a medical term or how an organ works..."
                className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-5 pr-14 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none shadow-sm group-hover:shadow-md"
                rows={1}
                style={{ minHeight: '56px', maxHeight: '200px' }}
              />
              <button 
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isLoading}
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  !inputValue.trim() || isLoading 
                    ? 'bg-slate-100 text-slate-300' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-100'
                }`}
              >
                <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
              </button>
            </div>
            <p className="mt-3 text-[10px] text-center text-slate-400">
              Disclaimer: HealthWise provides general medical information and is not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

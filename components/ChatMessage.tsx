
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full mb-6 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isAssistant ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full shadow-sm ${
          isAssistant ? 'bg-indigo-600 text-white mr-3' : 'bg-slate-200 text-slate-600 ml-3'
        }`}>
          <i className={`fas ${isAssistant ? 'fa-user-md' : 'fa-user'}`}></i>
        </div>
        
        <div className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm ${
            isAssistant 
              ? 'bg-white border border-slate-100 rounded-tl-none text-slate-800' 
              : 'bg-indigo-600 rounded-tr-none text-white'
          }`}>
            <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
              {message.content}
            </div>
            
            {isAssistant && message.sources && message.sources.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-2">SOURCES:</p>
                <div className="flex flex-wrap gap-2">
                  {message.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded transition-colors truncate max-w-[200px]"
                      title={source.title}
                    >
                      <i className="fas fa-link mr-1"></i>
                      {source.title || 'Source'}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <span className="text-[10px] text-slate-400 mt-1 uppercase font-medium tracking-wider">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

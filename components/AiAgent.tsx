import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { initializeChat, sendMessageToAgent } from '../services/geminiService';
import { Send, Bot, User, Loader2, Sparkles, AlertTriangle } from 'lucide-react';

const AiAgent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello. I am your Accounting Agent (AI-3). I can validate journal entries, suggest COA classifications, and analyze financial compliance. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initializeChat();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToAgent(userMsg.text);
      const botMsg: ChatMessage = { role: 'model', text: responseText, timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col bg-luxury-800 border border-luxury-700 rounded-xl shadow-2xl overflow-hidden animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-4 bg-luxury-900 border-b border-luxury-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Accounting Agent
              <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                Gemini Pro
              </span>
            </h2>
            <p className="text-xs text-slate-400">Context-aware financial assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
           <AlertTriangle size={12} />
           <span>Confidential Mode</span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-slate-700 text-slate-300' : 'bg-indigo-600 text-white'
            }`}>
              {msg.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
            </div>
            
            <div className={`max-w-[80%] rounded-2xl px-5 py-3.5 shadow-md ${
              msg.role === 'user' 
                ? 'bg-slate-700 text-slate-100 rounded-tr-sm' 
                : 'bg-indigo-900/30 border border-indigo-500/20 text-indigo-50 rounded-tl-sm'
            }`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</div>
              <div className={`text-[10px] mt-2 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 animate-pulse">
               <Sparkles size={16} />
            </div>
            <div className="bg-indigo-900/30 border border-indigo-500/20 rounded-2xl px-5 py-4 rounded-tl-sm flex items-center gap-2">
               <Loader2 size={16} className="animate-spin text-indigo-400" />
               <span className="text-xs text-indigo-300">Analyzing financial context...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-luxury-900 border-t border-luxury-700">
        <div className="relative flex items-end gap-2 bg-slate-800/50 border border-luxury-700 rounded-xl p-2 focus-within:border-luxury-gold/50 focus-within:ring-1 focus-within:ring-luxury-gold/50 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about journal entries, variance analysis, or tax compliance..."
            className="w-full bg-transparent border-none text-slate-200 placeholder-slate-500 resize-none max-h-32 min-h-[44px] py-2.5 px-3 focus:ring-0 text-sm"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-2.5 bg-luxury-gold hover:bg-yellow-500 disabled:opacity-50 disabled:hover:bg-luxury-gold text-luxury-900 rounded-lg transition-colors mb-0.5"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-2">
          AI can make mistakes. Please verify critical financial data with the General Ledger.
        </p>
      </div>
    </div>
  );
};

export default AiAgent;


import React, { useState } from 'react';
import { UserProfile } from '../types';
import { getTutorExplanation } from '../services/geminiService';

interface TutorProps {
  moduleTitle: string;
  profile: UserProfile;
  currentContext?: string;
  missionProgress?: string;
}

const Tutor: React.FC<TutorProps> = ({ moduleTitle, profile, currentContext, missionProgress }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (customQuery?: string) => {
    const finalQuery = customQuery || query;
    if (!finalQuery.trim()) return;
    
    setLoading(true);
    try {
      const res = await getTutorExplanation(
        moduleTitle, 
        finalQuery, 
        profile, 
        currentContext,
        missionProgress
      );
      setResponse(res);
      setQuery('');
    } catch (error) {
      setResponse("I ran into a problem fetching that explanation. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    { label: "Give an analogy", q: "Can you explain this using a simple analogy?" },
    { label: "Summarize this", q: "Can you summarize this chapter for me?" },
    { label: "Real-world example", q: "Give me a real-world example of this concept." },
    { label: "Help! I'm stuck", q: "I'm having trouble understanding this section. Can you help me break it down?" }
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-white/80 font-bold hover:text-white transition-colors py-2 px-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-md"
      >
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          {isOpen && <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-400 rounded-full animate-ping"></span>}
        </div>
        <span className="text-xs uppercase tracking-widest font-black">Ask AI Sensei</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-4 w-96 max-w-[90vw] bg-white rounded-[32px] shadow-2xl border border-slate-200 z-[70] overflow-hidden flex flex-col transition-all text-slate-900 animate-in zoom-in-95 duration-200 origin-top-right">
          <div className="bg-[#0f172a] p-6 text-white flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Module Guide • {missionProgress}</p>
              <h4 className="font-black text-lg flex items-center gap-2">
                <span>AI Sensei</span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              </h4>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">✕</button>
          </div>
          
          <div className="p-6 space-y-4 max-h-[450px] overflow-y-auto bg-slate-50/50">
            {response ? (
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed animate-in slide-in-from-top-2 border-l-4 border-l-indigo-500">
                {response}
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <div className="text-3xl grayscale opacity-50">🍵</div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight max-w-[200px] mx-auto">
                  "I am here to guide your mastery of {moduleTitle}."
                </p>
              </div>
            )}
            
            {loading && (
              <div className="flex justify-center py-4">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}

            {!loading && (
              <div className="flex flex-wrap gap-2 pt-2">
                {suggestions.map((s, i) => (
                  <button 
                    key={i}
                    onClick={() => handleAsk(s.q)}
                    className="text-[10px] font-black uppercase tracking-wider px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:border-indigo-500 hover:text-indigo-600 transition-all active:scale-95 shadow-sm"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm focus:ring-2 focus:ring-indigo-500 outline-none font-medium transition-all"
                placeholder="Ask your sensei a question..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              />
              <button
                disabled={loading || !query.trim()}
                onClick={() => handleAsk()}
                className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 disabled:opacity-20 shadow-lg shadow-indigo-100 transition-all active:scale-90"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
            {response && (
              <div className="flex justify-between items-center mt-4">
                 <button 
                  onClick={() => { setResponse(''); setQuery(''); }} 
                  className="text-[9px] font-black uppercase text-slate-400 hover:text-indigo-600 transition-colors tracking-[0.2em]"
                >
                  Clear Interaction
                </button>
                <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest italic">Sensei is listening</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tutor;

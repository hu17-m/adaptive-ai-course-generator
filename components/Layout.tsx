
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  userName?: string;
  xp?: number;
  onLogout?: () => void;
  onGoToDashboard?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userName, xp = 0, onLogout, onGoToDashboard }) => {
  const userLevel = Math.floor(xp / 500) + 1;
  const progressToNextLevel = (xp % 500) / 5;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button 
            onClick={onGoToDashboard}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-lg shadow-indigo-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-700">
              AdaptiveLearn
            </h1>
          </button>
          
          <div className="flex items-center gap-6">
            {userName && (
              <div className="flex items-center gap-6">
                <div className="hidden md:flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase">LVL {userLevel}</span>
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${progressToNextLevel}%` }} />
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{xp} Total XP</span>
                </div>

                <div className="h-4 w-[1px] bg-slate-200" />

                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-slate-700">{userName}</span>
                    <button onClick={onLogout} className="text-[9px] font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest">Logout</button>
                  </div>
                  <button onClick={onGoToDashboard} className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {userName.charAt(0)}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest opacity-60">
            AdaptiveLearn AI • Gamified Mastery
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;


import React, { useState } from 'react';
import { UserProfile, DifficultyLevel, LearningStyle } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    goal: '',
    level: 'Beginner',
    learningStyle: 'Practical',
    onboarded: false,
    xp: 0,
    badges: []
  });

  const [status, setStatus] = useState<'idle' | 'generating' | 'success'>('idle');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.goal) {
      setStatus('generating');
      // Simulate the "Creation" phase to allow the premium UI to breathe 
      // and show the requested button transition
      setTimeout(() => {
        setStatus('success');
      }, 1500);
    }
  };

  const handleNavigate = () => {
    onComplete({ ...profile, onboarded: true });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-10 sm:p-14 rounded-[40px] shadow-2xl shadow-slate-200/60 border border-slate-100 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-12">
        <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em]">
          Adaptive AI Engine
        </div>
        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Let’s build your <span className="text-indigo-600">future.</span>
        </h2>
        <p className="text-slate-400 mt-4 text-lg font-medium max-w-md mx-auto">
          Tell us about your goals, and our AI will craft a personalized mastery path just for you.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="space-y-8">
        <div className="space-y-6">
          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1 transition-colors group-focus-within:text-indigo-600">
              Identity
            </label>
            <input
              type="text"
              required
              disabled={status !== 'idle'}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-bold text-slate-700 placeholder:text-slate-300"
              placeholder="What should we call you?"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </div>

          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1 transition-colors group-focus-within:text-indigo-600">
              Learning Objective
            </label>
            <input
              type="text"
              required
              disabled={status !== 'idle'}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-bold text-slate-700 placeholder:text-slate-300"
              placeholder="e.g. Master React, Digital Art, Quantum Physics..."
              value={profile.goal}
              onChange={(e) => setProfile({ ...profile, goal: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
              Proficiency
            </label>
            <select
              disabled={status !== 'idle'}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-bold text-slate-700 appearance-none cursor-pointer"
              value={profile.level}
              onChange={(e) => setProfile({ ...profile, level: e.target.value as DifficultyLevel })}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
              Learning Style
            </label>
            <select
              disabled={status !== 'idle'}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-bold text-slate-700 appearance-none cursor-pointer"
              value={profile.learningStyle}
              onChange={(e) => setProfile({ ...profile, learningStyle: e.target.value as LearningStyle })}
            >
              <option value="Practical">Hands-on / Practical</option>
              <option value="Visual">Visual / Diagrams</option>
              <option value="Theoretical">Deep Theory</option>
              <option value="Story-driven">Narrative / Story</option>
            </select>
          </div>
        </div>

        <div className="pt-8">
          {status === 'idle' && (
            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-[22px] font-black text-lg hover:bg-slate-800 hover:-translate-y-1 active:translate-y-0 transition-all shadow-2xl shadow-slate-200 uppercase tracking-widest"
            >
              Generate My Course
            </button>
          )}

          {status === 'generating' && (
            <button
              disabled
              className="w-full bg-slate-100 text-slate-400 py-5 rounded-[22px] font-black text-lg flex items-center justify-center gap-3 uppercase tracking-widest cursor-wait transition-all"
            >
              <div className="w-5 h-5 border-4 border-slate-300 border-t-indigo-600 rounded-full animate-spin"></div>
              Architecting Path...
            </button>
          )}

          {status === 'success' && (
            <button
              type="button"
              onClick={handleNavigate}
              className="w-full bg-indigo-600 text-white py-5 rounded-[22px] font-black text-lg hover:bg-indigo-700 hover:-translate-y-1 active:translate-y-0 transition-all shadow-2xl shadow-indigo-200 uppercase tracking-widest animate-in slide-in-from-bottom-2 duration-300"
            >
              👉 Go to Learning Module
            </button>
          )}
        </div>
      </form>

      <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-[0.3em] mt-10">
        Privacy First • Powered by Gemini 3 Pro
      </p>
    </div>
  );
};

export default Onboarding;

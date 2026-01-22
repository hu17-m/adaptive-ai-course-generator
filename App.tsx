
import React, { useState, useEffect } from 'react';
import { LearningState, UserProfile, Course } from './types';
import { loadState, saveState, clearState } from './services/persistenceService';
import { generateCourse } from './services/geminiService';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import CourseViewer from './components/CourseViewer';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [state, setState] = useState<LearningState>(loadState());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'dashboard' | 'course'>(state.user.onboarded ? 'dashboard' : 'dashboard');

  // Persistence effect
  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleOnboarding = async (profile: UserProfile) => {
    setLoading(true);
    setError(null);
    try {
      const newCourse = await generateCourse(profile);
      setState(prev => ({
        user: { ...profile, xp: prev.user.xp || 0, badges: prev.user.badges || [] },
        courses: [newCourse, ...prev.courses],
        activeCourseId: newCourse.id
      }));
      setView('course');
    } catch (err) {
      setError("Failed to generate mission. Check connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCourse = (updatedCourse: Course) => {
    // Detect if a module was just completed to award XP
    const prevCourse = state.courses.find(c => c.id === updatedCourse.id);
    let xpGain = 0;
    
    updatedCourse.modules.forEach((mod, idx) => {
      const prevMod = prevCourse?.modules[idx];
      if (mod.completed && !prevMod?.completed) {
        // Award XP: 100 for completion + score bonus
        xpGain += 100;
        xpGain += (mod.score || 0);
      }
    });

    awardXP(xpGain, updatedCourse);
  };

  const awardXP = (xp: number, updatedCourse?: Course) => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, xp: (prev.user.xp || 0) + xp },
      courses: updatedCourse 
        ? prev.courses.map(c => c.id === updatedCourse.id ? updatedCourse : c)
        : prev.courses
    }));
  };

  const handleResumeCourse = (courseId: string) => {
    setState(prev => ({ ...prev, activeCourseId: courseId }));
    setView('course');
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout? This will clear your current learning progress and allow a new user to start onboarding.")) {
      clearState();
      window.location.reload();
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-32 animate-pulse">
          <div className="relative">
            <div className="w-24 h-24 border-[12px] border-slate-100 border-t-indigo-600 rounded-full animate-spin mb-10 shadow-inner"></div>
            <div className="absolute top-0 left-0 w-24 h-24 border-[12px] border-transparent border-b-violet-500 rounded-full animate-spin-slow"></div>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Initializing Mission...</h2>
          <p className="text-slate-500 mt-4 text-xl font-bold uppercase tracking-widest opacity-60">Synchronizing with Gemini AI</p>
        </div>
      );
    }

    if (!state.user.onboarded) {
      return (
        <div className="py-10">
          <Onboarding onComplete={handleOnboarding} />
          {error && (
            <div className="mt-10 max-w-md mx-auto bg-red-50 text-red-600 p-6 rounded-[32px] text-center border-2 border-red-100 font-black shadow-lg">
              {error}
            </div>
          )}
        </div>
      );
    }

    if (view === 'dashboard') {
      return (
        <Dashboard 
          courses={state.courses} 
          user={state.user}
          onResumeCourse={handleResumeCourse}
          onNewCourse={() => setState(p => ({ ...p, user: { ...p.user, onboarded: false } }))}
        />
      );
    }

    const activeCourse = state.courses.find(c => c.id === state.activeCourseId);
    if (!activeCourse) {
      setView('dashboard');
      return null;
    }

    return (
      <CourseViewer 
        course={activeCourse} 
        profile={state.user}
        onUpdateCourse={handleUpdateCourse}
        onExit={() => setView('dashboard')}
        onAwardXP={(xp) => awardXP(xp)}
      />
    );
  };

  return (
    <Layout 
      userName={state.user.name} 
      xp={state.user.xp}
      onLogout={handleLogout} 
      onGoToDashboard={() => setView('dashboard')}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;

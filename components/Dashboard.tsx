
import React from 'react';
import { Course, UserProfile } from '../types';

interface DashboardProps {
  courses: Course[];
  user: UserProfile;
  onResumeCourse: (id: string) => void;
  onNewCourse: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ courses, user, onResumeCourse, onNewCourse }) => {
  const activeCourse = courses[0];
  const history = courses.slice(1);
  const userLevel = Math.floor(user.xp / 500) + 1;

  const calculateProgress = (course: Course) => {
    const completed = course.modules.filter(m => m.completed).length;
    return Math.round((completed / course.modules.length) * 100);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Player Profile Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-indigo-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Mastery Level {userLevel}</span>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{user.xp} Total XP Earned</span>
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight">Welcome back, {user.name}</h2>
            <p className="text-slate-400 max-w-md mb-8">Your path to mastering <strong>{user.goal}</strong> is {activeCourse ? calculateProgress(activeCourse) : 0}% complete.</p>
            <div className="flex gap-4">
              <button 
                onClick={onNewCourse}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-black text-sm transition-all shadow-xl shadow-indigo-900/40"
              >
                Start New Campaign
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Achievements</h3>
          <div className="grid grid-cols-2 gap-4">
             <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                <div className={`text-2xl mb-1 ${user.xp > 0 ? 'opacity-100' : 'opacity-20 grayscale'}`}>🎓</div>
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Starter</span>
             </div>
             <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                <div className={`text-2xl mb-1 ${user.xp > 1000 ? 'opacity-100' : 'opacity-20 grayscale'}`}>🔥</div>
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Consistent</span>
             </div>
             <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                <div className={`text-2xl mb-1 ${courses.some(c => calculateProgress(c) === 100) ? 'opacity-100' : 'opacity-20 grayscale'}`}>🏆</div>
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Master</span>
             </div>
             <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                <div className={`text-2xl mb-1 opacity-20 grayscale`}>⚡</div>
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Speedrun</span>
             </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-black text-slate-800 tracking-tight">Active Campaign</h3>
        {activeCourse ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl hover:scale-[1.01] transition-all">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-2xl font-black text-slate-800">{activeCourse.title}</h4>
                  <p className="text-slate-500 mt-1">{activeCourse.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-indigo-600 leading-none">{calculateProgress(activeCourse)}%</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Completion</div>
                </div>
              </div>
              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden mb-8">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${calculateProgress(activeCourse)}%` }} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {activeCourse.modules.map((m, i) => (
                  <div key={m.id} className={`p-4 rounded-2xl border ${m.completed ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-slate-400 uppercase">Mission {i + 1}</span>
                      {m.completed && <span className="text-indigo-600 font-bold text-[10px]">READY</span>}
                    </div>
                    <div className="font-bold text-slate-700 mt-1 truncate">{m.title}</div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => onResumeCourse(activeCourse.id)}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 uppercase tracking-widest text-sm"
              >
                Continue Mission
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-3xl p-12 text-center">
            <p className="text-slate-500 font-bold">No active learning missions.</p>
          </div>
        )}
      </div>

      {history.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-800 tracking-tight">Campaign History</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {history.map(course => (
              <div key={course.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between hover:bg-slate-50 transition-colors group">
                <div>
                  <h5 className="font-black text-slate-800">{course.title}</h5>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{calculateProgress(course)}% Done</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">•</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{new Date(course.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <button 
                  onClick={() => onResumeCourse(course.id)}
                  className="bg-slate-100 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
                >
                  →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

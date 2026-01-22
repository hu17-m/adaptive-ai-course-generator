
import React, { useState } from 'react';
import { GameMission } from '../types';

interface LearningGameProps {
  mission: GameMission;
  onComplete: (xp: number) => void;
  onClose: () => void;
}

const LearningGame: React.FC<LearningGameProps> = ({ mission, onComplete, onClose }) => {
    if (
    !mission ||
    !mission.question ||
    !Array.isArray(mission.options) ||
    mission.options.length === 0 ||
    typeof mission.correctAnswer !== "number"
  ) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 text-white">
        <div className="bg-white text-slate-800 p-8 rounded-2xl max-w-md text-center">
          <h3 className="font-black text-xl mb-2">⚠️ Mission not ready</h3>
          <p className="text-sm opacity-80 mb-6">
            The AI returned an incomplete mission. Please try again.
          </p>
          <button
            onClick={onClose}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleFinish = () => {
    // Award XP only after the final interaction
    const xp = selected === mission.correctAnswer ? mission.xpReward : Math.floor(mission.xpReward / 2);
    onComplete(xp);
    onClose();
  };

  const isCorrectChoice = selected === mission.correctAnswer;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2 py-1 rounded">Interactive Challenge</span>
            <h3 className="text-2xl font-black mt-2">Active Mission</h3>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">✕</button>
        </div>

        <div className="p-8 sm:p-12 space-y-8">
          {/* Question Text */}
          <p className="text-xl font-bold text-slate-800 leading-tight">{mission.question}</p>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-4">
            {mission.options.map((option, idx) => {
              const isSelected = selected === idx;
              const isCorrect = idx === mission.correctAnswer;
              
              // Dynamic styling for selection and evaluation phases
              let buttonStyle = 'border-slate-50 hover:border-slate-100 bg-slate-50';
              if (!showFeedback) {
                if (isSelected) buttonStyle = 'border-indigo-600 bg-indigo-50 shadow-lg scale-[1.02]';
              } else {
                if (isCorrect) buttonStyle = 'border-green-500 bg-green-50 scale-[1.02] shadow-lg shadow-green-100';
                else if (isSelected) buttonStyle = 'border-red-500 bg-red-50 scale-[0.98] opacity-80';
                else buttonStyle = 'border-slate-50 opacity-40 grayscale-[0.5]';
              }

              return (
                <button
                  key={idx}
                  disabled={showFeedback}
                  onClick={() => setSelected(idx)}
                  className={`p-5 rounded-2xl text-left border-4 transition-all group ${buttonStyle}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-black transition-all ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-300'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-bold text-slate-700">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Evaluation Feedback */}
          {showFeedback && (
            <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
              <div className={`p-6 rounded-2xl ${
                isCorrectChoice ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{isCorrectChoice ? '🎯' : '💪'}</span>
                  <p className="font-black uppercase text-xs">
                    {isCorrectChoice ? 'Nice move! You earned XP' : 'Good try! Let’s learn and retry'}
                  </p>
                </div>
                <p className="text-sm font-medium opacity-90">{mission.feedback}</p>
              </div>
              
              <div className="flex justify-center">
                <button
                  onClick={handleFinish}
                  className="text-slate-400 hover:text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] transition-all py-2 hover:underline"
                >
                  Exit Challenge & Continue Learning
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end pt-4">
            {!showFeedback ? (
              <button
                disabled={selected === null}
                onClick={() => setShowFeedback(true)}
                className="w-full sm:w-auto bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-slate-800 transition-all uppercase tracking-widest text-sm disabled:opacity-20 shadow-xl shadow-slate-200"
              >
                Submit Action
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm shadow-xl shadow-indigo-200"
              >
                Claim {isCorrectChoice ? mission.xpReward : Math.floor(mission.xpReward / 2)} XP →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningGame;

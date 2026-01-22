
import React, { useState } from 'react';
import { Module, QuizQuestion } from '../types';

interface QuizProps {
  module: Module;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const Quiz: React.FC<QuizProps> = ({ module, onComplete, onBack }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const currentQuestion = module.quiz[currentQuestionIdx];
  const isLastQuestion = currentQuestionIdx === module.quiz.length - 1;

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIdx] = idx;
    setSelectedAnswers(newAnswers);
  };

  const checkAnswer = () => {
    const isCorrect = selectedAnswers[currentQuestionIdx] === currentQuestion.correctAnswerIndex;
    if (isCorrect) setCorrectCount(prev => prev + 1);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      const finalScore = Math.round((correctCount / module.quiz.length) * 100);
      onComplete(finalScore);
    } else {
      setShowFeedback(false);
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-slate-200 animate-in zoom-in-95 duration-300">
      <div className="flex justify-between items-center mb-10">
        <button onClick={onBack} className="text-slate-400 hover:text-indigo-600 flex items-center gap-1 text-[10px] font-black uppercase tracking-widest">
          ← Retreat to Theory
        </button>
        <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest">Challenge {currentQuestionIdx + 1}/{module.quiz.length}</span>
      </div>

      <div className="space-y-10">
        <h3 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">{currentQuestion.question}</h3>
        
        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`p-6 rounded-3xl text-left border-4 transition-all group ${
                selectedAnswers[currentQuestionIdx] === idx
                  ? showFeedback
                    ? idx === currentQuestion.correctAnswerIndex
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-indigo-600 bg-indigo-50 shadow-xl'
                  : 'border-slate-50 hover:border-slate-100 bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black transition-all ${
                   selectedAnswers[currentQuestionIdx] === idx ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400 group-hover:bg-slate-200'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="font-bold text-slate-700 text-lg">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {showFeedback && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
            <div className={`p-8 rounded-3xl ${
              selectedAnswers[currentQuestionIdx] === currentQuestion.correctAnswerIndex
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              <p className="font-black uppercase tracking-widest text-sm mb-2">
                {selectedAnswers[currentQuestionIdx] === currentQuestion.correctAnswerIndex ? 'Critical Success!' : 'Mission Failed!'}
              </p>
              <p className="text-lg font-medium leading-relaxed opacity-90">{currentQuestion.explanation}</p>
            </div>
            
            <div className="flex justify-center">
              <button
                onClick={onBack}
                className="text-slate-400 hover:text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] transition-all py-2 hover:underline"
              >
                Exit Challenge & Continue Learning
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-6">
          {!showFeedback ? (
            <button
              disabled={selectedAnswers[currentQuestionIdx] === undefined}
              onClick={checkAnswer}
              className="w-full sm:w-auto bg-slate-900 text-white px-12 py-4 rounded-2xl font-black disabled:opacity-20 transition-all uppercase tracking-widest text-sm shadow-xl shadow-slate-200"
            >
              Confirm Choice
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="w-full sm:w-auto bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm shadow-xl shadow-indigo-200"
            >
              {isLastQuestion ? 'Finalize Boss Quiz' : 'Next Challenge →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;

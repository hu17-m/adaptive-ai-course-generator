import React, { useState, useEffect } from 'react';
import { Course, UserProfile } from '../types';
import Quiz from './Quiz';
import Tutor from './Tutor';
import { translateText, generateConceptImage } from '../services/geminiService';

interface CourseViewerProps {
  course: Course;
  profile: UserProfile;
  onUpdateCourse: (course: Course) => void;
  onExit: () => void;
  onAwardXP: (xp: number) => void;
}

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'French', 'Spanish', 'German', 'Japanese'];

const CourseViewer: React.FC<CourseViewerProps> = ({
  course,
  profile,
  onUpdateCourse,
  onExit
}) => {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [currentMission, setCurrentMission] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [language, setLanguage] = useState('English');
  const [translatedContent, setTranslatedContent] = useState('');
  const [missionImage, setMissionImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const currentModule = course.modules?.[activeModuleIndex];

  // ✅ SAFE MISSION SPLIT (THIS FIXES EVERYTHING)
  const missions = React.useMemo(() => {
    if (!currentModule?.content) return ['Content is loading...'];

    const parts = currentModule.content
      .split('---MISSION_SPLIT---')
      .map(p => p.trim())
      .filter(Boolean);

    return parts.length > 0 ? parts : ['Content is loading...'];
  }, [currentModule]);

  const currentText = missions[currentMission] ?? missions[0];

  useEffect(() => {
    setCurrentMission(0);
  }, [activeModuleIndex]);

  useEffect(() => {
    const load = async () => {
      setMissionImage(null);
      setIsGeneratingImage(true);
      setIsTranslating(true);

      try {
        const translated =
          language === 'English'
            ? currentText
            : await translateText(currentText, language);

        setTranslatedContent(translated);

        const img = await generateConceptImage(currentText);
        setMissionImage(img);
      } catch {
        setTranslatedContent(currentText);
      } finally {
        setIsGeneratingImage(false);
        setIsTranslating(false);
      }
    };

    load();
  }, [currentMission, activeModuleIndex, language]);

  if (!currentModule) {
    return <div className="p-10 text-center">Loading course…</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pb-20">
      {/* Sidebar */}
      <div className="lg:col-span-1 space-y-4">
        <button onClick={onExit} className="text-sm text-slate-400">← Exit Mission</button>

        <div className="bg-white p-6 rounded-2xl">
          {course.modules.map((mod, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveModuleIndex(idx);
                setShowQuiz(false);
              }}
              className={`block w-full text-left p-3 rounded-xl ${
                idx === activeModuleIndex ? 'bg-indigo-100' : ''
              }`}
            >
              {mod.title}
            </button>
          ))}
        </div>

        <select
          value={language}
          onChange={e => setLanguage(e.target.value)}
          className="w-full p-2 rounded-xl"
        >
          {LANGUAGES.map(l => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 bg-white rounded-3xl overflow-hidden shadow">
        {!showQuiz ? (
          <>
            <div className="bg-slate-900 text-white p-10">
              <h2 className="text-4xl font-black">{currentModule.title}</h2>
              <p className="text-sm opacity-70">
                Part {currentMission + 1} of {missions.length}
              </p>
            </div>

            <div className="p-12 space-y-10">
              {/* Image */}
              <div className="min-h-[250px] flex items-center justify-center bg-slate-50 rounded-2xl">
                {isGeneratingImage ? 'Generating visual…' : missionImage ? (
                  <img src={missionImage} className="rounded-xl" />
                ) : '✨'}
              </div>

              {/* Text */}
              <div className="text-xl leading-relaxed whitespace-pre-wrap">
                {isTranslating ? 'Translating…' : translatedContent}
              </div>

              {/* Navigation */}
              <div className="flex justify-between">
                <button
                  disabled={currentMission === 0}
                  onClick={() => setCurrentMission(m => m - 1)}
                >
                  ← Previous
                </button>

                {currentMission < missions.length - 1 ? (
                  <button onClick={() => setCurrentMission(m => m + 1)}>
                    Next →
                  </button>
                ) : (
                  <button onClick={() => setShowQuiz(true)}>
                    Start Quiz
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <Quiz
            module={currentModule}
            onComplete={() => setShowQuiz(false)}
            onBack={() => setShowQuiz(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CourseViewer;

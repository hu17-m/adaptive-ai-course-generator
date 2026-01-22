import { UserProfile, Course, GameMission } from "../types";

/* ===============================
   ✅ STABLE FALLBACK COURSE
   =============================== */

export const generateCourse = async (
  profile: UserProfile
): Promise<Course> => {
  return {
    id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
    title: `Master ${profile.goal}`,
    description: `A personalized ${profile.level}-level course focused on ${profile.learningStyle} learning.`,
    modules: [
      {
        id: "mod-1",
        title: "Foundations",
        content:
          "Introduction to core concepts\n---MISSION_SPLIT---\nReal-world examples\n---MISSION_SPLIT---\nDeep technical understanding",
        completed: false,
        quiz: []
      },
      {
        id: "mod-2",
        title: "Applied Learning",
        content:
          "Hands-on applications\n---MISSION_SPLIT---\nCase studies\n---MISSION_SPLIT---\nBest practices",
        completed: false,
        quiz: []
      },
      {
        id: "mod-3",
        title: "Advanced Concepts",
        content:
          "Advanced ideas\n---MISSION_SPLIT---\nIndustry usage\n---MISSION_SPLIT---\nExpert tips",
        completed: false,
        quiz: []
      }
    ]
  };
};

/* ===============================
   ✅ OTHER FUNCTIONS (SAFE)
   =============================== */

export const getTutorExplanation = async (): Promise<string> => {
  return "Tutor assistance will be enabled in the next iteration.";
};

export const translateText = async (text: string): Promise<string> => {
  return text;
};

export const generateConceptImage = async (): Promise<string | null> => {
  return null;
};

export const generateLearningGame = async (): Promise<GameMission> => {
  return {
    type: "scenario",
    question: "Which approach is best?",
    options: ["Option A", "Option B"],
    correctAnswer: 0,
    feedback: "Great choice!",
    xpReward: 10
  };
};

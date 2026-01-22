
import { LearningState, UserProfile, Course } from "../types";

const STORAGE_KEY = "adaptive_ai_learning_state";

const initialProfile: UserProfile = {
  name: "",
  goal: "",
  level: "Beginner",
  learningStyle: "Visual",
  onboarded: false,
  xp: 0,
  badges: []
};

export const loadState = (): LearningState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse stored state", e);
    }
  }
  return {
    user: initialProfile,
    courses: [],
    activeCourseId: null
  };
};

export const saveState = (state: LearningState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const clearState = () => {
  localStorage.removeItem(STORAGE_KEY);
};

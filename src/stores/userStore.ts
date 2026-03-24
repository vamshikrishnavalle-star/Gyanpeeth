import { create } from 'zustand';

interface UserState {
  language: 'english' | 'hindi' | 'bilingual';
  examStage: string;
  dailyGoalHours: number;
  setLanguage: (lang: 'english' | 'hindi' | 'bilingual') => void;
  setExamStage: (stage: string) => void;
  setDailyGoalHours: (hours: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
  language: 'english',
  examStage: 'beginner',
  dailyGoalHours: 4,
  setLanguage: (lang) => set({ language: lang }),
  setExamStage: (stage) => set({ examStage: stage }),
  setDailyGoalHours: (hours) => set({ dailyGoalHours: hours }),
}));

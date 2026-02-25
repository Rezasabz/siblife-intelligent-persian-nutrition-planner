import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserStats, calculateBMR, calculateTDEE, calculateMacros } from './calculator';
import { WeeklyPlan, WeightLog } from './types';
import { chatService } from './chat';
interface AppState {
  profile: UserProfile | null;
  stats: UserStats | null;
  mealPlan: WeeklyPlan | null;
  weightLogs: WeightLog[];
  isGenerating: boolean;
  hasCompletedOnboarding: boolean;
  setProfile: (profile: UserProfile) => void;
  setMealPlan: (plan: WeeklyPlan) => void;
  addWeightLog: (weight: number) => void;
  generateAIPlan: () => Promise<void>;
  resetApp: () => void;
}
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: null,
      stats: null,
      mealPlan: null,
      weightLogs: [],
      isGenerating: false,
      hasCompletedOnboarding: false,
      setProfile: (profile: UserProfile) => {
        const bmr = calculateBMR(profile);
        const tdee = calculateTDEE(bmr, profile.activityLevel);
        const macros = calculateMacros(tdee, profile.goal);
        set({
          profile,
          stats: { bmr, tdee, macros },
          hasCompletedOnboarding: true,
        });
      },
      setMealPlan: (mealPlan: WeeklyPlan) => set({ mealPlan }),
      addWeightLog: (weight: number) => {
        const newLog: WeightLog = {
          date: new Date().toISOString(),
          weight: weight
        };
        set((state) => ({
          weightLogs: [...state.weightLogs, newLog]
        }));
      },
      generateAIPlan: async () => {
        const state = get();
        if (!state.profile || !state.stats) return;
        set({ isGenerating: true });
        const prompt = `
          Generate a 7-day Persian meal plan in JSON format for ${state.profile.name}.
          Target Calories: ${state.stats.macros.calories} kcal.
          Goal: ${state.profile.goal}.
          Macros: P:${state.stats.macros.protein}g, C:${state.stats.macros.carbs}g, F:${state.stats.macros.fats}g.
          Return ONLY valid JSON with this structure:
          {
            "days": [
              {
                "dayName": "شنبه",
                "totalCalories": 2000,
                "meals": {
                  "breakfast": { "name": "...", "calories": 400, "protein": 20, "carbs": 50, "fat": 10, "description": "...", "ingredients": [{"name": "...", "amount": "..."}] },
                  "lunch": { ... },
                  "dinner": { ... },
                  "snack": { ... }
                }
              }
            ]
          }
          Foods must be Persian.
        `;
        try {
          const response = await chatService.sendMessage(prompt);
          if (response.success && response.data?.messages) {
            const lastMsg = response.data.messages[response.data.messages.length - 1];
            const content = lastMsg.content;
            // Robust JSON extraction
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            const jsonStr = jsonMatch ? jsonMatch[0] : content;
            const plan: WeeklyPlan = JSON.parse(jsonStr);
            set({ mealPlan: plan, isGenerating: false });
          }
        } catch (error) {
          console.error("AI Generation failed", error);
          set({ isGenerating: false });
        }
      },
      resetApp: () => set({
        profile: null,
        stats: null,
        mealPlan: null,
        weightLogs: [],
        isGenerating: false,
        hasCompletedOnboarding: false
      }),
    }),
    {
      name: 'siblife-storage-v3',
    }
  )
);
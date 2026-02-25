import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserStats, calculateBMR, calculateTDEE, calculateMacros } from './calculator';
import { WeeklyPlan } from './types';
import { chatService } from './chat';
interface AppState {
  profile: UserProfile | null;
  stats: UserStats | null;
  mealPlan: WeeklyPlan | null;
  isGenerating: boolean;
  hasCompletedOnboarding: boolean;
  setProfile: (profile: UserProfile) => void;
  setMealPlan: (plan: WeeklyPlan) => void;
  generateAIPlan: () => Promise<void>;
  resetApp: () => void;
}
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: null,
      stats: null,
      mealPlan: null,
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
      generateAIPlan: async () => {
        const state = get();
        if (!state.profile || !state.stats) return;
        set({ isGenerating: true });
        const prompt = `
          Based on these metrics:
          Name: ${state.profile.name}
          Goal: ${state.profile.goal} (lose/maintain/gain)
          TDEE: ${state.stats.tdee} kcal
          Target Calories: ${state.stats.macros.calories} kcal
          Macros: Protein ${state.stats.macros.protein}g, Carbs ${state.stats.macros.carbs}g, Fats ${state.stats.macros.fats}g
          Generate a 7-day Persian meal plan in JSON format.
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
          Ensure foods are Persian (Sangak, Noon-Paneer, Kabab, Khoresht, etc.).
        `;
        try {
          const response = await chatService.sendMessage(prompt);
          if (response.success && response.data?.messages) {
            const lastMsg = response.data.messages[response.data.messages.length - 1];
            const content = lastMsg.content;
            // Basic JSON extraction from markdown if necessary
            const jsonStr = content.includes('```json') 
              ? content.split('```json')[1].split('```')[0] 
              : content;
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
        isGenerating: false, 
        hasCompletedOnboarding: false 
      }),
    }),
    {
      name: 'siblife-storage-v2',
    }
  )
);
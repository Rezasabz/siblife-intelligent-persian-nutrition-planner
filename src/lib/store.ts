import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserStats, calculateBMR, calculateTDEE, calculateMacros } from './calculator';
import { WeeklyPlan, WeightLog } from './types';
import { chatService } from './chat';
import { DEFAULT_PERSIAN_PLAN } from './fallback-data';
import { toast } from 'sonner';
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
        const profile = get().profile;
        const stats = get().stats;
        if (!profile || !stats || get().isGenerating) return;
        set({ isGenerating: true });
        const prompt = `
          Generate a 7-day Persian meal plan for ${profile.name}.
          Target Calories: ${stats.macros.calories} kcal.
          Goal: ${profile.goal}.
          Macros: P:${stats.macros.protein}g, C:${stats.macros.carbs}g, F:${stats.macros.fats}g.
          STRICT REQUIREMENT: Return ONLY a valid JSON object. 
          Use traditional Persian dishes: Sangak, Barbari, Omelette, Ghormeh Sabzi, Gheimeh, Joojeh, etc.
          Format:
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
            ],
            "goal": "${profile.goal}",
            "generatedAt": ${Date.now()}
          }
        `;
        try {
          const response = await chatService.sendMessage(prompt);
          if (response.success && response.data?.messages) {
            const lastMsg = response.data.messages[response.data.messages.length - 1];
            const content = lastMsg.content;
            // Robust JSON extraction using first '{' and last '}'
            const startIdx = content.indexOf('{');
            const endIdx = content.lastIndexOf('}');
            if (startIdx === -1 || endIdx === -1) throw new Error('No JSON block found');
            const jsonStr = content.substring(startIdx, endIdx + 1);
            const plan: WeeklyPlan = JSON.parse(jsonStr);
            if (!plan.days || !Array.isArray(plan.days) || plan.days.length === 0) {
              throw new Error('Invalid plan structure');
            }
            set({ mealPlan: plan, isGenerating: false });
            toast.success('برنامه غذایی شما با موفقیت آماده شد!');
          } else {
            throw new Error('API Response Unsuccessful');
          }
        } catch (error) {
          console.error("AI Generation failed:", error);
          set({ mealPlan: DEFAULT_PERSIAN_PLAN, isGenerating: false });
          toast.error('خطا در تولید هوشمند. از برنامه پیش‌فرض استفاده شد.');
        } finally {
          set({ isGenerating: false });
        }
      },
      resetApp: () => {
        set({
          profile: null,
          stats: null,
          mealPlan: null,
          weightLogs: [],
          isGenerating: false,
          hasCompletedOnboarding: false
        });
        toast.info('تمامی اطلاعات پاک شد.');
      },
    }),
    {
      name: 'siblife-storage-v6',
    }
  )
);
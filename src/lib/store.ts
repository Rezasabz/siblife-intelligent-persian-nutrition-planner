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
        if (!profile || !stats) return;
        set({ isGenerating: true });
        const prompt = `
          Generate a 7-day Persian meal plan for ${profile.name}.
          Target Calories: ${stats.macros.calories} kcal.
          Goal: ${profile.goal}.
          Macros: P:${stats.macros.protein}g, C:${stats.macros.carbs}g, F:${stats.macros.fats}g.
          RETURN ONLY A VALID JSON OBJECT. NO MARKDOWN BACKTICKS, NO EXPLANATIONS.
          The response must be valid JSON parseable by JSON.parse().
          Structure:
          {
            "days": [
              {
                "dayName": "شنبه",
                "totalCalories": 2000,
                "meals": {
                  "breakfast": { "name": "...", "calories": 400, "protein": 20, "carbs": 50, "fat": 10, "description": "...", "ingredients": [{"name": "...", "amount": "..."}] },
                  "lunch": { "name": "...", "calories": 700, "protein": 40, "carbs": 80, "fat": 20, "description": "...", "ingredients": [...] },
                  "dinner": { ... },
                  "snack": { ... }
                }
              }
            ],
            "goal": "...",
            "generatedAt": ${Date.now()}
          }
          Use traditional Persian dishes: Sangak, Barbari, Omelette, Ghormeh Sabzi, Gheimeh, Joojeh, etc.
        `;
        try {
          const response = await chatService.sendMessage(prompt);
          if (response.success && response.data?.messages) {
            const lastMsg = response.data.messages[response.data.messages.length - 1];
            const content = lastMsg.content;
            // Clean markdown blocks if AI hallucinations occur
            const jsonStr = content.replace(/```json|```/g, '').trim();
            const plan: WeeklyPlan = JSON.parse(jsonStr);
            set({ mealPlan: plan, isGenerating: false });
            toast.success('برنامه غذایی شما با م��فقیت آماده شد!');
          } else {
            throw new Error('API Response Unsuccessful');
          }
        } catch (error) {
          console.error("AI Generation failed, using fallback", error);
          set({ mealPlan: DEFAULT_PERSIAN_PLAN, isGenerating: false });
          toast.error('خطا در ارتبا�� با هوش مصنوعی. از برنامه پیشنهادی پیش‌فرض استفاده شد.');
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
        toast.info('تمامی ��طلاعات پاک شد.');
      },
    }),
    {
      name: 'siblife-storage-v5',
    }
  )
);
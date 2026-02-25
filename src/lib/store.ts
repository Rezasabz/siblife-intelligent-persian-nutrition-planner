import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserStats, calculateBMR, calculateTDEE, calculateMacros } from './calculator';
interface AppState {
  profile: UserProfile | null;
  stats: UserStats | null;
  hasCompletedOnboarding: boolean;
  setProfile: (profile: UserProfile) => void;
  resetApp: () => void;
}
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      stats: null,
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
      resetApp: () => set({ profile: null, stats: null, hasCompletedOnboarding: false }),
    }),
    {
      name: 'siblife-storage',
    }
  )
);
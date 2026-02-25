export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'extra_active';
export type Goal = 'lose' | 'maintain' | 'gain';
export interface UserProfile {
  age: number;
  weight: number;
  height: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
  name: string;
}
export interface UserStats {
  bmr: number;
  tdee: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
    calories: number;
  };
}
export const calculateBMR = (profile: UserProfile): number => {
  const { weight, height, age, gender } = profile;
  // Harris-Benedict Equation
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  }
  return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
};
export const calculateTDEE = (bmr: number, activity: ActivityLevel): number => {
  const factors: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    extra_active: 1.9,
  };
  return Math.round(bmr * factors[activity]);
};
export const calculateMacros = (tdee: number, goal: Goal): UserStats['macros'] => {
  let targetCalories = tdee;
  if (goal === 'lose') targetCalories -= 500;
  if (goal === 'gain') targetCalories += 500;
  // Simple macro split: 30% Protein, 45% Carbs, 25% Fat
  return {
    protein: Math.round((targetCalories * 0.3) / 4),
    carbs: Math.round((targetCalories * 0.45) / 4),
    fats: Math.round((targetCalories * 0.25) / 9),
    calories: targetCalories
  };
};
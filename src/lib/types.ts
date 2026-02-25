import { UserProfile, UserStats } from './calculator';
export interface Ingredient {
  name: string;
  amount: string;
}
export interface Meal {
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
  ingredients: Ingredient[];
}
export interface DayPlan {
  dayName: string;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snack: Meal;
  };
  totalCalories: number;
}
export interface WeeklyPlan {
  days: DayPlan[];
  generatedAt: number;
  goal: string;
}
export interface WeightLog {
  date: string;
  weight: number;
}
export type { UserProfile, UserStats };
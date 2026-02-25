import React from 'react';
import { Meal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coffee, Utensils, Moon, Apple, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
interface MealDetailCardProps {
  meal: Meal;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}
const typeConfig = {
  breakfast: { icon: Coffee, label: 'صبحانه', color: 'text-orange-500', bg: 'bg-orange-50' },
  lunch: { icon: Utensils, label: 'ناهار', color: 'text-blue-500', bg: 'bg-blue-50' },
  dinner: { icon: Moon, label: 'شام', color: 'text-purple-500', bg: 'bg-purple-50' },
  snack: { icon: Apple, label: 'میان‌وعده', color: 'text-green-500', bg: 'bg-green-50' },
};
export function MealDetailCard({ meal, type }: MealDetailCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  return (
    <Card className="illustrative-card overflow-hidden group">
      <div className={`h-2 w-full ${config.bg.replace('bg-', 'bg-')}`} style={{ backgroundColor: `var(--${type})` }} />
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start mb-2">
          <div className={`p-2 rounded-xl ${config.bg} ${config.color}`}>
            <Icon size={20} />
          </div>
          <Badge variant="secondary" className="font-bold">{meal.calories} کـالری</Badge>
        </div>
        <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">
          {meal.name}
        </CardTitle>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1 min-h-[2.5rem]">
          {meal.description}
        </p>
      </CardHeader>
      <CardContent className="p-5 pt-0 space-y-4">
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-dashed">
          <div className="text-center">
            <div className="text-[10px] text-muted-foreground mb-1">پروتئین</div>
            <div className="font-bold text-sm">{meal.protein}g</div>
          </div>
          <div className="text-center border-x">
            <div className="text-[10px] text-muted-foreground mb-1">کربو</div>
            <div className="font-bold text-sm">{meal.carbs}g</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-muted-foreground mb-1">چربی</div>
            <div className="font-bold text-sm">{meal.fat}g</div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
            <span>ترکیبات ا��لی:</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger><Info size={14} className="opacity-50" /></TooltipTrigger>
                <TooltipContent>اندازه‌ها تقریبی است</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {meal.ingredients.slice(0, 3).map((ing, i) => (
              <Badge key={i} variant="outline" className="text-[10px] font-normal py-0">
                {ing.name}
              </Badge>
            ))}
            {meal.ingredients.length > 3 && (
              <span className="text-[10px] text-muted-foreground self-center">+{meal.ingredients.length - 3} مور��</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
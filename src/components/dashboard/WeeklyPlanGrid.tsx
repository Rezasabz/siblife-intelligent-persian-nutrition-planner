import React, { useState } from 'react';
import { WeeklyPlan, DayPlan } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MealDetailCard } from './MealDetailCard';
import { motion } from 'framer-motion';
interface WeeklyPlanGridProps {
  plan: WeeklyPlan;
}
export function WeeklyPlanGrid({ plan }: WeeklyPlanGridProps) {
  const [activeDay, setActiveDay] = useState(plan.days[0].dayName);
  return (
    <div className="space-y-6">
      <Tabs defaultValue={activeDay} onValueChange={setActiveDay} className="w-full">
        <div className="overflow-x-auto pb-4 no-scrollbar">
          <TabsList className="inline-flex w-auto p-1 bg-muted/50 rounded-2xl h-14">
            {plan.days.map((day) => (
              <TabsTrigger 
                key={day.dayName} 
                value={day.dayName}
                className="rounded-xl px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm font-bold h-12 transition-all"
              >
                {day.dayName}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {plan.days.map((day) => (
          <TabsContent key={day.dayName} value={day.dayName} className="mt-6">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
            >
              <MealDetailCard meal={day.meals.breakfast} type="breakfast" />
              <MealDetailCard meal={day.meals.lunch} type="lunch" />
              <MealDetailCard meal={day.meals.dinner} type="dinner" />
              <MealDetailCard meal={day.meals.snack} type="snack" />
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
import React from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Target, Zap, Utensils } from 'lucide-react';
export function NutritionSummary() {
  const stats = useAppStore(s => s.stats);
  const profile = useAppStore(s => s.profile);
  if (!stats || !profile) return null;
  const targetCals = stats.macros.calories;
  const bmi = (profile.weight / ((profile.height / 100) * (profile.height / 100))).toFixed(1);
  const metrics = [
    {
      title: 'متابولیسم پایه (BMR)',
      value: Math.round(stats.bmr),
      unit: 'کالری',
      desc: 'حداقل انرژی در استراحت',
      icon: Flame,
      color: 'text-orange-500',
      bg: 'bg-orange-50'
    },
    {
      title: 'نیاز روزانه (TDEE)',
      value: Math.round(stats.tdee),
      unit: 'کالری',
      desc: 'با احتساب فعالیت روزانه',
      icon: Zap,
      color: 'text-yellow-500',
      bg: 'bg-yellow-50'
    },
    {
      title: 'هدف روزانه',
      value: targetCals,
      unit: 'کالری',
      desc: `مناسب برای ${profile.goal === 'lose' ? 'کاهش وزن' : profile.goal === 'gain' ? 'افزایش وزن' : 'تثبیت وزن'}`,
      icon: Target,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      title: 'شاخص توده بدنی',
      value: bmi,
      unit: 'BMI',
      desc: 'وضعیت فیزیکی فعلی',
      icon: Utensils,
      color: 'text-green-500',
      bg: 'bg-green-50'
    }
  ];
  return (
    <>
      {metrics.map((m, i) => (
        <Card key={i} className="illustrative-card border-none shadow-sm hover:shadow-md text-right">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold text-muted-foreground">{m.title}</CardTitle>
            <div className={`p-2 rounded-lg ${m.bg} ${m.color} order-first`}>
              <m.icon size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold flex items-baseline gap-1 justify-end">
              <span className="text-xs font-normal text-muted-foreground">{m.unit}</span>
              {m.value}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1.5 flex items-center gap-1 justify-end">
              {m.desc}
              <span className={`w-1 h-1 rounded-full ${m.color.replace('text-', 'bg-')}`} />
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
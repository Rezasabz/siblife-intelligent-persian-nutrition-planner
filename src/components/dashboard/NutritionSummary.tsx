import React from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Target, Zap, Utensils } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
export function NutritionSummary() {
  const stats = useAppStore(s => s.stats);
  const profile = useAppStore(s => s.profile);
  const mealPlan = useAppStore(s => s.mealPlan);
  if (!stats || !profile) return null;
  const targetCals = stats.macros.calories;
  const bmi = (profile.weight / ((profile.height / 100) * (profile.height / 100))).toFixed(1);
  // Progress towards weekly/daily goal visualization logic
  const progressPercentage = mealPlan ? Math.min(100, Math.round((targetCals / stats.tdee) * 100)) : 0;
  const metrics = [
    {
      title: 'متابولیسم پایه (BMR)',
      value: Math.round(stats.bmr),
      unit: 'کالری',
      desc: 'حداقل انرژی در استراحت',
      icon: Flame,
      color: 'text-orange-500',
      bg: 'bg-orange-50',
      type: 'stat'
    },
    {
      title: 'نیاز روزانه (TDEE)',
      value: Math.round(stats.tdee),
      unit: 'کالری',
      desc: 'با احتساب فعالیت روزانه',
      icon: Zap,
      color: 'text-yellow-500',
      bg: 'bg-yellow-50',
      type: 'stat'
    },
    {
      title: 'شاخص توده بدنی',
      value: bmi,
      unit: 'BMI',
      desc: 'وضعیت ��یزیکی فعلی',
      icon: Utensils,
      color: 'text-green-500',
      bg: 'bg-green-50',
      type: 'stat'
    }
  ];
  return (
    <>
      {/* Visual Goal Card */}
      <Card className="illustrative-card border-none shadow-md bg-gradient-to-br from-primary/5 to-primary/10 text-right overflow-hidden relative">
        <div className="absolute top-2 left-2 w-16 h-16 opacity-10">
          <Target size={64} className="text-primary" />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold text-primary">هدف روزانه شما</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="text-3xl font-black text-foreground">{targetCals} <span className="text-sm font-medium text-muted-foreground">کالری</span></div>
            <p className="text-[10px] text-muted-foreground mt-1">
              مناسب برای {profile.goal === 'lose' ? 'کاهش وزن' : profile.goal === 'gain' ? 'افزایش وزن' : 'تثبیت وزن'}
            </p>
          </div>
          <div className="w-16 h-16 font-vazir">
            <CircularProgressbar
              value={progressPercentage || 0}
              text={`${progressPercentage}%`}
              styles={buildStyles({
                textSize: '24px',
                pathColor: 'hsl(var(--primary))',
                textColor: 'hsl(var(--primary))',
                trailColor: '#e2e8f0',
              })}
            />
          </div>
        </CardContent>
      </Card>
      {/* Other Stats */}
      {metrics.map((m, i) => (
        <Card key={i} className="illustrative-card border-none shadow-sm hover:shadow-md text-right">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold text-muted-foreground">{m.title}</CardTitle>
            <div className={`p-2 rounded-xl ${m.bg} ${m.color} order-first`}>
              <m.icon size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-baseline gap-1 justify-end">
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
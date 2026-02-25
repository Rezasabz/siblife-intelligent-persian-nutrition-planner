import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Target, Utensils, Zap, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { WeeklyPlanGrid } from '@/components/dashboard/WeeklyPlanGrid';
import { NutritionSummary } from '@/components/dashboard/NutritionSummary';
import { motion, AnimatePresence } from 'framer-motion';
export function DashboardPage() {
  const profile = useAppStore(s => s.profile);
  const stats = useAppStore(s => s.stats);
  const mealPlan = useAppStore(s => s.mealPlan);
  const isGenerating = useAppStore(s => s.isGenerating);
  const generateAIPlan = useAppStore(s => s.generateAIPlan);
  const resetApp = useAppStore(s => s.resetApp);
  if (!profile || !stats) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <AlertCircle className="text-muted-foreground w-12 h-12" />
        <p className="text-xl font-medium">پروفیلی پیدا نشد</p>
        <Button onClick={() => window.location.href = '/onboarding'}>ساخت پروفایل</Button>
      </div>
    );
  }
  const targetCalories = profile.goal === 'lose' ? stats.tdee - 500 : profile.goal === 'gain' ? stats.tdee + 500 : stats.tdee;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative">
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center"
          >
            <div className="max-w-md w-full p-8 text-center space-y-6">
              <div className="relative w-24 h-24 mx-auto">
                <Sparkles className="w-full h-full text-primary animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold">هوش ��صنوعی در حال آشپزی...</h2>
              <p className="text-muted-foreground">در حال تنظیم به��رین برنامه ۷ روزه بر اساس متابولیسم شما.</p>
              <div className="space-y-2">
                <Progress value={undefined} className="h-2" />
                <p className="text-xs text-muted-foreground italic">نکت��: مصرف فیبر به سیری طولانی‌تر کمک می‌کند.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">سلام، {profile.name}! 👋</h1>
          <p className="text-muted-foreground mt-2 text-lg">وضعیت ��تابولیک و برنامه تغذیه هوشمند شما.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-xl h-12 w-12 text-muted-foreground hover:text-destructive"
            onClick={() => { if(confirm('مطمئن هستید؟ تمام داده‌ها پاک خواهد شد.')) resetApp(); }}
          >
            <RefreshCw className="w-5 h-5" />
          </Button>
          <Button 
            onClick={generateAIPlan}
            disabled={isGenerating}
            className="rounded-2xl bg-primary hover:bg-primary/90 btn-bounce h-12 px-6 shadow-lg shadow-primary/20"
          >
            <Sparkles className="ml-2 w-4 h-4" />
            تولید رژیم هوشمند
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <NutritionSummary />
      </div>
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <Utensils className="text-primary w-6 h-6" />
          <h2 className="text-2xl font-bold">برنامه ۷ روزه شما</h2>
        </div>
        {mealPlan ? (
          <WeeklyPlanGrid plan={mealPlan} />
        ) : (
          <div className="p-16 text-center border-2 border-dashed rounded-[2.5rem] bg-muted/20">
            <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-muted-foreground opacity-40" />
            </div>
            <h3 className="text-xl font-bold mb-2">هنوز برنامه‌ای ندارید</h3>
            <p className="text-muted-foreground max-w-sm mx-auto mb-8">
              روی دکمه «تولید رژیم هوشمند» کلیک کنید تا هوش مصنوعی سیب لایف بر اساس کالری هدف ({targetCalories} کالری) برایتان برنامه بنویسد.
            </p>
            <Button variant="secondary" onClick={generateAIPlan} className="rounded-xl px-8">
              الان بساز
            </Button>
          </div>
        )}
      </div>
      <footer className="mt-20 py-8 border-t text-center text-muted-foreground text-sm">
        <p>سیب لایف - دستیار تغذیه پارسی. تمام حقوق محفوظ است.</p>
        <p className="mt-2 opacity-60">توجه: هوش مصنوعی ممکن است در مقادیر عددی خطا داشته باشد. همیشه با متخصص مشورت کنید.</p>
      </footer>
    </div>
  );
}
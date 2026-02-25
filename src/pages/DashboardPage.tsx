import React from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Utensils, Sparkles, RefreshCw, AlertCircle, FileDown, LineChart } from 'lucide-react';
import { WeeklyPlanGrid } from '@/components/dashboard/WeeklyPlanGrid';
import { NutritionSummary } from '@/components/dashboard/NutritionSummary';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { exportPlanToPDF } from '@/lib/export-utils';
import { toast } from 'sonner';
export function DashboardPage() {
  const navigate = useNavigate();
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
        <p className="text-xl font-medium">پروفیلی پید�� نشد</p>
        <Button onClick={() => navigate('/onboarding')}>ساخت پروفایل</Button>
      </div>
    );
  }
  const handleExport = () => {
    if (mealPlan) {
      exportPlanToPDF(mealPlan);
      toast.success('فایل PDF با موفقیت تولید شد.');
    }
  };
  const handleReset = () => {
    if (confirm('آیا از حذف تمام اطلاعات و شروع دوباره اطمینان دارید؟')) {
      resetApp();
      navigate('/');
    }
  };
  const targetCalories = stats.macros.calories;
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
              <Sparkles className="w-24 h-24 mx-auto text-primary animate-pulse" />
              <h2 className="text-2xl font-bold">��وش مصنوعی در حال تنظیم برنامه...</h2>
              <Progress value={undefined} className="h-2" />
              <p className="text-muted-foreground text-sm">در حال انتخا�� بهترین غذاهای ایرانی بر اساس متابولیسم شما.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div className="text-right">
          <h1 className="text-4xl font-bold">سلام، {profile.name}! 👋</h1>
          <p className="text-muted-foreground mt-2 text-lg">برنامه تغذیه هوشمند شما آماده است.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => navigate('/progress')} className="rounded-xl">
            <LineChart className="ml-2 w-4 h-4" /> پیشرفت
          </Button>
          <Button variant="outline" onClick={handleExport} disabled={!mealPlan} className="rounded-xl">
            <FileDown className="ml-2 w-4 h-4" /> خروجی PDF
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl h-10 w-10 text-muted-foreground hover:text-destructive"
            onClick={handleReset}
          >
            <RefreshCw className="w-5 h-5" />
          </Button>
          <Button
            onClick={generateAIPlan}
            disabled={isGenerating}
            className="rounded-xl bg-primary hover:bg-primary/90"
          >
            <Sparkles className="ml-2 w-4 h-4" /> رژیم جدید
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <NutritionSummary />
      </div>
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <Utensils className="text-primary w-6 h-6" />
          <h2 className="text-2xl font-bold">برنامه ۷ روزه</h2>
        </div>
        {mealPlan ? (
          <WeeklyPlanGrid plan={mealPlan} />
        ) : (
          <div className="p-16 text-center border-2 border-dashed rounded-[2.5rem] bg-muted/20">
            <h3 className="text-xl font-bold mb-2">هنوز برنامه‌ای ندارید</h3>
            <p className="text-muted-foreground mb-8">روی «رژیم جدید» کلیک کنید تا برنامه برای {targetCalories} کالری تولید شود.</p>
            <Button onClick={generateAIPlan} className="rounded-xl px-8">همین حالا بساز</Button>
          </div>
        )}
      </div>
      <div className="mt-12 p-6 bg-accent rounded-2xl text-center text-xs text-muted-foreground">
        نکته: تعداد درخواست‌ها به هوش مصنوعی محدود است. لطفاً در استفاده از دکمه «رژیم جدید» دقت فرمایید.
      </div>
    </div>
  );
}
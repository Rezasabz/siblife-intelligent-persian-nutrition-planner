import React from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Flame, Target, Utensils, Zap, Sparkles } from 'lucide-react';
export function DashboardPage() {
  const profile = useAppStore(s => s.profile);
  const stats = useAppStore(s => s.stats);
  if (!profile || !stats) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>در حال بارگذاری...</p>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">سلام، {profile.name}! 👋</h1>
          <p className="text-muted-foreground mt-1">خوش آمدید. وضعیت متابولیک شما آماده است.</p>
        </div>
        <Button className="rounded-2xl bg-primary hover:bg-primary/90 btn-bounce h-12 px-6">
          <Sparkles className="ml-2 w-4 h-4" />
          تولید رژیم با هوش مصنوعی
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="illustrative-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">متابولیسم پایه (BMR)</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(stats.bmr)}</div>
            <p className="text-xs text-muted-foreground mt-1">کالری مصر��ی در استراحت</p>
          </CardContent>
        </Card>
        <Card className="illustrative-card border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">نیاز روزانه (TDEE)</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(stats.tdee)}</div>
            <p className="text-xs text-muted-foreground mt-1">با احتساب سطح ف��الیت</p>
          </CardContent>
        </Card>
        <Card className="illustrative-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">هدف کالری</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {profile.goal === 'lose' ? stats.tdee - 500 : profile.goal === 'gain' ? stats.tdee + 500 : stats.tdee}
            </div>
            <p className="text-xs text-muted-foreground mt-1">کالری هدف برای {profile.goal === 'lose' ? 'کاهش وزن' : profile.goal === 'gain' ? 'افزای�� وزن' : 'تثبیت'}</p>
          </CardContent>
        </Card>
        <Card className="illustrative-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">شاخص توده بدنی</CardTitle>
            <Utensils className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(profile.weight / ((profile.height/100) * (profile.height/100))).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">BMI شما</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-12 p-12 text-center border-2 border-dashed rounded-3xl bg-muted/20">
        <Utensils className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-xl font-bold mb-2">برنامه‌ای هنوز تولید نشده است</h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          با کلیک روی دکمه «تولید رژیم»، هوش مصنوعی سیب لایف یک برنامه ۷ روزه بر اساس شاخص‌های شما طراحی می‌کند.
        </p>
        <Button variant="outline" className="rounded-xl h-12" disabled>
          در مرحله بعد فعال می‌شود
        </Button>
      </div>
    </div>
  );
}
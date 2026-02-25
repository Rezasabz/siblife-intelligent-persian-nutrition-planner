import React from 'react';
import { Link } from 'react-router-dom';
import { Apple, Sparkles, ChevronLeft, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
export function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ThemeToggle />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>هوشمندترین دستیار تغذیه پارسی</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              زندگی سالم‌تر با <br />
              <span className="text-primary italic">سیب لایف</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              سیب لایف با استفاده از هوش مصنوعی، برنامه‌ای کاملاً شخصی‌سازی شده بر اساس متابولیسم و اهداف شما طراحی می‌کند. نه فقط یک رژ��م، بلکه یک سبک زندگی.
            </p>
            <div className="flex flex-wrap gap-4 justify-end">
              <Button asChild size="lg" className="rounded-2xl h-14 px-8 text-lg btn-bounce bg-primary">
                <Link to="/onboarding">
                  شروع رایگان
                  <ChevronLeft className="mr-2 w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 text-lg">
                درباره ما
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <div className="font-bold">دقیق</div>
                <p className="text-xs text-muted-foreground">محاسبات اختصاصی BMR</p>
              </div>
              <div className="space-y-2">
                <Zap className="w-6 h-6 text-secondary" />
                <div className="font-bold">سریع</div>
                <p className="text-xs text-muted-foreground">تولید برنامه در لحظه</p>
              </div>
              <div className="space-y-2">
                <Apple className="w-6 h-6 text-green-500" />
                <div className="font-bold">متنوع</div>
                <p className="text-xs text-muted-foreground">غذاهای سفره ایرانی</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3 border-8 border-white dark:border-zinc-800">
               <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800" 
                alt="Healthy food" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-card p-6 rounded-3xl shadow-xl border illustrative-card max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Apple className="w-5 h-5 text-green-600" />
                </div>
                <div className="font-bold text-sm">برنامه امروز</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                صبحانه: نا�� سنگک + پنیر و گردو + چای
              </p>
            </div>
          </div>
        </div>
      </div>
      <footer className="py-8 border-t text-center text-muted-foreground text-sm">
        <p>تمامی حقوق برای سیب لایف محفوظ است. هوش مصنوعی ممکن است خطا داشته باشد.</p>
      </footer>
    </div>
  );
}
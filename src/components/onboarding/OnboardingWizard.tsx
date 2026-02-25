import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User, Activity, Target, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
const schema = z.object({
  name: z.string().min(2, 'نام الزامی است'),
  age: z.coerce.number().min(10, 'سن باید بالای ۱۰ سال باشد').max(100),
  weight: z.coerce.number().min(30, 'وزن نامعتبر').max(250),
  height: z.coerce.number().min(100, 'قد نامعتبر').max(250),
  gender: z.enum(['male', 'female'] as const),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'extra_active'] as const),
  goal: z.enum(['lose', 'maintain', 'gain'] as const),
});
type FormData = z.infer<typeof schema>;
export function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const [isFinishing, setIsFinishing] = useState(false);
  const navigate = useNavigate();
  const setProfile = useAppStore(s => s.setProfile);
  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: '',
      gender: 'female',
      activityLevel: 'moderate',
      goal: 'maintain',
    }
  });
  const onSubmit: SubmitHandler<FormData> = (data) => {
    setIsFinishing(true);
    setProfile(data);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };
  const nextStep = async () => {
    let fields: (keyof FormData)[] = [];
    if (step === 1) fields = ['name', 'age', 'weight', 'height', 'gender'];
    if (step === 2) fields = ['activityLevel'];
    const isValid = await trigger(fields);
    if (isValid) setStep(s => s + 1);
  };
  const prevStep = () => setStep(s => s - 1);
  if (isFinishing) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary animate-bounce">
            <CheckCircle2 size={48} />
          </div>
        </div>
        <h2 className="text-2xl font-bold">اطلاعات ذخیره شد!</h2>
        <p className="text-muted-foreground">در حال ��نتقال به داشبورد هوشمند شما...</p>
      </motion.div>
    );
  }
  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="mb-8 flex justify-between items-center">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`w-1/3 h-2 rounded-full mx-1 transition-colors duration-500 ${
              s <= step ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="illustrative-card">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-primary">
                    <User />
                  </div>
                  <CardTitle className="text-2xl">اطلاعات پایه</CardTitle>
                  <CardDescription>برای محاسبه دقیق سوخت‌وساز، اطلاعات خود را وارد کنید.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>نام شما</Label>
                    <Input {...register('name')} placeholder="مثلا: علی" className="mt-1" />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>سن (سال)</Label>
                      <Input type="number" {...register('age')} className="mt-1" />
                    </div>
                    <div>
                      <Label>جنسیت</Label>
                      <RadioGroup
                        defaultValue={getValues('gender')}
                        onValueChange={(v) => setValue('gender', v as any)}
                        className="flex mt-2 gap-4"
                      >
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <RadioGroupItem value="male" id="male" />
                          <Label htmlFor="male">آقا</Label>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <RadioGroupItem value="female" id="female" />
                          <Label htmlFor="female">خانم</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>وزن (کیلوگرم)</Label>
                      <Input type="number" {...register('weight')} className="mt-1" />
                    </div>
                    <div>
                      <Label>قد (سانتی‌متر)</Label>
                      <Input type="number" {...register('height')} className="mt-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="illustrative-card">
                <CardHeader>
                  <div className="bg-orange-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-orange-600">
                    <Activity />
                  </div>
                  <CardTitle className="text-2xl">میزان فعالیت</CardTitle>
                  <CardDescription>تحرک روزانه شما در چه سطحی است؟</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    defaultValue={getValues('activityLevel')}
                    onValueChange={(v) => setValue('activityLevel', v as any)}
                    className="space-y-3"
                  >
                    {[
                      { id: 'sedentary', label: 'کم‌تحرک', desc: 'کارمندی، ورزش کم یا بدون ورزش' },
                      { id: 'light', label: 'فعالیت سبک', desc: '۱ تا ۳ روز ورزش در هفته' },
                      { id: 'moderate', label: 'فعالیت متوسط', desc: '۳ تا ۵ روز ورزش در هفته' },
                      { id: 'active', label: 'فعالیت زیاد', desc: '۶ تا ۷ روز ورزش سن��ین' },
                      { id: 'extra_active', label: 'بسیار فعال', desc: 'ورزشکار حرفه‌ای یا شغل فیزیکی سنگین' },
                    ].map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 space-x-reverse p-3 rounded-xl border hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value={item.id} id={item.id} />
                        <Label htmlFor={item.id} className="flex-1 cursor-pointer">
                          <div className="font-bold">{item.label}</div>
                          <div className="text-xs text-muted-foreground">{item.desc}</div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="illustrative-card">
                <CardHeader>
                  <div className="bg-blue-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
                    <Target />
                  </div>
                  <CardTitle className="text-2xl">هدف شما</CardTitle>
                  <CardDescription>چه نتیجه‌ای را دنبال می‌کنید؟</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    defaultValue={getValues('goal')}
                    onValueChange={(v) => setValue('goal', v as any)}
                    className="space-y-3"
                  >
                    {[
                      { id: 'lose', label: 'کاهش وزن', desc: 'چربی‌سوزی با رعایت کسری کالری' },
                      { id: 'maintain', label: 'تثبیت وزن', desc: 'حفظ ترکیب بدنی فعلی' },
                      { id: 'gain', label: 'افزایش وزن', desc: 'عضله‌سازی و افزایش حجم اصولی' },
                    ].map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 space-x-reverse p-3 rounded-xl border hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value={item.id} id={item.id} />
                        <Label htmlFor={item.id} className="flex-1 cursor-pointer">
                          <div className="font-bold">{item.label}</div>
                          <div className="text-xs text-muted-foreground">{item.desc}</div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-8 flex justify-between">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={prevStep} className="btn-bounce">
              <ArrowRight className="ml-2 w-4 h-4" /> مرحله قبل
            </Button>
          ) : <div />}
          {step < 3 ? (
            <Button type="button" onClick={nextStep} className="btn-bounce">
              بعدی <ArrowLeft className="mr-2 w-4 h-4" />
            </Button>
          ) : (
            <Button type="submit" className="bg-primary hover:bg-primary/90 btn-bounce">
              تایید و شروع
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
import { WeeklyPlan } from './types';
export const DEFAULT_PERSIAN_PLAN: WeeklyPlan = {
  generatedAt: Date.now(),
  goal: 'تن��رستی و سلامتی',
  days: [
    {
      dayName: 'شنبه',
      totalCalories: 2000,
      meals: {
        breakfast: {
          type: 'breakfast',
          name: 'نا�� سنگک و پنیر ت��ریزی با گردو',
          calories: 400,
          protein: 15,
          carbs: 50,
          fat: 18,
          description: 'صبحانه سنتی مقوی با نان سبوس‌دار و گردوی تازه.',
          ingredients: [{ name: 'نان سنگک', amount: '۱۰۰ گرم' }, { name: '��نیر', amount: '۳۰ گرم' }, { name: 'گردو', amount: '۲ عدد' }]
        },
        lunch: {
          type: 'lunch',
          name: 'چلو جوجه ��باب زعفرانی',
          calories: 700,
          protein: 45,
          carbs: 80,
          fat: 20,
          description: 'جوجه کباب طعم‌دار شده با زعفران و کره به همراه برنج ایرانی.',
          ingredients: [{ name: 'سینه مرغ', amount: '۲۰۰ گرم' }, { name: 'برنج', amount: '۱ پیمانه' }, { name: 'گوجه', amount: '۲ عدد' }]
        },
        dinner: {
          type: 'dinner',
          name: 'خوراک لوبیا چیتی با قارچ',
          calories: 500,
          protein: 20,
          carbs: 70,
          fat: 12,
          description: 'خوراک گیاهی سرشار از فیبر و پروتئین گیاهی.',
          ingredients: [{ name: 'لوبیا چیتی', amount: '۱ لیوان' }, { name: 'قارچ', amount: '۱۰۰ گرم' }, { name: 'روغن زیتون', amount: '۱ قاشق' }]
        },
        snack: {
          type: 'snack',
          name: 'سیب و کره بادام ز��ینی',
          calories: 400,
          protein: 8,
          carbs: 45,
          fat: 22,
          description: 'یک میان‌وعده سالم برای تامین انرژی عصرگاهی.',
          ingredients: [{ name: 'سیب', amount: '۱ عدد' }, { name: 'کره بادام زمینی', amount: '۲ قاشق' }]
        }
      }
    }
    // Repeat structure for other days if needed, usually 1 robust day is enough for fallback logic
  ].concat(Array(6).fill(null).map((_, i) => ({
    dayName: ['یک‌��نبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'][i],
    totalCalories: 2100,
    meals: {
      breakfast: { type: 'breakfast', name: 'املت گوجه‌فرنگی با نان بربری', calories: 450, protein: 18, carbs: 55, fat: 20, description: 'املت کلاسیک قهوه‌خانه‌ای.', ingredients: [{ name: 'تخم مرغ', amount: '۲ عدد' }, { name: 'گوجه', amount: '۳ عدد' }] },
      lunch: { type: 'lunch', name: 'خورشت قورمه س��زی با پلو', calories: 750, protein: 35, carbs: 90, fat: 30, description: 'محبوب‌ترین خورشت ایرانی.', ingredients: [{ name: 'گوشت گوسفندی', amount: '۱۰۰ گرم' }, { name: 'سبزی قورمه', amount: '۲۰۰ گرم' }] },
      dinner: { type: 'dinner', name: 'عدسی با نان سنگک', calories: 500, protein: 25, carbs: 75, fat: 10, description: 'شام سبک و پر از آهن.', ingredients: [{ name: 'عدس', amount: '۱ لیوان' }, { name: 'پیاز داغ', amount: '۱ قاشق' }] },
      snack: { type: 'snack', name: 'آجیل و چای سبز', calories: 400, protein: 10, carbs: 20, fat: 35, description: 'ترکیب گردو، پسته و بادام.', ingredients: [{ name: 'آجیل خام', amount: '۳۰ گرم' }] }
    }
  })))
};
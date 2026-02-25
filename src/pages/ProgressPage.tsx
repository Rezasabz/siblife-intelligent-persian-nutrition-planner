import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { RTLProvider } from '@/components/layout/RTLProvider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight, Scale, TrendingDown, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
export function ProgressPage() {
  const navigate = useNavigate();
  const weightLogs = useAppStore(s => s.weightLogs);
  const addWeightLog = useAppStore(s => s.addWeightLog);
  const profile = useAppStore(s => s.profile);
  const [newWeight, setNewWeight] = useState('');
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight) return;
    addWeightLog(parseFloat(newWeight));
    setNewWeight('');
    toast.success('وزن شما با موفقیت ثبت شد.');
  };
  const chartData = weightLogs.map(log => ({
    name: new Date(log.date).toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' }),
    weight: log.weight
  }));
  const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : profile?.weight;
  const initialWeight = weightLogs.length > 0 ? weightLogs[0].weight : profile?.weight;
  const weightChange = initialWeight && currentWeight ? (currentWeight - initialWeight).toFixed(1) : '0';
  return (
    <RTLProvider>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8 flex items-center justify-between">
          <div className="text-right">
            <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-2">
              <ArrowRight className="ml-2 w-4 h-4" /> بازگشت به داشبورد
            </Button>
            <h1 className="text-4xl font-bold">نمودار پیشرفت</h1>
            <p className="text-muted-foreground mt-2">روند تغییرات وزن و ��لامت شما.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 illustrative-card">
            <CardHeader>
              <CardTitle>تغییرات وزن</CardTitle>
              <CardDescription>بر اساس داده‌های ثبت شده در هفته‌های اخیر</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              {weightLogs.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#10B981"
                      strokeWidth={3}
                      dot={{ r: 6, fill: '#10B981' }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-muted/20 rounded-2xl border-2 border-dashed">
                  <TrendingDown size={48} className="mb-4 opacity-20" />
                  <p>برای مشاهده نمودار، حداقل ۲ بار وزن خود را ثبت کنید.</p>
                </div>
              )}
            </CardContent>
          </Card>
          <div className="space-y-8">
            <Card className="illustrative-card text-right">
              <CardHeader>
                <CardTitle className="text-lg">ثبت وزن جدید</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddLog} className="space-y-4">
                  <div>
                    <Label>وزن فعلی (کیلوگرم)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={newWeight}
                      onChange={(e) => setNewWeight(e.target.value)}
                      placeholder="مثلا: 75.5"
                      className="mt-2 text-right"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary">ثبت وزن</Button>
                </form>
              </CardContent>
            </Card>
            <div className="grid grid-cols-1 gap-4">
              <Card className="p-6 bg-primary/5 border-primary/20 flex items-center gap-4 text-right">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary order-last">
                  <Scale size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">تغییر کل</div>
                  <div className="text-2xl font-bold">{weightChange} کیلوگرم</div>
                </div>
              </Card>
              <Card className="p-6 bg-orange-50 border-orange-200 flex items-center gap-4 text-right">
                <div className="p-3 bg-orange-100 rounded-2xl text-orange-600 order-last">
                  <Target size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">هدف شما</div>
                  <div className="text-2xl font-bold">
                    {profile?.goal === 'lose' ? 'کاهش وزن' : profile?.goal === 'gain' ? 'افزایش وزن' : 'تثبیت وزن'}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RTLProvider>
  );
}
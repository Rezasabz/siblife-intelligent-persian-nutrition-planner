import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { WeeklyPlan } from './types';
export const exportPlanToPDF = (plan: WeeklyPlan) => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });
  // Since Persian fonts in PDF are complex without embedding, 
  // we provide a high-contrast structured tabular view.
  doc.setFontSize(22);
  doc.text('SibLife - 7-Day Nutrition Plan', 148, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text(`Generated for target goal: ${plan.goal}`, 148, 30, { align: 'center' });
  const tableData = plan.days.map((day) => [
    day.dayName,
    `${day.meals.breakfast.name} (${day.meals.breakfast.calories} kcal)`,
    `${day.meals.lunch.name} (${day.meals.lunch.calories} kcal)`,
    `${day.meals.dinner.name} (${day.meals.dinner.calories} kcal)`,
    `${day.meals.snack.name} (${day.meals.snack.calories} kcal)`,
    `${day.totalCalories} kcal`
  ]);
  autoTable(doc, {
    startY: 40,
    head: [['Day', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Total']],
    body: tableData,
    theme: 'grid',
    styles: { fontSize: 10, halign: 'center' },
    headStyles: { fillColor: [16, 185, 129] }
  });
  doc.save('SibLife-MealPlan.pdf');
};
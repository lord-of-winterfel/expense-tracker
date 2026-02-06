import { useMemo } from 'react';
import { useExpensesByPeriod } from './useExpensesByPeriod';
import { useIncomeByPeriod } from './useIncomeByPeriod';

export function useExpenseSummary(userId, year, month) {
  const expenses = useExpensesByPeriod(userId, year, month);
  const income = useIncomeByPeriod(userId, year, month);

  return useMemo(() => {
    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const totalIncome = income.reduce((sum, i) => sum + Number(i.amount), 0);
    const byCategory = expenses.reduce((acc, e) => {
      const id = e.categoryId;
      if (!acc[id]) acc[id] = { ...e.category, total: 0, count: 0 };
      acc[id].total += Number(e.amount);
      acc[id].count += 1;
      return acc;
    }, {});
    const categoryBreakdown = Object.values(byCategory).sort((a, b) => b.total - a.total);

    return {
      totalExpenses,
      totalIncome,
      balance: totalIncome - totalExpenses,
      categoryBreakdown,
      expenses,
      income,
    };
  }, [expenses, income]);
}

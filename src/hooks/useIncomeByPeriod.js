import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export function useIncomeByPeriod(userId, year = null, month = null) {
  const income = useSelector(state => state.income.items);

  return useMemo(() => {
    let list = income.filter(i => i.userId === userId);
    if (year != null) {
      list = list.filter(i => new Date(i.date).getFullYear() === year);
    }
    if (month != null) {
      list = list.filter(i => new Date(i.date).getMonth() === month);
    }
    return list;
  }, [income, userId, year, month]);
}

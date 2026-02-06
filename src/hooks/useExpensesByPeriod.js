import { useMemo } from 'react';
import { useSelector } from 'react-redux';

/**
 * Returns expenses filtered by userId, and optionally by year and month.
 * @param {string} userId
 * @param {number|null} year - null = all years
 * @param {number|null} month - null = all months (when year is set, gives yearly view)
 */
export function useExpensesByPeriod(userId, year = null, month = null) {
  const expenses = useSelector(state => state.expenses.items);
  const categories = useSelector(state => state.categories.categories);

  return useMemo(() => {
    let list = expenses.filter(e => e.userId === userId);
    if (year != null) {
      list = list.filter(e => {
        const d = new Date(e.date);
        return d.getFullYear() === year;
      });
    }
    if (month != null) {
      list = list.filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === month;
      });
    }
    return list.map(e => ({
      ...e,
      category: categories.find(c => c.id === e.categoryId) || { name: 'Unknown', color: '#64748B' },
    }));
  }, [expenses, userId, year, month, categories]);
}

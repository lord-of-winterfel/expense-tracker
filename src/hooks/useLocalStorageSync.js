import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { syncUsersFromStorage } from '../store/authSlice';
import { syncCategoriesFromStorage } from '../store/categoriesSlice';
import { syncExpensesFromStorage } from '../store/expensesSlice';
import { syncIncomeFromStorage } from '../store/incomeSlice';

export function useLocalStorageSync() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(syncUsersFromStorage());
    dispatch(syncCategoriesFromStorage());
    dispatch(syncExpensesFromStorage());
    dispatch(syncIncomeFromStorage());
  }, [dispatch]);
}

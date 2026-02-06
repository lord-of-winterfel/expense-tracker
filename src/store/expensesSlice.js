import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'expense_tracker_expenses';

const loadExpensesFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadExpensesFromStorage(),
};

const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    addExpense(state, action) {
      const expense = {
        id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        userId: action.payload.userId,
        amount: action.payload.amount,
        categoryId: action.payload.categoryId,
        description: action.payload.description || '',
        date: action.payload.date,
        createdAt: new Date().toISOString(),
      };
      state.items.push(expense);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },
    updateExpense(state, action) {
      const { id, ...updates } = action.payload;
      const idx = state.items.findIndex(e => e.id === id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updates };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      }
    },
    removeExpense(state, action) {
      state.items = state.items.filter(e => e.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },
    syncExpensesFromStorage(state) {
      state.items = loadExpensesFromStorage();
    },
  },
});

export const { addExpense, updateExpense, removeExpense, syncExpensesFromStorage } = expensesSlice.actions;
export default expensesSlice.reducer;

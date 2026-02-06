import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'expense_tracker_income';

const loadIncomeFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadIncomeFromStorage(),
};

const incomeSlice = createSlice({
  name: 'income',
  initialState,
  reducers: {
    addIncome(state, action) {
      const income = {
        id: `inc-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        userId: action.payload.userId,
        amount: action.payload.amount,
        source: action.payload.source || 'Income',
        date: action.payload.date,
        createdAt: new Date().toISOString(),
      };
      state.items.push(income);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },
    updateIncome(state, action) {
      const { id, ...updates } = action.payload;
      const idx = state.items.findIndex(i => i.id === id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updates };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      }
    },
    removeIncome(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },
    syncIncomeFromStorage(state) {
      state.items = loadIncomeFromStorage();
    },
  },
});

export const { addIncome, updateIncome, removeIncome, syncIncomeFromStorage } = incomeSlice.actions;
export default incomeSlice.reducer;

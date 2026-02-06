import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_CATEGORIES = [
  { id: 'cat-food', name: 'Food & Dining', color: '#10B981', isDefault: true },
  { id: 'cat-transport', name: 'Transport', color: '#3B82F6', isDefault: true },
  { id: 'cat-shopping', name: 'Shopping', color: '#8B5CF6', isDefault: true },
  { id: 'cat-utilities', name: 'Utilities', color: '#F59E0B', isDefault: true },
  { id: 'cat-health', name: 'Health', color: '#EF4444', isDefault: true },
  { id: 'cat-entertainment', name: 'Entertainment', color: '#EC4899', isDefault: true },
  { id: 'cat-other', name: 'Other', color: '#64748B', isDefault: true },
];

const STORAGE_KEY = 'expense_tracker_categories';

const loadCategoriesFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const defaultIds = DEFAULT_CATEGORIES.map(c => c.id);
      const hasAllDefaults = defaultIds.every(id => parsed.some(c => c.id === id));
      if (!hasAllDefaults) {
        const custom = parsed.filter(c => !c.isDefault);
        return [...DEFAULT_CATEGORIES, ...custom];
      }
      return parsed;
    }
    return [...DEFAULT_CATEGORIES];
  } catch {
    return [...DEFAULT_CATEGORIES];
  }
};

const initialState = {
  categories: loadCategoriesFromStorage(),
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    addCategory(state, action) {
      const { name, color } = action.payload;
      const newCategory = {
        id: `cat-${Date.now()}`,
        name,
        color: color || '#64748B',
        isDefault: false,
      };
      state.categories.push(newCategory);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.categories));
    },
    removeCategory(state, action) {
      const id = action.payload;
      const cat = state.categories.find(c => c.id === id);
      if (cat && !cat.isDefault) {
        state.categories = state.categories.filter(c => c.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.categories));
      }
    },
    syncCategoriesFromStorage(state) {
      state.categories = loadCategoriesFromStorage();
    },
  },
});

export const { addCategory, removeCategory, syncCategoriesFromStorage } = categoriesSlice.actions;
export default categoriesSlice.reducer;
export { DEFAULT_CATEGORIES };

import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_USER = {
  id: 'default-user',
  name: 'John Doe',
  email: 'johndoe.expensetracker@gmail.com',
  password: '123456',
};

const loadUsersFromStorage = () => {
  try {
    const stored = localStorage.getItem('expense_tracker_users');
    if (stored) {
      const parsed = JSON.parse(stored);
      const hasDefault = parsed.some(u => u.email === DEFAULT_USER.email);
      if (!hasDefault) {
        return [DEFAULT_USER, ...parsed];
      }
      return parsed;
    }
    return [DEFAULT_USER];
  } catch {
    return [DEFAULT_USER];
  }
};

const loadCurrentUserFromStorage = () => {
  try {
    const stored = localStorage.getItem('expense_tracker_current_user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const initialState = {
  users: loadUsersFromStorage(),
  currentUser: loadCurrentUserFromStorage(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signup(state, action) {
      const { name, email, password } = action.payload;
      const exists = state.users.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return state;
      }
      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email: email.toLowerCase(),
        password,
      };
      state.users.push(newUser);
      state.currentUser = newUser;
      localStorage.setItem('expense_tracker_users', JSON.stringify(state.users));
      localStorage.setItem('expense_tracker_current_user', JSON.stringify(newUser));
    },
    login(state, action) {
      const { email, password } = action.payload;
      const user = state.users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (user) {
        state.currentUser = user;
        localStorage.setItem('expense_tracker_current_user', JSON.stringify(user));
      }
    },
    logout(state) {
      state.currentUser = null;
      localStorage.removeItem('expense_tracker_current_user');
    },
    syncUsersFromStorage(state) {
      state.users = loadUsersFromStorage();
      state.currentUser = loadCurrentUserFromStorage();
    },
  },
});

export const { signup, login, logout, syncUsersFromStorage } = authSlice.actions;
export { DEFAULT_USER };
export default authSlice.reducer;

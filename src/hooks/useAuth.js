import { useSelector, useDispatch } from 'react-redux';
import { login as loginAction, logout as logoutAction, signup as signupAction } from '../store/authSlice';

export function useAuth() {
  const dispatch = useDispatch();
  const currentUser = useSelector(state => state.auth.currentUser);
  const isAuthenticated = !!currentUser;

  const login = (email, password) => dispatch(loginAction({ email, password }));
  const logout = () => dispatch(logoutAction());
  const signup = (name, email, password) => dispatch(signupAction({ name, email, password }));

  return { currentUser, isAuthenticated, login, logout, signup };
}

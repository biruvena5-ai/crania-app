import { useAuthStore } from '../store/authStore';
import { authService } from '../services/auth.service';

export const useAuth = () => {
  const { user, isAuthenticated, setUser, logout: storeLogout } = useAuthStore();

  const logout = () => {
    authService.logout();
    storeLogout();
  };

  return {
    user,
    isAuthenticated,
    setUser,
    logout,
  };
};

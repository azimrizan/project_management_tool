import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // Hardcoded sample credentials for the enterprise demo
        if (email === 'alex@flowsphere.com' && password === 'password') {
          const mockUser = {
            id: '1',
            name: 'Alex Rivera',
            email: 'alex@flowsphere.com',
            role: 'Lead Engineer',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
          };
          set({ user: mockUser, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'flowsphere-auth',
    }
  )
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  emailNotifications: boolean;
  twoFactorAuth: boolean;
  publicProfile: boolean;
  theme: 'dark' | 'light' | 'system';
  setSetting: (key: keyof Omit<SettingsState, 'setSetting'>, value: any) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      emailNotifications: true,
      twoFactorAuth: false,
      publicProfile: true,
      theme: 'dark',
      setSetting: (key, value) => set((state) => ({ ...state, [key]: value })),
    }),
    {
      name: 'flowsphere-settings',
    }
  )
);

import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Lock, 
  Globe, 
  Palette, 
  CreditCard,
  ChevronRight,
  LogOut,
  Save,
  CheckCircle,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useSettingsStore } from '../store/settingsStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const SettingsPage: React.FC = () => {
  const user = useAuthStore(state => state.user);
  const settings = useSettingsStore();
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const toggleSetting = (key: any) => {
    settings.setSetting(key, !settings[key as keyof typeof settings]);
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in relative">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">Global configuration for your FlowSphere experience.</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <AnimatePresence>
        {showSaved && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 right-8 bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl z-[100] flex items-center gap-3 font-bold"
          >
            <CheckCircle className="w-5 h-5" />
            Settings Saved Successfully
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-8 rounded-3xl bg-card border border-border flex items-center gap-6">
        <img src={user?.avatar} alt={user?.name} className="w-24 h-24 rounded-2xl bg-accent" />
        <div>
          <h3 className="text-2xl font-bold">{user?.name}</h3>
          <p className="text-muted-foreground">{user?.role} • {user?.email}</p>
          <button className="mt-4 text-primary text-sm font-bold hover:underline">Change Avatar</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Email Notifications */}
        <div className="p-8 rounded-3xl bg-card border border-border group hover:border-primary/30 transition-all">
          <div className="flex items-start gap-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Bell className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold">Email Notifications</h3>
                  <p className="text-sm text-muted-foreground mt-1">Receive updates about your tasks and team activity via email.</p>
                </div>
                <button onClick={() => toggleSetting('emailNotifications')} className="transition-all">
                  {settings.emailNotifications ? <ToggleRight className="w-10 h-10 text-primary" /> : <ToggleLeft className="w-10 h-10 text-muted-foreground" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="p-8 rounded-3xl bg-card border border-border group hover:border-primary/30 transition-all">
          <div className="flex items-start gap-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold">Two-Factor Authentication</h3>
                  <p className="text-sm text-muted-foreground mt-1">Add an extra layer of security to your account.</p>
                </div>
                <button onClick={() => toggleSetting('twoFactorAuth')} className="transition-all">
                  {settings.twoFactorAuth ? <ToggleRight className="w-10 h-10 text-primary" /> : <ToggleLeft className="w-10 h-10 text-muted-foreground" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Public Profile */}
        <div className="p-8 rounded-3xl bg-card border border-border group hover:border-primary/30 transition-all">
          <div className="flex items-start gap-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Globe className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold">Public Profile</h3>
                  <p className="text-sm text-muted-foreground mt-1">Allow other team members to see your profile details.</p>
                </div>
                <button onClick={() => toggleSetting('publicProfile')} className="transition-all">
                  {settings.publicProfile ? <ToggleRight className="w-10 h-10 text-primary" /> : <ToggleLeft className="w-10 h-10 text-muted-foreground" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-rose-500/5 border border-rose-500/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-rose-500">Danger Zone</h3>
              <p className="text-sm text-rose-500/70 mt-1">Actions here are permanent and cannot be undone.</p>
            </div>
            <button className="flex items-center gap-2 bg-rose-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-rose-600 transition-all">
              Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

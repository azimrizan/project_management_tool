import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Columns, 
  BarChart, 
  Users, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Search,
  Bell,
  Moon,
  Sun,
  Bot,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { cn } from '../utils/cn';
import CommandPalette from '../components/CommandPalette';
import AIAssistant from '../components/AIAssistant';
import { useNotificationStore } from '../store/notificationStore';
import { AnimatePresence, motion } from 'framer-motion';

const DashboardLayout: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const location = useLocation();
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const { notifications, markAsRead, clearAll } = useNotificationStore();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Briefcase, label: 'Projects', path: '/projects' },
    { icon: Columns, label: 'Kanban Board', path: '/kanban' },
    { icon: BarChart, label: 'Analytics', path: '/analytics' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className={cn("min-h-screen flex", isDarkMode ? "dark bg-background" : "bg-gray-50")}>
      {/* Sidebar */}
      <aside 
        className={cn(
          "h-screen sticky top-0 border-r border-border transition-all duration-300 flex flex-col bg-card",
          isSidebarCollapsed ? "w-20" : "w-64"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Bot className="text-primary-foreground w-5 h-5" />
          </div>
          {!isSidebarCollapsed && <span className="font-bold text-xl tracking-tight">FlowSphere</span>}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                location.pathname === item.path 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!isSidebarCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-4">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center gap-3 p-3 rounded-lg text-muted-foreground hover:bg-accent w-full transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {!isSidebarCollapsed && <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>
          
          <button 
            onClick={logout}
            className="flex items-center gap-3 p-3 rounded-lg text-rose-500 hover:bg-rose-500/10 w-full transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {!isSidebarCollapsed && <span>Sign Out</span>}
          </button>

          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="flex items-center gap-3 p-3 rounded-lg text-muted-foreground hover:bg-accent w-full transition-colors"
          >
            {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            {!isSidebarCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-card/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                readOnly
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                placeholder="Search anything... (Cmd + K)" 
                className="w-full bg-accent/50 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary transition-all cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 rounded-full hover:bg-accent relative transition-colors"
              >
                <Bell className="w-5 h-5 text-muted-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-border flex justify-between items-center bg-accent/20">
                        <h3 className="font-bold text-sm">Notifications</h3>
                        <button onClick={clearAll} className="text-[10px] uppercase font-bold text-primary hover:underline">Clear All</button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center text-muted-foreground text-sm">No new notifications</div>
                        ) : (
                          notifications.map((n) => (
                            <div 
                              key={n.id} 
                              onClick={() => markAsRead(n.id)}
                              className={cn(
                                "p-4 border-b border-border hover:bg-accent/30 cursor-pointer transition-colors relative",
                                !n.read && "bg-primary/5"
                              )}
                            >
                              {!n.read && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-full" />}
                              <div className="text-sm font-bold">{n.title}</div>
                              <div className="text-xs text-muted-foreground mt-1">{n.message}</div>
                              <div className="text-[10px] text-muted-foreground mt-2">{n.time}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold">{user?.name || 'Alex Rivera'}</div>
                <div className="text-[10px] text-muted-foreground">{user?.role || 'Lead Engineer'}</div>
              </div>
              <img 
                src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"} 
                alt="Profile" 
                className="w-8 h-8 rounded-lg bg-accent object-cover"
              />
            </div>
          </div>
        </header>

        <div className="p-8 flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
      <CommandPalette />
      <AIAssistant />
    </div>
  );
};

export default DashboardLayout;

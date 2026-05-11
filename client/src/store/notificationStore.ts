import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'task' | 'team' | 'system';
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (n: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  markAsRead: (id: string) => void;
  clearAll: () => void;
}

const initialNotifications: Notification[] = [
  { 
    id: '1', 
    title: 'Task Assigned', 
    message: 'Sarah Chen assigned you to "Redesign Dashboard"', 
    time: '2 mins ago', 
    read: false, 
    type: 'task' 
  },
  { 
    id: '2', 
    title: 'New Comment', 
    message: 'Michael Park commented on "AI Integration"', 
    time: '1 hour ago', 
    read: false, 
    type: 'task' 
  },
  { 
    id: '3', 
    title: 'Team Update', 
    message: 'Elena Rodriguez joined the workspace', 
    time: '3 hours ago', 
    read: true, 
    type: 'team' 
  },
];

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: initialNotifications,
      addNotification: (n) => set((state) => ({
        notifications: [{
          ...n,
          id: Math.random().toString(36).substring(7),
          read: false,
          time: 'Just now'
        }, ...state.notifications]
      })),
      markAsRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      clearAll: () => set({ notifications: [] }),
    }),
    {
      name: 'flowsphere-notifications',
    }
  )
);

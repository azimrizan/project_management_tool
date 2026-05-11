import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
  id: string;
  title: string;
  status: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  labels: string[];
  commentCount: number;
  attachmentCount: number;
  dueDate: string;
  description: string;
}

interface TaskState {
  tasks: Task[];
  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  updateTaskStatus: (taskId: string, newStatus: string) => void;
  reorderTasks: (newTasks: Task[]) => void;
}

const initialTasks: Task[] = [
  { id: '1', title: 'Implement AI Standup Summary', status: 'In Progress', priority: 'High', labels: ['AI', 'Feature'], commentCount: 3, attachmentCount: 1, dueDate: 'May 15', description: 'Create a module that summarizes daily standups using the OpenAI API.' },
  { id: '2', title: 'Redesign Project Dashboard', status: 'Todo', priority: 'Medium', labels: ['Design'], commentCount: 0, attachmentCount: 2, dueDate: 'May 20', description: 'Update the dashboard with new brand guidelines and charts.' },
  { id: '3', title: 'Fix Auth Token Expiration', status: 'Done', priority: 'Critical', labels: ['Backend', 'Security'], commentCount: 5, attachmentCount: 0, dueDate: 'May 10', description: 'Resolve the issue where JWT tokens expire prematurely.' },
  { id: '4', title: 'Setup CI/CD Pipeline', status: 'Todo', priority: 'High', labels: ['DevOps'], commentCount: 2, attachmentCount: 1, dueDate: 'May 18', description: 'Configure GitHub Actions for automated testing and deployment.' },
  { id: '5', title: 'Refactor Analytics Hooks', status: 'In Progress', priority: 'Medium', labels: ['Tech Debt'], commentCount: 1, attachmentCount: 0, dueDate: 'May 25', description: 'Improve performance of analytics data fetching hooks.' },
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: initialTasks,
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter(t => t.id !== id) })),
      updateTaskStatus: (taskId, newStatus) => set((state) => ({
        tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
      })),
      reorderTasks: (newTasks) => set({ tasks: newTasks }),
    }),
    {
      name: 'flowsphere-tasks',
    }
  )
);

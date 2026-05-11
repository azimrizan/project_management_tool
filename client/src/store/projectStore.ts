import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Project {
  id: string;
  name: string;
  key: string;
  status: string;
  progress: number;
  members: number;
  deadline: string;
  color: string;
  description?: string;
  lead?: string;
  category?: string;
}

interface ProjectState {
  projects: Project[];
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
}

const initialProjects: Project[] = [
  { 
    id: 'p1', 
    name: 'Quantum Engine', 
    key: 'QE', 
    status: 'In Progress', 
    progress: 65, 
    members: 8, 
    deadline: 'June 15, 2026',
    color: 'bg-blue-500'
  },
  { 
    id: 'p2', 
    name: 'Nexus API', 
    key: 'NX', 
    status: 'Planning', 
    progress: 20, 
    members: 4, 
    deadline: 'July 22, 2026',
    color: 'bg-purple-500'
  },
  { 
    id: 'p3', 
    name: 'Solaris UI', 
    key: 'SU', 
    status: 'Testing', 
    progress: 90, 
    members: 12, 
    deadline: 'May 30, 2026',
    color: 'bg-amber-500'
  },
  { 
    id: 'p4', 
    name: 'Astra Cloud', 
    key: 'AC', 
    status: 'On Hold', 
    progress: 45, 
    members: 6, 
    deadline: 'Aug 10, 2026',
    color: 'bg-rose-500'
  },
];

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: initialProjects,
      addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
      deleteProject: (id) => set((state) => ({ projects: state.projects.filter(p => p.id !== id) })),
    }),
    {
      name: 'flowsphere-projects',
    }
  )
);

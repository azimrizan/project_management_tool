import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: string;
  workload: number;
  email: string;
  avatar: string;
}

interface TeamState {
  members: TeamMember[];
  addMember: (member: TeamMember) => void;
  removeMember: (id: string) => void;
}

const initialTeam: TeamMember[] = [
  { 
    id: '1', 
    name: 'Alex Rivera', 
    role: 'Lead Engineer', 
    status: 'Online', 
    workload: 85, 
    email: 'alex@flowsphere.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  },
  { 
    id: '2', 
    name: 'Sarah Chen', 
    role: 'Senior Product Designer', 
    status: 'In Meeting', 
    workload: 60, 
    email: 'sarah@flowsphere.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  { 
    id: '3', 
    name: 'Michael Park', 
    role: 'Frontend Architect', 
    status: 'Offline', 
    workload: 40, 
    email: 'michael@flowsphere.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
  },
  { 
    id: '4', 
    name: 'Elena Rodriguez', 
    role: 'Fullstack Developer', 
    status: 'Online', 
    workload: 95, 
    email: 'elena@flowsphere.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena'
  },
];

export const useTeamStore = create<TeamState>()(
  persist(
    (set) => ({
      members: initialTeam,
      addMember: (member) => set((state) => ({ members: [member, ...state.members] })),
      removeMember: (id) => set((state) => ({ members: state.members.filter(m => m.id !== id) })),
    }),
    {
      name: 'flowsphere-team',
    }
  )
);

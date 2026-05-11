import React, { useState, useMemo } from 'react';
import { cn } from '../utils/cn';
import { 
  UserPlus, 
  Search, 
  Mail, 
  MessageSquare, 
  MoreVertical,
  Activity,
  UserCheck,
  Zap,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTeamStore } from '../store/teamStore';

const TeamPage: React.FC = () => {
  const { members, addMember, removeMember } = useTeamStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [members, searchQuery]);

  const inviteMember = () => {
    if (!newName.trim()) return;
    const newMember = {
      id: Date.now().toString(),
      name: newName,
      role: 'New Member',
      status: 'Online',
      workload: 0,
      email: `${newName.toLowerCase().replace(' ', '.')}@flowsphere.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newName}`
    };
    addMember(newMember);
    setNewName('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 animate-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Team Directory</h1>
          <p className="text-muted-foreground mt-1">Manage team members, roles, and resource allocation.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-card border border-primary p-6 rounded-2xl animate-in flex items-center gap-4">
          <input 
            autoFocus
            className="flex-1 bg-transparent border-b border-border py-2 text-xl font-bold outline-none"
            placeholder="Member Name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && inviteMember()}
          />
          <button onClick={inviteMember} className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold">Invite</button>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 bg-card p-4 rounded-xl border border-border">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search team members..." 
              className="w-full bg-accent/50 border-none rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMembers.map((member, i) => (
          <motion.div 
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="relative">
                <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-2xl bg-accent object-cover" />
                <div className={cn(
                  "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card",
                  member.status === 'Online' ? "bg-emerald-500" : member.status === 'In Meeting' ? "bg-amber-500" : "bg-slate-500"
                )} />
              </div>
              <button 
                onClick={() => removeMember(member.id)}
                className="text-muted-foreground hover:text-rose-500 p-1 rounded-full hover:bg-rose-500/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{member.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{member.role}</p>

            <div className="mt-6 pt-6 border-t border-border space-y-4">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-muted-foreground flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> Workload</span>
                <span className={cn(member.workload > 80 ? "text-rose-500" : "text-emerald-500")}>{member.workload}%</span>
              </div>
              <div className="w-full h-1.5 bg-accent rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-1000", member.workload > 80 ? "bg-rose-500" : "bg-emerald-500")} 
                  style={{ width: `${member.workload}%` }}
                ></div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 py-2 bg-accent/50 hover:bg-accent rounded-lg text-xs font-bold transition-colors">
                <Mail className="w-3.5 h-3.5" />
                Email
              </button>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-ai-assistant'))}
                className="flex items-center justify-center gap-2 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg text-xs font-bold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Chat
              </button>
            </div>
          </motion.div>
        ))}
        {filteredMembers.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold">No team members found</h3>
            <p className="text-muted-foreground">Try searching for a name, role, or email.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamPage;

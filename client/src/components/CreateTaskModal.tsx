import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Tag, AlertCircle, Type, AlignLeft } from 'lucide-react';
import { cn } from '../utils/cn';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: any) => void;
  status: string;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, onSave, status }) => {
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    priority: 'Medium',
    assignee: 'Alex Rivera',
    labels: [] as string[],
    dueDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    
    onSave({
      ...formData,
      id: `task-${Date.now()}`,
      status,
      commentCount: 0,
      attachmentCount: 0
    });
    setFormData({ title: '', description: '', priority: 'Medium', assignee: 'Alex Rivera', labels: [], dueDate: '' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card border border-border shadow-2xl rounded-3xl z-[60] overflow-hidden"
          >
            <div className="p-6 border-b border-border flex justify-between items-center bg-accent/10">
              <div>
                <h2 className="text-xl font-bold">Create New Task</h2>
                <p className="text-xs text-muted-foreground mt-1">Creating in <span className="text-primary font-bold">{status}</span> column</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <Type className="w-3 h-3" /> Title
                </label>
                <input 
                  autoFocus
                  required
                  className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 text-lg font-medium transition-all"
                  placeholder="E.g. Implement OAuth2 login"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <AlertCircle className="w-3 h-3" /> Priority
                  </label>
                  <select 
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    value={formData.priority}
                    onChange={e => setFormData({...formData, priority: e.target.value})}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> Due Date
                  </label>
                  <input 
                    type="date"
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.dueDate}
                    onChange={e => setFormData({...formData, dueDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <User className="w-3 h-3" /> Assignee
                </label>
                <div className="flex gap-2">
                  {['Alex Rivera', 'Sarah Chen', 'Michael Park'].map(user => (
                    <button
                      key={user}
                      type="button"
                      onClick={() => setFormData({...formData, assignee: user})}
                      className={cn(
                        "px-4 py-2 rounded-xl border text-sm font-medium transition-all",
                        formData.assignee === user ? "bg-primary border-primary text-primary-foreground" : "bg-accent/30 border-border hover:bg-accent"
                      )}
                    >
                      {user}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <AlignLeft className="w-3 h-3" /> Description
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Describe the task requirements..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl font-bold hover:bg-accent transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Create Task
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CreateTaskModal;

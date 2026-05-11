import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layout, Key, User, FileText, Target, Globe } from 'lucide-react';
import { cn } from '../utils/cn';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: any) => void;
}

const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    key: '',
    lead: 'Alex Rivera',
    category: 'Software',
    description: '',
    color: 'bg-blue-500'
  });

  const generateKey = (name: string) => {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 3);
  };

  const handleNameChange = (name: string) => {
    setFormData({ ...formData, name, key: generateKey(name) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onSave({
      ...formData,
      id: `p-${Date.now()}`,
      progress: 0,
      members: 1,
      deadline: 'TBD'
    });
    setFormData({ name: '', key: '', lead: 'Alex Rivera', category: 'Software', description: '', color: 'bg-blue-500' });
  };

  const colors = [
    { name: 'Blue', value: 'bg-blue-500' },
    { name: 'Purple', value: 'bg-purple-500' },
    { name: 'Emerald', value: 'bg-emerald-500' },
    { name: 'Rose', value: 'bg-rose-500' },
    { name: 'Amber', value: 'bg-amber-500' },
  ];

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
            <div className="p-6 border-b border-border flex justify-between items-center bg-primary/5">
              <div>
                <h2 className="text-xl font-bold">Launch New Project</h2>
                <p className="text-xs text-muted-foreground mt-1">Initialize a new enterprise workspace</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <Layout className="w-3 h-3" /> Project Name
                  </label>
                  <input 
                    autoFocus
                    required
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 text-lg font-medium transition-all"
                    placeholder="E.g. Apollo Mission Control"
                    value={formData.name}
                    onChange={e => handleNameChange(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <Key className="w-3 h-3" /> Key
                  </label>
                  <input 
                    required
                    maxLength={3}
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 text-lg font-bold transition-all uppercase text-center"
                    placeholder="ABC"
                    value={formData.key}
                    onChange={e => setFormData({...formData, key: e.target.value.toUpperCase()})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <Target className="w-3 h-3" /> Category
                  </label>
                  <select 
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="Software">Software Development</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                    <option value="Product">Product Management</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                    <User className="w-3 h-3" /> Project Lead
                  </label>
                  <select 
                    className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    value={formData.lead}
                    onChange={e => setFormData({...formData, lead: e.target.value})}
                  >
                    <option value="Alex Rivera">Alex Rivera</option>
                    <option value="Sarah Chen">Sarah Chen</option>
                    <option value="Michael Park">Michael Park</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <Globe className="w-3 h-3" /> Workspace Branding
                </label>
                <div className="flex gap-4">
                  {colors.map(color => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData({...formData, color: color.value})}
                      className={cn(
                        "w-10 h-10 rounded-full transition-all flex items-center justify-center",
                        color.value,
                        formData.color === color.value ? "ring-4 ring-primary/30 scale-110" : "opacity-60 hover:opacity-100"
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2">
                  <FileText className="w-3 h-3" /> Description
                </label>
                <textarea 
                  rows={3}
                  className="w-full bg-accent/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="What is this project about?"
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
                  Discard
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Create Project
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CreateProjectModal;

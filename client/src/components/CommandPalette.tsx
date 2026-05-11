import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Command as CommandIcon, 
  FileText, 
  Plus, 
  Users, 
  Layout, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleOpen = () => setIsOpen(true);

    document.addEventListener('keydown', down);
    window.addEventListener('open-command-palette', handleOpen);
    return () => {
      document.removeEventListener('keydown', down);
      window.removeEventListener('open-command-palette', handleOpen);
    };
  }, []);

  const commands = [
    { icon: FileText, label: 'Search Tasks', shortcut: 'S', category: 'General' },
    { icon: Plus, label: 'Create New Task', shortcut: 'N', category: 'Actions' },
    { icon: Users, label: 'Invite Team Member', shortcut: 'I', category: 'Actions' },
    { icon: Layout, label: 'Switch Workspace', shortcut: 'W', category: 'Navigation' },
    { icon: Zap, label: 'Trigger AI Analysis', shortcut: 'A', category: 'AI' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden relative z-10"
        >
          <div className="flex items-center gap-3 p-4 border-b border-border bg-accent/20">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input 
              autoFocus
              type="text" 
              placeholder="What do you want to do?" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-lg placeholder:text-muted-foreground"
            />
            <div className="flex items-center gap-1 bg-accent px-2 py-1 rounded border border-border">
              <span className="text-[10px] font-bold">ESC</span>
            </div>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-2">
            <div className="py-2 px-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Commands</div>
            <div className="space-y-1">
              {commands.map((cmd) => (
                <button 
                  key={cmd.label}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent rounded-lg group-hover:bg-primary-foreground/20">
                      <cmd.icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{cmd.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground group-hover:text-primary-foreground/70">{cmd.category}</span>
                    <span className="bg-accent px-1.5 py-0.5 rounded text-[10px] font-bold group-hover:bg-primary-foreground/20 group-hover:text-primary-foreground">{cmd.shortcut}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-border bg-accent/10 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Select</span>
              <span className="flex items-center gap-1"><CommandIcon className="w-3 h-3" /> Navigation</span>
            </div>
            <span>v1.0.4-beta</span>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

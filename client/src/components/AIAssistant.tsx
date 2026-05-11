import React, { useState, useEffect } from 'react';
import { cn } from '../utils/cn';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Zap, 
  Activity,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello Alex! I've analyzed your current sprint. Would you like a health summary or workload balance suggestions?" }
  ]);
  const [inputValue, setInputValue] = useState('');

  const sendMessage = () => {
    if (!inputValue.trim()) return;
    const userMsg = { role: 'user', text: inputValue };
    setMessages([...messages, userMsg]);
    setInputValue('');
    
    // Simple mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "I'm processing that for you. Based on the current velocity, I recommend focusing on the blocked tasks first." }]);
    }, 1000);
  };

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-ai-assistant', handleOpen);
    return () => window.removeEventListener('open-ai-assistant', handleOpen);
  }, []);

  const insights = [
    { icon: Activity, title: 'Sprint Health', value: 'On Track', color: 'text-emerald-500' },
    { icon: Zap, title: 'Blocked Tasks', value: '3 Detected', color: 'text-rose-500' },
    { icon: Sparkles, title: 'AI Suggestion', value: 'Redistribute QE-12', color: 'text-primary' },
  ];

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-primary-foreground rounded-2xl shadow-2xl flex items-center justify-center z-40 group"
      >
        <Bot className="w-7 h-7 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-background rounded-full"></span>
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-8 w-96 bg-card border border-border rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="font-bold">FlowSphere AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/20 rounded-md transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 h-[400px] flex flex-col gap-6 overflow-y-auto">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 gap-2">
                {insights.map((insight) => (
                  <div key={insight.title} className="p-3 bg-accent/50 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-accent transition-colors">
                    <div className="flex items-center gap-3">
                      <insight.icon className={cn("w-4 h-4", insight.color)} />
                      <span className="text-xs font-medium">{insight.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">{insight.value}</span>
                      <ChevronRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Window */}
              <div className="flex-1 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[80%] p-3 rounded-2xl text-sm",
                      m.role === 'user' ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-accent text-accent-foreground rounded-tl-none"
                    )}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-border bg-accent/20">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask FlowSphere AI..." 
                  className="w-full bg-card border border-border rounded-xl py-3 pl-4 pr-12 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <button 
                  onClick={sendMessage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-primary-foreground rounded-lg"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;

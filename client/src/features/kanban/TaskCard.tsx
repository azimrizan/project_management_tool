import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  MoreHorizontal, 
  MessageSquare, 
  Paperclip, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface Task {
  id: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  labels: string[];
  dueDate?: string;
  assignee?: { name: string; avatar: string };
  commentCount?: number;
  attachmentCount?: number;
}

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priorityColors = {
    Low: "bg-slate-500/10 text-slate-500",
    Medium: "bg-blue-500/10 text-blue-500",
    High: "bg-amber-500/10 text-amber-500",
    Critical: "bg-rose-500/10 text-rose-500",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "bg-card p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing relative group",
        isDragging && "ring-2 ring-primary"
      )}
      onClick={(e) => {
        // Only trigger click if we weren't dragging
        if (onClick) onClick();
      }}
    >
      <div className="flex justify-between items-start mb-3">
        <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", priorityColors[task.priority])}>
          {task.priority}
        </span>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <h4 className="font-medium text-sm mb-3 line-clamp-2">{task.title}</h4>

      <div className="flex flex-wrap gap-1 mb-4">
        {task.labels.map(label => (
          <span key={label} className="text-[10px] bg-accent text-accent-foreground px-2 py-0.5 rounded-md font-medium">
            {label}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="text-xs">{task.commentCount || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <Paperclip className="w-3.5 h-3.5" />
            <span className="text-xs">{task.attachmentCount || 0}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {task.dueDate && (
            <div className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground bg-accent/50 px-2 py-1 rounded">
              <Calendar className="w-3 h-3" />
              {task.dueDate}
            </div>
          )}
          <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/10 overflow-hidden flex items-center justify-center">
             <span className="text-[8px] font-bold">AR</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { MoreHorizontal, Plus, X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface KanbanColumnProps {
  id: string;
  title: string;
  tasks: any[];
  onTaskClick: (task: any) => void;
  onAddTask: () => void;
  isAdding: boolean;
  newTaskTitle: string;
  onNewTaskTitleChange: (value: string) => void;
  onConfirmAdd: () => void;
  onCancelAdd: () => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ 
  id, 
  title, 
  tasks, 
  onTaskClick, 
  onAddTask,
  isAdding,
  newTaskTitle,
  onNewTaskTitleChange,
  onConfirmAdd,
  onCancelAdd
}) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className="flex flex-col w-80 shrink-0 bg-accent/20 rounded-2xl p-4 border border-border/50">
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm">{title}</h3>
          <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onAddTask} className="p-1 hover:bg-accent rounded transition-colors text-muted-foreground">
            <Plus className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-accent rounded transition-colors text-muted-foreground">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div ref={setNodeRef} className="flex-1 flex flex-col gap-4">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </SortableContext>
        
        {isAdding ? (
          <div className="bg-card p-4 rounded-xl border border-primary shadow-lg animate-in space-y-4">
            <input 
              autoFocus
              className="w-full bg-transparent border-none outline-none text-sm font-medium"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => onNewTaskTitleChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onConfirmAdd()}
            />
            <div className="flex justify-end gap-2">
              <button onClick={onCancelAdd} className="p-1.5 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
              <button onClick={onConfirmAdd} className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-xs font-bold">
                Add Task
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={onAddTask}
            className="w-full py-3 border-2 border-dashed border-border rounded-xl text-xs text-muted-foreground font-medium hover:border-primary hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add New Task
          </button>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;

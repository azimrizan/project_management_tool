import React, { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import TaskCard from './TaskCard';
import CreateTaskModal from '../../components/CreateTaskModal';
import { Plus, Search, Filter, MoreHorizontal, X, MessageSquare, Paperclip, Calendar, User, Clock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useTaskStore } from '../../store/taskStore';

const columns = [
  { id: 'Todo', title: 'To Do' },
  { id: 'In Progress', title: 'In Progress' },
  { id: 'Review', title: 'In Review' },
  { id: 'Done', title: 'Done' },
];

const KanbanBoard: React.FC = () => {
  const { tasks, addTask, reorderTasks, updateTaskStatus } = useTaskStore();
  const [activeTask, setActiveTask] = useState<any>(null);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeStatus, setActiveStatus] = useState('Todo');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);

  const handleSaveTask = (newTask: any) => {
    addTask(newTask);
    setIsModalOpen(false);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    setActiveTask(tasks.find((t) => t.id === active.id));
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = tasks.some(t => t.id === activeId);
    const isOverATask = tasks.some(t => t.id === overId);

    if (!isActiveATask) return;

    if (isActiveATask && isOverATask) {
      const activeIndex = tasks.findIndex((t) => t.id === activeId);
      const overIndex = tasks.findIndex((t) => t.id === overId);

      if (tasks[activeIndex].status !== tasks[overIndex].status) {
        const updatedTasks = [...tasks];
        updatedTasks[activeIndex].status = tasks[overIndex].status;
        reorderTasks(arrayMove(updatedTasks, activeIndex, overIndex));
      } else {
        reorderTasks(arrayMove(tasks, activeIndex, overIndex));
      }
    }

    const isOverAColumn = columns.some(c => c.id === overId);
    if (isActiveATask && isOverAColumn) {
      const activeIndex = tasks.findIndex((t) => t.id === activeId);
      const updatedTasks = [...tasks];
      updatedTasks[activeIndex].status = overId;
      reorderTasks(arrayMove(updatedTasks, activeIndex, activeIndex));
    }
  };

  const handleDragEnd = (event: any) => {
    setActiveTask(null);
  };

  return (
    <div className="flex flex-col h-full animate-in relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">Project Board</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage and track your team's tasks across the sprint.</p>
        </div>
        <button 
          onClick={() => { setActiveStatus('Todo'); setIsModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Filter tasks by title or description..." 
            className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 overflow-x-auto pb-4 h-full min-h-[500px]">
          {columns.map((col) => (
            <KanbanColumn
              key={col.id}
              id={col.id}
              title={col.title}
              tasks={filteredTasks.filter((t) => t.status === col.id)}
              onTaskClick={(task) => setSelectedTask(task)}
              onAddTask={() => { setActiveStatus(col.id); setIsModalOpen(true); }}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? <TaskCard task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

      <CreateTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveTask}
        status={activeStatus}
      />

      {/* Task Detail Drawer */}
      <AnimatePresence>
        {selectedTask && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-card border-l border-border z-50 shadow-2xl overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold uppercase",
                      selectedTask.priority === 'Critical' ? "bg-rose-500/20 text-rose-500" :
                      selectedTask.priority === 'High' ? "bg-amber-500/20 text-amber-500" :
                      "bg-blue-500/20 text-blue-500"
                    )}>
                      {selectedTask.priority}
                    </span>
                    <span className="text-muted-foreground text-sm">#{selectedTask.id}</span>
                  </div>
                  <button onClick={() => setSelectedTask(null)} className="p-2 hover:bg-accent rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <h2 className="text-3xl font-bold mb-6">{selectedTask.title}</h2>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedTask.labels.map((label: string) => (
                    <span key={label} className="px-3 py-1 bg-accent rounded-lg text-sm font-medium">{label}</span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-8 mb-12 py-8 border-y border-border">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <User className="w-5 h-5" />
                      <span className="text-sm">Assignee</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold">AR</div>
                      <span className="font-medium">Alex Rivera</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="w-5 h-5" />
                      <span className="text-sm">Due Date</span>
                    </div>
                    <div className="font-medium">{selectedTask.dueDate || 'No date set'}</div>
                  </div>
                </div>

                <div className="mb-12">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Description
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedTask.description || 'No description provided.'}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Activity
                  </h3>
                  <div className="space-y-6">
                    {[1,2].map(i => (
                      <div key={i} className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold text-xs">SC</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm">Sarah Chen</span>
                            <span className="text-xs text-muted-foreground">2 hours ago</span>
                          </div>
                          <p className="text-sm text-muted-foreground bg-accent/30 p-3 rounded-lg">
                            {i === 1 ? "I've uploaded the latest assets for this task. Let me know if you need anything else." : "Great progress! The new charts look much cleaner."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 p-4 bg-card border-t border-border mt-8">
                <div className="flex gap-4">
                  <input type="text" placeholder="Add a comment..." className="flex-1 bg-accent/50 border border-border rounded-xl px-4 py-2 outline-none" />
                  <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold">Send</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KanbanBoard;

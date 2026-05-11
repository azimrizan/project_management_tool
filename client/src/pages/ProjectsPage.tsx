import React, { useState, useMemo } from 'react';
import { cn } from '../utils/cn';
import { 
  Plus, 
  Search, 
  LayoutGrid, 
  List, 
  MoreVertical,
  Users,
  Calendar,
  ArrowRight,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CreateProjectModal from '../components/CreateProjectModal';
import { useProjectStore } from '../store/projectStore';

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { projects, addProject, deleteProject } = useProjectStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.key.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [projects, searchQuery]);

  const handleSaveProject = (newProject: any) => {
    addProject(newProject);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-1">Manage all your enterprise project workspaces.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveProject} 
      />

      <div className="flex items-center justify-between gap-4 bg-card p-4 rounded-xl border border-border">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="w-full bg-accent/50 border-none rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 p-1 bg-accent/50 rounded-lg">
          <button className="p-1.5 bg-card rounded shadow-sm text-primary"><LayoutGrid className="w-4 h-4" /></button>
          <button className="p-1.5 text-muted-foreground hover:text-foreground"><List className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, i) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate('/kanban')}
            className="group bg-card border border-border rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden cursor-pointer"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg", project.color)}>
                {project.key}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }}
                className="text-muted-foreground hover:text-rose-500 p-1 rounded-full hover:bg-rose-500/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-lg font-bold group-hover:text-primary transition-colors flex items-center gap-2">
              {project.name}
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{project.description || `Workspace for ${project.name}. Track milestones and team progress.`}</p>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-muted-foreground">Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-1000", project.color)} 
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {project.members} members
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.deadline}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold">No projects found</h3>
            <p className="text-muted-foreground">Try adjusting your search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;

import React from 'react';
import KanbanBoard from '../features/kanban/KanbanBoard';

const KanbanPage: React.FC = () => {
  return (
    <div className="h-full">
      <KanbanBoard />
    </div>
  );
};

export default KanbanPage;

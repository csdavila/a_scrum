import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { TaskCard } from './TaskCard';
import type { Task, ColumnId } from '../types';

interface ColumnProps {
  id: ColumnId;
  title: string;
  tasks: Task[];
  color: string;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
}

export const Column: React.FC<ColumnProps> = ({ id, title, tasks, color, onEdit, onDelete }) => {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div className="column-container">
      <div className="column-header" style={{ borderBottom: `3px solid ${color}` }}>
        <h3>{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div ref={setNodeRef} className="column-content">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>

      <style>{`
        .column-container {
          flex: 1;
          min-width: 260px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background: var(--card-bg);
          border-radius: 0.75rem;
          padding: 1rem;
          height: fit-content;
          min-height: 400px;
          transition: background-color 0.3s ease;
        }
        .column-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.5rem;
        }
        .column-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
        }
        .task-count {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.1rem 0.6rem;
          border-radius: 0.5rem;
          font-size: 0.8rem;
        }
        .column-content {
          flex: 1;
          min-height: 100px;
        }
      `}</style>
    </div>
  );
};

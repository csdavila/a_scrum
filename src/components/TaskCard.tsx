import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { Task } from '../types';
import { Pencil, Trash2, CalendarDays } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="glass-panel task-card"
    >
      <div className="task-header" {...listeners} {...attributes}>
        <div className="task-actions">
          <button 
            className="action-btn" 
            onClick={(e) => { e.stopPropagation(); onEdit?.(task); }}
            title="Editar Tarea"
          >
            <Pencil size={14} />
          </button>
          <button 
            className="action-btn delete" 
            onClick={(e) => { e.stopPropagation(); onDelete?.(task.id); }}
            title="Eliminar Tarea"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <span className="story-points">{task.storyPoints}</span>
      </div>
      <p className="task-title" {...listeners} {...attributes}>{task.title}</p>
      
      {(task.startDate || task.dueDate) && (
        <div className="task-dates" {...listeners} {...attributes}>
          <CalendarDays size={12} />
          <span>
            {task.startDate ? new Date(task.startDate + 'T12:00:00').toLocaleDateString([], { month: 'short', day: 'numeric' }) : '?'} 
            {' - '}
            {task.dueDate ? new Date(task.dueDate + 'T12:00:00').toLocaleDateString([], { month: 'short', day: 'numeric' }) : '?'}
          </span>
        </div>
      )}
      
      <style>{`
        .task-card {
          margin-bottom: 1rem;
          padding: 1rem;
          cursor: grab;
          background: var(--card-bg);
          transition: border-color 0.2s, background-color 0.3s;
        }
        .task-card:active {
          cursor: grabbing;
        }
        .task-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .task-actions {
          display: flex;
          gap: 0.25rem;
          opacity: 0;
          transition: opacity 0.2s;
        }
        .task-card:hover .task-actions {
          opacity: 1;
        }
        .action-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 2px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }
        .action-btn.delete:hover {
          color: #ef4444;
        }
        .story-points {
          background: var(--accent);
          color: white;
          padding: 0.1rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: bold;
        }
        .task-title {
          font-size: 0.95rem;
          line-height: 1.4;
          color: var(--text-primary);
        }
        .task-dates {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          margin-top: 0.75rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

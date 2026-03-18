import React, { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { Column } from './Column';
import { COLUMNS } from '../types';
import type { Task, ColumnId } from '../types';
import { Plus } from 'lucide-react';

interface ScrumBoardProps {
  tasks: Task[];
  sprintStart: string;
  sprintEnd: string;
  onTaskMove: (taskId: string, newStatus: ColumnId) => void;
  onAddTask: (title: string, points: number, startDate?: string, dueDate?: string) => void;
  onEditTask: (taskId: string, title: string, points: number, startDate?: string, dueDate?: string) => void;
  onDeleteTask: (taskId: string) => void;
}

export const ScrumBoard: React.FC<ScrumBoardProps> = ({ 
  tasks, 
  sprintStart,
  sprintEnd,
  onTaskMove, 
  onAddTask, 
  onEditTask, 
  onDeleteTask
}) => {

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onTaskMove(active.id as string, over.id as ColumnId);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const points = parseInt(formData.get('points') as string);
    const startDate = formData.get('startDate') as string || undefined;
    const dueDate = formData.get('dueDate') as string || undefined;

    if (title && !isNaN(points)) {
      if (editingTask) {
        onEditTask(editingTask.id, title, points, startDate, dueDate);
        setEditingTask(null);
      } else {
        onAddTask(title, points, startDate, dueDate);
        setShowAddForm(false);
      }
    }
  };

  return (
    <div className="board-section">
      <div className="board-header">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
          <h2>Tablero de Control</h2>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
            <Plus size={18} /> Nueva Tarea
          </button>
        </div>
      </div>

      {(showAddForm || editingTask) && (
        <div className="modal-overlay">
          <form className="glass-panel modal-card" onSubmit={handleSubmit}>
            <h3>{editingTask ? 'Editar Tarea' : 'Añadir Tarea'}</h3>
            <input 
              name="title" 
              className="input-field" 
              placeholder="Título de la tarea" 
              defaultValue={editingTask?.title || ''}
              required 
              autoFocus 
            />
            <input 
              name="points" 
              className="input-field" 
              type="number" 
              placeholder="Story Points" 
              defaultValue={editingTask?.storyPoints || ''}
              min="1" 
              required 
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Inicio</label>
                <input 
                  name="startDate" 
                  className="input-field" 
                  type="date" 
                  min={sprintStart.split('T')[0]}
                  max={sprintEnd.split('T')[0]}
                  defaultValue={editingTask?.startDate ? editingTask.startDate.split('T')[0] : ''}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Fin (Date)</label>
                <input 
                  name="dueDate" 
                  className="input-field" 
                  type="date" 
                  min={sprintStart.split('T')[0]}
                  max={sprintEnd.split('T')[0]}
                  defaultValue={editingTask?.dueDate ? editingTask.dueDate.split('T')[0] : ''}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => { setShowAddForm(false); setEditingTask(null); }}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {editingTask ? 'Guardar Cambios' : 'Añadir'}
              </button>
            </div>
          </form>
        </div>
      )}

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="columns-grid">
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              id={col.id as ColumnId}
              title={col.title}
              color={col.color}
              tasks={tasks.filter((t) => t.status === col.id)}
              onEdit={setEditingTask}
              onDelete={onDeleteTask}
            />
          ))}
        </div>
      </DndContext>

      <style>{`
        .board-section {
          margin-bottom: 3rem;
        }
        .board-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .columns-grid {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          padding-bottom: 1rem;
          /* Smooth scrolling on mobile */
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        .columns-grid > * {
          scroll-snap-align: start;
        }
        
        /* Modal responsiveness */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--modal-bg);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
          padding: 1rem;
        }
        .modal-card {
          width: 100%;
          max-width: 400px;
          padding: 2rem;
          box-sizing: border-box;
        }
        
        @media (max-width: 768px) {
          .columns-grid {
            gap: 1rem;
            padding-right: 1rem;
          }
          .board-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .board-header > div {
            width: 100%;
            justify-content: space-between;
          }
          .board-header button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

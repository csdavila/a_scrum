import React, { useState, useEffect } from 'react';
import type { BoardData, Task, ColumnId } from './types';
import { loadBoardData, saveBoardData, exportToJson, handleImportFromJson } from './utils/storage';
import { Layout, LogOut, Download, RotateCcw, Upload, Sun, Moon } from 'lucide-react';
import { ScrumBoard } from './components/ScrumBoard';
import { BurnDownChart } from './components/BurnDownChart';
import { ConfirmModal } from './components/ConfirmModal';
import { SprintSettingsModal } from './components/SprintSettingsModal';
import { Calendar } from 'lucide-react';

export default function App() {
  const [username, setUsername] = useState<string | null>(localStorage.getItem('scrum_username'));
  const [boardData, setBoardData] = useState<BoardData | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>((localStorage.getItem('theme') as 'light' | 'dark') || 'dark');
  const [confirmConfig, setConfirmConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });
  const [showSprintSettings, setShowSprintSettings] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    if (username) {
      const saved = loadBoardData(username);
      if (saved) {
        // Backward compatibility for old saves
        if (!saved.sprintStart) saved.sprintStart = new Date().toISOString();
        if (!saved.sprintEnd) {
          const end = new Date();
          end.setDate(end.getDate() + 5);
          saved.sprintEnd = end.toISOString();
        }
        
        // Patch OLD tasks missing completedAt
        saved.tasks = saved.tasks.map(t => {
          if (t.status === 'done' && !t.completedAt) {
            return { ...t, completedAt: saved.sprintStart };
          }
          return t;
        });
        
        setBoardData(saved);
      } else {
        const end = new Date();
        end.setDate(end.getDate() + 5);
        const newData: BoardData = {
          username,
          tasks: [],
          sprintStart: new Date().toISOString(),
          sprintEnd: end.toISOString()
        };
        setBoardData(newData);
        saveBoardData(newData);
      }
    }
  }, [username]);

  const updateStateAndSave = (newData: BoardData) => {
    setBoardData(newData);
    saveBoardData(newData);
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = formData.get('userName') as string;
    if (user) {
      localStorage.setItem('scrum_username', user);
      setUsername(user);
    }
  };

  const handleReset = () => {
    if (!username) return;
    setConfirmConfig({
      isOpen: true,
      title: 'Reiniciar Simulación',
      message: '¿Estás seguro de que deseas borrar todas las tareas y el progreso?',
      onConfirm: () => {
        const end = new Date();
        end.setDate(end.getDate() + 5);
        const resetData: BoardData = {
          username,
          tasks: [],
          sprintStart: new Date().toISOString(),
          sprintEnd: end.toISOString()
        };
        updateStateAndSave(resetData);
        setConfirmConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleAddTask = (title: string, points: number, startDate?: string, dueDate?: string) => {
    if (!boardData) return;
    if (points < 1) {
      alert('Los Story Points deben ser al menos 1.');
      return;
    }
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      storyPoints: points,
      status: 'todo',
      startDate,
      dueDate
    };
    const newTasks = [...boardData.tasks, newTask];
    updateStateAndSave({ ...boardData, tasks: newTasks });
  };

  const handleEditTask = (taskId: string, title: string, points: number, startDate?: string, dueDate?: string) => {
    if (!boardData) return;
    if (points < 1) {
      alert('Los Story Points deben ser al menos 1.');
      return;
    }
    const newTasks = boardData.tasks.map(t => 
      t.id === taskId ? { ...t, title, storyPoints: points, startDate, dueDate } : t
    );
    updateStateAndSave({ ...boardData, tasks: newTasks });
  };

  const handleDeleteTask = (taskId: string) => {
    if (!boardData) return;
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Tarea',
      message: '¿Estás seguro de que deseas eliminar esta tarea permanentemente?',
      onConfirm: () => {
        const newTasks = boardData.tasks.filter(t => t.id !== taskId);
        updateStateAndSave({ ...boardData, tasks: newTasks });
        setConfirmConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleTaskMove = (taskId: string, newStatus: ColumnId) => {
    if (!boardData) return;
    const newTasks = boardData.tasks.map(t => {
      if (t.id === taskId) {
        // Set completedAt when moving to 'done', clear it if moving out of 'done'
        const completedAt = newStatus === 'done' ? new Date().toISOString() : undefined;
        return { ...t, status: newStatus, completedAt };
      }
      return t;
    });
    updateStateAndSave({ ...boardData, tasks: newTasks });
  };

  const handleLogout = () => {
    setConfirmConfig({
      isOpen: true,
      title: 'Cerrar Sesión',
      message: '¿Estás seguro de que deseas salir? Tus cambios están guardados localmente.',
      onConfirm: () => {
        localStorage.removeItem('scrum_username');
        setUsername(null);
        setConfirmConfig(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const triggerImport = () => {
    document.getElementById('import-input')?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImportFromJson(file, (data) => {
        setConfirmConfig({
          isOpen: true,
          title: 'Importar Datos',
          message: `¿Importar datos de ${data.username}? Esto sobrescribirá el tablero actual.`,
          onConfirm: () => {
            if (!data.sprintStart) data.sprintStart = new Date().toISOString();
            if (!data.sprintEnd) {
              const end = new Date();
              end.setDate(end.getDate() + 5);
              data.sprintEnd = end.toISOString();
            }
            // Patch imported OLD tasks missing completedAt
            data.tasks = data.tasks.map(t => {
              if (t.status === 'done' && !t.completedAt) {
                return { ...t, completedAt: data.sprintStart };
              }
              return t;
            });
            // Ensure the imported board correctly overwrites the currently logged-in user
            if (username) {
              data.username = username;
            }
            
            updateStateAndSave(data);
            setConfirmConfig(prev => ({ ...prev, isOpen: false }));
          }
        });
      });
    }
  };

  if (!username) {
    return (
      <div className="auth-overlay">
        <div className="glass-panel auth-card">
          <Layout className="mb-4" size={48} color="#3b82f6" />
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Scrum EdTech SPA</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Bienvenido. Ingresa tu nombre para comenzar.</p>
          <form onSubmit={handleLogin}>
            <input 
              name="userName" 
              className="input-field" 
              placeholder="Tu nombre de usuario" 
              required 
              autoFocus
            />
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Entrar al Tablero
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalPoints = boardData?.tasks.reduce((sum, t) => sum + t.storyPoints, 0) || 0;

  return (
    <div className="app-container" style={{ padding: '1rem', maxWidth: '1600px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', padding: '1rem 2rem' }} className="glass-panel">
         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Layout color="#3b82f6" />
            <h2 style={{ fontSize: '1.2rem' }}>{username}'s Scrum Board</h2>
         </div>
         <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setShowSprintSettings(true)} title="Configurar Sprint">
              <Calendar size={18} />
            </button>
            <button className="btn btn-secondary" onClick={toggleTheme} title="Cambiar Tema">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <input 
              id="import-input" 
              type="file" 
              accept=".json" 
              style={{ display: 'none' }} 
              onChange={handleFileChange} 
            />
            <button className="btn btn-secondary" onClick={triggerImport}>
              <Upload size={18} /> <span className="btn-text">Importar</span>
            </button>
            <button className="btn btn-secondary" onClick={() => boardData && exportToJson(boardData)}>
              <Download size={18} /> <span className="btn-text">Exportar</span>
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              <RotateCcw size={18} /> <span className="btn-text">Reiniciar</span>
            </button>
            <button className="btn btn-secondary" onClick={handleLogout}>
              <LogOut size={18} /> <span className="btn-text">Salir</span>
            </button>
         </div>
      </header>

      {boardData && (
        <>
          <ScrumBoard 
            tasks={boardData.tasks} 
            sprintStart={boardData.sprintStart}
            sprintEnd={boardData.sprintEnd}
            onTaskMove={handleTaskMove} 
            onAddTask={handleAddTask} 
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
          <BurnDownChart 
            totalPoints={totalPoints} 
            tasks={boardData.tasks} 
            sprintStart={boardData.sprintStart}
            sprintEnd={boardData.sprintEnd}
            theme={theme} 
          />
        </>
      )}

      <SprintSettingsModal
        isOpen={showSprintSettings}
        currentStart={boardData?.sprintStart || new Date().toISOString()}
        currentEnd={boardData?.sprintEnd || new Date().toISOString()}
        onSave={(start, end) => {
          if (boardData) updateStateAndSave({ ...boardData, sprintStart: start, sprintEnd: end });
          setShowSprintSettings(false);
        }}
        onCancel={() => setShowSprintSettings(false)}
      />

      <ConfirmModal 
        {...confirmConfig} 
        onCancel={() => setConfirmConfig(prev => ({ ...prev, isOpen: false }))} 
      />

      <style>{`
        @media (max-width: 1024px) {
          .btn-text {
            display: none;
          }
          .btn {
            padding: 0.6rem;
          }
        }
      `}</style>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

interface SprintSettingsModalProps {
  isOpen: boolean;
  currentStart: string;
  currentEnd: string;
  onSave: (start: string, end: string) => void;
  onCancel: () => void;
}

export const SprintSettingsModal: React.FC<SprintSettingsModalProps> = ({ 
  isOpen, 
  currentStart, 
  currentEnd, 
  onSave, 
  onCancel 
}) => {
  const [start, setStart] = useState(currentStart);
  const [end, setEnd] = useState(currentEnd);

  useEffect(() => {
    if (isOpen) {
      setStart(currentStart);
      setEnd(currentEnd);
    }
  }, [isOpen, currentStart, currentEnd]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(end) < new Date(start)) {
      alert('La fecha de fin no puede ser anterior a la fecha de inicio.');
      return;
    }
    onSave(start, end);
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 1200 }}>
      <form className="glass-panel modal-card" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Calendar color="#3b82f6" />
          <h3 style={{ margin: 0 }}>Configurar Sprint</h3>
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Fecha de Inicio
          </label>
          <input 
            type="date" 
            className="input-field" 
            value={start.split('T')[0]} 
            onChange={(e) => setStart(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Fecha de Fin
          </label>
          <input 
            type="date" 
            className="input-field" 
            value={end.split('T')[0]} 
            onChange={(e) => setEnd(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
};

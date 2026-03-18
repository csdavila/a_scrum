import type { BoardData } from '../types';

const STORAGE_KEY = 'scrum_board_data';

export const saveBoardData = (data: BoardData) => {
  localStorage.setItem(`${STORAGE_KEY}_${data.username}`, JSON.stringify(data));
};

export const loadBoardData = (username: string): BoardData | null => {
  const data = localStorage.getItem(`${STORAGE_KEY}_${username}`);
  return data ? JSON.parse(data) : null;
};

export const exportToJson = (data: BoardData) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `scrum_board_${data.username}_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const handleImportFromJson = (file: File, callback: (data: BoardData) => void) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string);
      callback(data);
    } catch (err) {
      alert('Error al importar el archivo JSON');
    }
  };
  reader.readAsText(file);
};

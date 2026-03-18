import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { Task } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface BurnDownChartProps {
  totalPoints: number;
  tasks: Task[];
  sprintStart: string;
  sprintEnd: string;
  theme: 'light' | 'dark';
}

export const BurnDownChart: React.FC<BurnDownChartProps> = ({ 
  totalPoints, 
  tasks, 
  sprintStart, 
  sprintEnd, 
  theme 
}) => {
  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';

  const parseLocal = (val: string) => {
    if (!val) return new Date();
    if (val.length === 10 && val.indexOf('-') === 4) {
      const [y, m, d] = val.split('-');
      return new Date(Number(y), Number(m) - 1, Number(d));
    }
    return new Date(val);
  };

  // Calculate sprint dates
  const start = parseLocal(sprintStart);
  start.setHours(0, 0, 0, 0);
  const end = parseLocal(sprintEnd);
  end.setHours(23, 59, 59, 999);
  
  const today = new Date();
  const currentBoundary = today < end ? today : end;
  
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const sprintDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const labels: string[] = [];
  const idealData: number[] = [];
  const realData: (number | null)[] = [];

  let currentRemaining = totalPoints;

  for (let i = 0; i <= sprintDays; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    labels.push(d.toLocaleDateString([], { month: 'short', day: 'numeric' }));

    const endOfDay = new Date(d);
    endOfDay.setHours(23, 59, 59, 999);

    // Calculate step-down Ideal Line based on dueDate
    const plannedCompletedPoints = tasks.reduce((sum, task) => {
      // Use parseLocal to correctly read YYYY-MM-DD
      const plannedDate = task.dueDate ? parseLocal(task.dueDate) : new Date(end);
      plannedDate.setHours(23, 59, 59, 999);
      if (plannedDate <= endOfDay) {
        return sum + task.storyPoints;
      }
      return sum;
    }, 0);
    idealData.push(Math.max(0, totalPoints - plannedCompletedPoints));

    if (d <= currentBoundary) {
      // Calculate real remaining points
      const completedPoints = tasks.reduce((sum, task) => {
        if (task.completedAt) {
          const completedDate = new Date(task.completedAt); // completedAt is always an ISO string
          if (completedDate <= endOfDay) {
            return sum + task.storyPoints; // Task was completed on or before this day
          }
        }
        return sum;
      }, 0);

      
      currentRemaining = Math.max(0, totalPoints - completedPoints);
      realData.push(currentRemaining);
    } else {
      // For future days, project the current remaining points to show trajectory
      realData.push(currentRemaining);
    }
  }

  const data = {
    labels,
    datasets: [
      {
        label: 'Línea Ideal',
        data: idealData,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
        borderDash: [5, 5],
        tension: 0,
        pointRadius: 0,
      },
      {
        label: 'Línea Real (Esfuerzo Pendiente)',
        data: realData,
        borderColor: '#10b981',
        backgroundColor: '#10b981',
        tension: 0.3,
        pointRadius: 6,
        pointHoverRadius: 8,
        spanGaps: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor,
          font: { family: 'Inter', size: 12 },
        },
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#1e293b',
        bodyColor: textColor,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: totalPoints > 0 ? totalPoints + 2 : 10,
        grid: { color: gridColor },
        ticks: { color: textColor, precision: 0 },
        title: { display: true, text: 'Story Points', color: textColor }
      },
      x: {
        grid: { display: false },
        ticks: { color: textColor },
      },
    },
  };

  return (
    <div className="glass-panel chart-container">
      <h3 style={{ marginBottom: '1rem' }}>Burn Down Chart</h3>
      <div style={{ height: '300px' }}>
        <Line data={data} options={options} />
      </div>

      <style>{`
        .chart-container {
          padding: 2rem;
          margin-bottom: 2rem;
        }
      `}</style>
    </div>
  );
};

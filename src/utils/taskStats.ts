import { Task } from '../models';

export interface TaskStats {
  total: number;
  pendientes: number;
  enProgreso: number;
  completadas: number;
}

export function getTaskStats(tasks: Task[]): TaskStats {
  return {
    total: tasks.length,
    pendientes: tasks.filter((t) => t.estado === 'pendiente').length,
    enProgreso: tasks.filter((t) => t.estado === 'en_progreso').length,
    completadas: tasks.filter((t) => t.estado === 'completada').length,
  };
}

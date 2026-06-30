import { TaskPriority, TaskStatus } from '../models';

const priorityLabels: Record<TaskPriority, string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
};

const statusLabels: Record<TaskStatus, string> = {
  pendiente: 'Pendiente',
  en_progreso: 'En progreso',
  completada: 'Completada',
};

export function formatPriority(priority: TaskPriority): string {
  return priorityLabels[priority];
}

export function formatStatus(status: TaskStatus): string {
  return statusLabels[status];
}

export function deriveUserName(email: string): string {
  const localPart = email.split('@')[0] ?? 'Usuario';
  return localPart.charAt(0).toUpperCase() + localPart.slice(1);
}

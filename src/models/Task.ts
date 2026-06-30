export type TaskPriority = 'alta' | 'media' | 'baja';

export type TaskStatus = 'pendiente' | 'en_progreso' | 'completada';

export interface Task {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: TaskPriority;
  estado: TaskStatus;
  fecha: string;
  hora: string;
}

export type TaskFormData = Omit<Task, 'id' | 'estado'>;

export type TaskUpdateData = Partial<Omit<Task, 'id'>>;

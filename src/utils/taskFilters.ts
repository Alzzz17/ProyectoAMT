import { Task, TaskStatus } from '../models';

export type StatusFilter = TaskStatus | 'todas';

export function filterTasks(
  tasks: Task[],
  searchQuery: string,
  statusFilter: StatusFilter
): Task[] {
  const query = searchQuery.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      statusFilter === 'todas' || task.estado === statusFilter;

    const matchesSearch =
      !query ||
      task.titulo.toLowerCase().includes(query) ||
      task.descripcion.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });
}

import { Task, TaskFormData, TaskUpdateData } from '../../models';
import { StatusFilter } from '../../utils';

export interface TasksState {
  tasks: Task[];
  searchQuery: string;
  statusFilter: StatusFilter;
}

export type TasksAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: { id: string; data: TaskUpdateData } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_STATUS_FILTER'; payload: StatusFilter };

export const initialTasksState: TasksState = {
  tasks: [],
  searchQuery: '',
  statusFilter: 'todas',
};

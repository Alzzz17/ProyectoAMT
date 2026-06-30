import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from 'react';

import { Task, TaskFormData, TaskUpdateData } from '../../models';
import { filterTasks, generateId, StatusFilter } from '../../utils';
import { tasksReducer } from './tasksReducer';
import { initialTasksState } from './tasksTypes';

interface TasksContextValue {
  tasks: Task[];
  filteredTasks: Task[];
  searchQuery: string;
  statusFilter: StatusFilter;
  addTask: (data: TaskFormData) => Task;
  updateTask: (id: string, data: TaskUpdateData) => void;
  deleteTask: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: StatusFilter) => void;
  getTaskById: (id: string) => Task | undefined;
}

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState);

  const addTask = useCallback((data: TaskFormData): Task => {
    const newTask: Task = {
      id: generateId(),
      ...data,
      estado: 'pendiente',
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, data: TaskUpdateData) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, data } });
  }, []);

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH', payload: query });
  }, []);

  const setStatusFilter = useCallback((filter: StatusFilter) => {
    dispatch({ type: 'SET_STATUS_FILTER', payload: filter });
  }, []);

  const getTaskById = useCallback(
    (id: string) => state.tasks.find((task) => task.id === id),
    [state.tasks]
  );

  const filteredTasks = useMemo(
    () => filterTasks(state.tasks, state.searchQuery, state.statusFilter),
    [state.tasks, state.searchQuery, state.statusFilter]
  );

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      filteredTasks,
      searchQuery: state.searchQuery,
      statusFilter: state.statusFilter,
      addTask,
      updateTask,
      deleteTask,
      setSearchQuery,
      setStatusFilter,
      getTaskById,
    }),
    [
      state.tasks,
      state.searchQuery,
      state.statusFilter,
      filteredTasks,
      addTask,
      updateTask,
      deleteTask,
      setSearchQuery,
      setStatusFilter,
      getTaskById,
    ]
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks debe usarse dentro de TasksProvider');
  }
  return context;
}

import React from 'react';

import { AuthProvider } from './auth/AuthContext';
import { TasksProvider } from './tasks/TasksContext';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <TasksProvider>{children}</TasksProvider>
    </AuthProvider>
  );
}

export { useAuth } from './auth/AuthContext';
export { useTasks } from './tasks/TasksContext';

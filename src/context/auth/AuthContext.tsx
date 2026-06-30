import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from 'react';

import { LoginCredentials } from '../../models';
import { authenticatePresetUser, validateLogin } from '../../utils';
import { authReducer } from './authReducer';
import { AuthState, initialAuthState } from './authTypes';

interface AuthContextValue extends AuthState {
  login: (credentials: LoginCredentials) => Record<string, string>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  const login = useCallback((credentials: LoginCredentials) => {
    const errors = validateLogin(credentials.correo, credentials.contrasena);
    if (Object.keys(errors).length > 0) {
      return errors;
    }

    const user = authenticatePresetUser(
      credentials.correo,
      credentials.contrasena
    );

    if (!user) {
      return { contrasena: 'Correo o contraseña incorrectos' };
    }

    dispatch({
      type: 'LOGIN',
      payload: user,
    });

    return {};
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      login,
      logout,
    }),
    [state, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}

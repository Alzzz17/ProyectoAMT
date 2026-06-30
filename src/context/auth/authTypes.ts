import { User } from '../../models';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

export type AuthAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' };

export const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
};

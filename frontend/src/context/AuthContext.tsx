import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { IUser, ILoginRequest, IRegisterRequest } from '../types/User';
import { UserApiService } from '../services/UserApiService';

/**
 * Interfaz del estado de autenticación
 */
interface IAuthState {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

/**
 * Acciones de autenticación
 */
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: IUser; token: string } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: IUser }
  | { type: 'REGISTER_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER'; payload: { user: IUser; token: string } };

/**
 * Interfaz del contexto de autenticación
 */
interface IAuthContext {
  state: IAuthState;
  login: (credentials: ILoginRequest) => Promise<boolean>;
  register: (userData: IRegisterRequest) => Promise<boolean>;
  logout: () => void;
}

const initialState: IAuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

/**
 * Reductor de autenticación siguiendo gestión limpia del estado
 */
const authReducer = (state: IAuthState, action: AuthAction): IAuthState => {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        error: null,
      };
    
    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        user: null,
        token: null,
        isAuthenticated: false,
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      };
    
    case 'SET_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
      };
    
    default:
      return state;
  }
};

const AuthContext = createContext<IAuthContext | undefined>(undefined);

/**
 * Authentication provider component
 * Follows Single Responsibility Principle - only handles authentication state
 */
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const userApiService = new UserApiService();

  /**
   * Initialize auth state from localStorage
   */
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        dispatch({ type: 'SET_USER', payload: { user, token } });
      } catch (error) {
        // Invalid data in localStorage
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
      }
    }
  }, []);

  /**
   * Login user
   */
  const login = async (credentials: ILoginRequest): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const response = await userApiService.login(credentials);
      
      if (response.success && response.data) {
        const { user, token } = response.data;
        
        // Store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
        return true;
      } else {
        dispatch({ type: 'LOGIN_FAILURE', payload: response.error || 'Login failed' });
        return false;
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Network error occurred' });
      return false;
    }
  };

  /**
   * Register new user
   */
  const register = async (userData: IRegisterRequest): Promise<boolean> => {
    dispatch({ type: 'REGISTER_START' });
    
    try {
      const response = await userApiService.register(userData);
      
      if (response.success) {
        dispatch({ type: 'REGISTER_SUCCESS', payload: response.data! });
        return true;
      } else {
        dispatch({ type: 'REGISTER_FAILURE', payload: response.error || 'Registration failed' });
        return false;
      }
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE', payload: 'Network error occurred' });
      return false;
    }
  };

  /**
   * Logout user
   */
  const logout = (): void => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
  };

  const value: IAuthContext = {
    state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use authentication context
 */
export const useAuth = (): IAuthContext => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
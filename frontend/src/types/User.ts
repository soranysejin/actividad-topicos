/**
 * User domain model for the frontend
 */
export interface IUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

/**
 * Request interface for user registration
 */
export interface IRegisterRequest {
  email: string;
  name: string;
  password: string;
}

/**
 * Request interface for user authentication
 */
export interface ILoginRequest {
  email: string;
  password: string;
}

/**
 * Authentication response from API
 */
export interface IAuthResponse {
  success: boolean;
  data?: {
    token: string;
    user: IUser;
  };
  error?: string;
  message?: string;
}

/**
 * User registration response
 */
export interface IRegisterResponse {
  success: boolean;
  data?: IUser;
  error?: string;
  message?: string;
}
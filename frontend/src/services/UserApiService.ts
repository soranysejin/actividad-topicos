import axios from 'axios';
import { IUser, ILoginRequest, IRegisterRequest, IAuthResponse, IRegisterResponse } from '../types/User';

/**
 * API service for user-related operations.
 * Follows Single Responsibility Principle - only handles user API communications.
 * Abstracts HTTP implementation details from the rest of the application.
 */
export class UserApiService {
  private api: any;

  constructor(baseUrl: string = 'http://localhost:3000/api') {
    this.api = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  /**
   * Register a new user
   */
  public async register(userData: IRegisterRequest): Promise<IRegisterResponse> {
    try {
      const response = await this.api.post('/users/register', userData);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Authenticate a user
   */
  public async login(credentials: ILoginRequest): Promise<IAuthResponse> {
    try {
      const response = await this.api.post('/users/login', credentials);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config: any) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: any) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Handle API errors consistently
   */
  private handleError(error: any): any {
    if (error.response?.data) {
      return error.response.data;
    }
    
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
}
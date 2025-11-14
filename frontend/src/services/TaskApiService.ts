import axios from 'axios';
import { ITask, ICreateTaskRequest, IUpdateTaskRequest, ITaskApiResponse } from '../types/Task';

/**
 * API service for task-related operations.
 * Follows Single Responsibility Principle - only handles task API communications.
 */
export class TaskApiService {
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
   * Get all tasks for the authenticated user
   */
  public async getTasks(): Promise<ITaskApiResponse> {
    try {
      const response = await this.api.get('/tasks');
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Create a new task
   */
  public async createTask(taskData: ICreateTaskRequest): Promise<ITaskApiResponse> {
    try {
      const response = await this.api.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Update an existing task
   */
  public async updateTask(taskId: string, updateData: IUpdateTaskRequest): Promise<ITaskApiResponse> {
    try {
      const response = await this.api.put(`/tasks/${taskId}`, updateData);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Delete a task
   */
  public async deleteTask(taskId: string): Promise<ITaskApiResponse> {
    try {
      const response = await this.api.delete(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Toggle task completion status
   */
  public async toggleTaskCompletion(taskId: string): Promise<ITaskApiResponse> {
    return this.updateTask(taskId, { toggleCompletion: true });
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
  private handleError(error: any): ITaskApiResponse {
    if (error.response?.data) {
      return error.response.data;
    }
    
    return {
      success: false,
      error: error.message || 'An unexpected error occurred',
    };
  }
}
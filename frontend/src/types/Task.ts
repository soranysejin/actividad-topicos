/**
 * Task domain model for the frontend.
 * Mirrors the backend Task entity structure.
 */
export interface ITask {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Request interface for creating a new task
 */
export interface ICreateTaskRequest {
  title: string;
  description: string;
}

/**
 * Request interface for updating a task
 */
export interface IUpdateTaskRequest {
  title?: string;
  description?: string;
  toggleCompletion?: boolean;
}

/**
 * API response interface for task operations
 */
export interface ITaskApiResponse {
  success: boolean;
  data?: ITask | ITask[];
  count?: number;
  error?: string;
  message?: string;
}
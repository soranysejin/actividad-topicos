import { Task } from '../../domain/entities/Task';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';

/**
 * Interface for task service operations.
 * Follows Interface Segregation Principle.
 */
export interface ITaskService {
  createTask(task: Task): Promise<Task>;
  getTasksByUserId(userId: string): Promise<Task[]>;
  updateTask(task: Task): Promise<Task>;
  deleteTask(id: string, userId: string): Promise<boolean>;
  getTaskById(id: string): Promise<Task | null>;
}

/**
 * Request interface for creating a task
 */
export interface ICreateTaskRequest {
  title: string;
  description: string;
  userId: string;
}

/**
 * Response interface for task creation
 */
export interface ICreateTaskResponse {
  success: boolean;
  task?: Record<string, unknown>;
  error?: string;
}

/**
 * Use case for creating a new task.
 * Follows Single Responsibility Principle - only handles task creation logic.
 * Follows Dependency Inversion Principle - depends on abstractions, not concretions.
 */
export class CreateTaskUseCase {
  constructor(private readonly taskService: ITaskService) {}

  /**
   * Execute the use case to create a new task
   */
  public async execute(request: ICreateTaskRequest): Promise<ICreateTaskResponse> {
    try {
      const task = new Task(request.title, request.description, request.userId);
      const savedTask = await this.taskService.createTask(task);

      return {
        success: true,
        task: savedTask.toPlainObject(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }
}
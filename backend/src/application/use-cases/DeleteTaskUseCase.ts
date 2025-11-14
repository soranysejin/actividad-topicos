import { ITaskService } from './CreateTaskUseCase';

/**
 * Use case for deleting a task.
 * Follows Single Responsibility Principle - only handles task deletion.
 */
export class DeleteTaskUseCase {
  constructor(private readonly taskService: ITaskService) {}

  /**
   * Execute the use case to delete a task
   */
  public async execute(request: IDeleteTaskRequest): Promise<IDeleteTaskResponse> {
    try {
      const existingTask = await this.taskService.getTaskById(request.id);
      
      if (!existingTask) {
        return {
          success: false,
          error: 'Task not found',
        };
      }

      if (!existingTask.belongsToUser(request.userId)) {
        return {
          success: false,
          error: 'Unauthorized to delete this task',
        };
      }

      const deleted = await this.taskService.deleteTask(request.id, request.userId);

      return {
        success: deleted,
        error: deleted ? undefined : 'Failed to delete task',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete task',
      };
    }
  }
}

/**
 * Request interface for deleting a task
 */
export interface IDeleteTaskRequest {
  id: string;
  userId: string;
}

/**
 * Response interface for task deletion
 */
export interface IDeleteTaskResponse {
  success: boolean;
  error?: string;
}
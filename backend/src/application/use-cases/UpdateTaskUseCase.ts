import { Task } from '../../domain/entities/Task';
import { ITaskService } from './CreateTaskUseCase';

/**
 * Use case for updating an existing task.
 * Follows Single Responsibility Principle - only handles task updates.
 */
export class UpdateTaskUseCase {
  constructor(private readonly taskService: ITaskService) {}

  /**
   * Execute the use case to update a task
   */
  public async execute(request: IUpdateTaskRequest): Promise<IUpdateTaskResponse> {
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
          error: 'Unauthorized to update this task',
        };
      }

      let updatedTask = existingTask;

      // Update content if provided
      if (request.title !== undefined || request.description !== undefined) {
        const newTitle = request.title ?? existingTask.title;
        const newDescription = request.description ?? existingTask.description;
        updatedTask = updatedTask.updateContent(newTitle, newDescription);
      }

      // Toggle completion if requested
      if (request.toggleCompletion) {
        updatedTask = updatedTask.toggleCompletion();
      }

      const savedTask = await this.taskService.updateTask(updatedTask);

      return {
        success: true,
        task: savedTask.toPlainObject(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update task',
      };
    }
  }
}

/**
 * Request interface for updating a task
 */
export interface IUpdateTaskRequest {
  id: string;
  userId: string;
  title?: string;
  description?: string;
  toggleCompletion?: boolean;
}

/**
 * Response interface for task update
 */
export interface IUpdateTaskResponse {
  success: boolean;
  task?: Record<string, unknown>;
  error?: string;
}
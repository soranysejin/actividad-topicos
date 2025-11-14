import { Task } from '../../domain/entities/Task';
import { ITaskService } from './CreateTaskUseCase';

/**
 * Use case for retrieving tasks by user.
 * Follows Single Responsibility Principle - only handles task retrieval.
 */
export class GetTasksUseCase {
  constructor(private readonly taskService: ITaskService) {}

  /**
   * Execute the use case to get all tasks for a user
   */
  public async execute(request: IGetTasksRequest): Promise<IGetTasksResponse> {
    try {
      const tasks = await this.taskService.getTasksByUserId(request.userId);
      
      return {
        success: true,
        tasks: tasks.map(task => task.toPlainObject()),
        count: tasks.length,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to retrieve tasks',
        tasks: [],
        count: 0,
      };
    }
  }
}

/**
 * Request interface for getting tasks
 */
export interface IGetTasksRequest {
  userId: string;
}

/**
 * Response interface for getting tasks
 */
export interface IGetTasksResponse {
  success: boolean;
  tasks: Record<string, unknown>[];
  count: number;
  error?: string;
}
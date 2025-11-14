import { Task } from '../../domain/entities/Task';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { ITaskService } from '../use-cases/CreateTaskUseCase';

/**
 * Task service implementing business logic.
 * Follows Single Responsibility Principle - handles task-related operations.
 * Follows Dependency Inversion Principle - depends on repository abstraction.
 */
export class TaskService implements ITaskService {
  constructor(private readonly taskRepository: ITaskRepository) {}

  /**
   * Create a new task
   */
  public async createTask(task: Task): Promise<Task> {
    return this.taskRepository.save(task);
  }

  /**
   * Get all tasks for a specific user
   */
  public async getTasksByUserId(userId: string): Promise<Task[]> {
    return this.taskRepository.findByUserId(userId);
  }

  /**
   * Update an existing task
   */
  public async updateTask(task: Task): Promise<Task> {
    const exists = await this.taskRepository.exists(task.id);
    if (!exists) {
      throw new Error('Task not found');
    }
    return this.taskRepository.update(task);
  }

  /**
   * Delete a task
   */
  public async deleteTask(id: string, userId: string): Promise<boolean> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      return false;
    }

    if (!task.belongsToUser(userId)) {
      throw new Error('Unauthorized to delete this task');
    }

    return this.taskRepository.delete(id);
  }

  /**
   * Get a task by its ID
   */
  public async getTaskById(id: string): Promise<Task | null> {
    return this.taskRepository.findById(id);
  }
}
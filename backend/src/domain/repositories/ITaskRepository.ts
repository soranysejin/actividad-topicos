import { Task } from '../entities/Task';

/**
 * Repository interface for Task entity.
 * Follows Interface Segregation Principle - only contains necessary methods.
 * Follows Dependency Inversion Principle - high-level modules depend on abstractions.
 */
export interface ITaskRepository {
  /**
   * Save a task to the repository
   */
  save(task: Task): Promise<Task>;

  /**
   * Find a task by its unique identifier
   */
  findById(id: string): Promise<Task | null>;

  /**
   * Find all tasks belonging to a specific user
   */
  findByUserId(userId: string): Promise<Task[]>;

  /**
   * Update an existing task
   */
  update(task: Task): Promise<Task>;

  /**
   * Delete a task by its identifier
   */
  delete(id: string): Promise<boolean>;

  /**
   * Check if a task exists
   */
  exists(id: string): Promise<boolean>;
}
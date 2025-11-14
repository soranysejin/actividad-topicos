import { Task } from '../../domain/entities/Task';
import { ITaskRepository } from '../../domain/repositories/ITaskRepository';

/**
 * In-memory implementation of Task Repository.
 * Follows Dependency Inversion Principle - implements the domain interface.
 * Suitable for development and testing, easily replaceable with database implementation.
 */
export class InMemoryTaskRepository implements ITaskRepository {
  private tasks: Map<string, Task> = new Map();

  /**
   * Save a task to memory storage
   */
  public async save(task: Task): Promise<Task> {
    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Find a task by its ID
   */
  public async findById(id: string): Promise<Task | null> {
    return this.tasks.get(id) || null;
  }

  /**
   * Find all tasks belonging to a specific user
   */
  public async findByUserId(userId: string): Promise<Task[]> {
    const userTasks: Task[] = [];
    
    for (const task of this.tasks.values()) {
      if (task.belongsToUser(userId)) {
        userTasks.push(task);
      }
    }

    // Sort by creation date (newest first)
    return userTasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  /**
   * Update an existing task
   */
  public async update(task: Task): Promise<Task> {
    if (!this.tasks.has(task.id)) {
      throw new Error('Task not found');
    }
    
    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Delete a task by its ID
   */
  public async delete(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  /**
   * Check if a task exists
   */
  public async exists(id: string): Promise<boolean> {
    return this.tasks.has(id);
  }

  /**
   * Get all tasks (useful for testing and debugging)
   */
  public async findAll(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  /**
   * Clear all tasks (useful for testing)
   */
  public async clear(): Promise<void> {
    this.tasks.clear();
  }

  /**
   * Get the current count of tasks
   */
  public async count(): Promise<number> {
    return this.tasks.size;
  }
}
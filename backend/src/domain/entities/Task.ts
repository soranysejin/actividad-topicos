import { v4 as uuidv4 } from 'uuid';

/**
 * Task entity representing the core business logic.
 * Follows Single Responsibility Principle - only handles task-related business rules.
 * Immutable by design to prevent unexpected state changes.
 */
export class Task {
  public readonly id: string;
  public readonly title: string;
  public readonly description: string;
  public readonly isCompleted: boolean;
  public readonly userId: string;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(
    title: string,
    description: string,
    userId: string,
    id?: string,
    isCompleted: boolean = false,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.validateTitle(title);
    this.validateUserId(userId);

    this.id = id || uuidv4();
    this.title = title.trim();
    this.description = description.trim();
    this.isCompleted = isCompleted;
    this.userId = userId;
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }

  /**
   * Creates a new task with updated title and description.
   * Follows immutability principle - returns new instance instead of modifying current one.
   */
  public updateContent(title: string, description: string): Task {
    return new Task(
      title,
      description,
      this.userId,
      this.id,
      this.isCompleted,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Creates a new task with toggled completion status.
   */
  public toggleCompletion(): Task {
    return new Task(
      this.title,
      this.description,
      this.userId,
      this.id,
      !this.isCompleted,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Check if task belongs to specific user
   */
  public belongsToUser(userId: string): boolean {
    return this.userId === userId;
  }

  /**
   * Convert task to plain object for serialization
   */
  public toPlainObject(): Record<string, unknown> {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      isCompleted: this.isCompleted,
      userId: this.userId,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  private validateTitle(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('Task title cannot be empty');
    }

    const maxTitleLength = 100;
    if (title.trim().length > maxTitleLength) {
      throw new Error(`Task title cannot exceed ${maxTitleLength} characters`);
    }
  }

  private validateUserId(userId: string): void {
    if (!userId || userId.trim().length === 0) {
      throw new Error('Task must be associated with a user');
    }
  }
}
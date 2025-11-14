import { User } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

/**
 * In-memory implementation of User Repository.
 * Follows Dependency Inversion Principle - implements the domain interface.
 * Easily replaceable with database implementation.
 */
export class InMemoryUserRepository implements IUserRepository {
  private users: Map<string, User> = new Map();
  private emailIndex: Map<string, string> = new Map(); // email -> userId mapping

  /**
   * Save a user to memory storage
   */
  public async save(user: User): Promise<User> {
    // Check for email uniqueness
    if (this.emailIndex.has(user.email) && this.emailIndex.get(user.email) !== user.id) {
      throw new Error('User with this email already exists');
    }

    this.users.set(user.id, user);
    this.emailIndex.set(user.email, user.id);
    return user;
  }

  /**
   * Find a user by their ID
   */
  public async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  /**
   * Find a user by their email address
   */
  public async findByEmail(email: string): Promise<User | null> {
    const userId = this.emailIndex.get(email.toLowerCase().trim());
    if (!userId) {
      return null;
    }
    return this.users.get(userId) || null;
  }

  /**
   * Check if a user with given email exists
   */
  public async existsByEmail(email: string): Promise<boolean> {
    return this.emailIndex.has(email.toLowerCase().trim());
  }

  /**
   * Update an existing user
   */
  public async update(user: User): Promise<User> {
    if (!this.users.has(user.id)) {
      throw new Error('User not found');
    }

    // Update email index if email changed
    const existingUser = this.users.get(user.id);
    if (existingUser && existingUser.email !== user.email) {
      this.emailIndex.delete(existingUser.email);
      
      // Check if new email is already taken
      if (this.emailIndex.has(user.email)) {
        throw new Error('Email already taken by another user');
      }
      
      this.emailIndex.set(user.email, user.id);
    }

    this.users.set(user.id, user);
    return user;
  }

  /**
   * Delete a user by their ID
   */
  public async delete(id: string): Promise<boolean> {
    const user = this.users.get(id);
    if (!user) {
      return false;
    }

    this.emailIndex.delete(user.email);
    return this.users.delete(id);
  }

  /**
   * Get all users (useful for testing and debugging)
   */
  public async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  /**
   * Clear all users (useful for testing)
   */
  public async clear(): Promise<void> {
    this.users.clear();
    this.emailIndex.clear();
  }

  /**
   * Get the current count of users
   */
  public async count(): Promise<number> {
    return this.users.size;
  }
}
import { User } from '../entities/User';

/**
 * Repository interface for User entity.
 * Follows Interface Segregation Principle - focused on user-specific operations.
 */
export interface IUserRepository {
  /**
   * Save a user to the repository
   */
  save(user: User): Promise<User>;

  /**
   * Find a user by their unique identifier
   */
  findById(id: string): Promise<User | null>;

  /**
   * Find a user by their email address
   */
  findByEmail(email: string): Promise<User | null>;

  /**
   * Check if a user with given email already exists
   */
  existsByEmail(email: string): Promise<boolean>;

  /**
   * Update an existing user
   */
  update(user: User): Promise<User>;

  /**
   * Delete a user by their identifier
   */
  delete(id: string): Promise<boolean>;
}
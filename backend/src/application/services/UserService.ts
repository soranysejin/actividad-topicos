import { User } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { IUserService } from '../use-cases/CreateUserUseCase';

/**
 * User service implementing business logic for user operations.
 * Follows Single Responsibility Principle - handles user-related operations.
 * Follows Dependency Inversion Principle - depends on repository abstraction.
 */
export class UserService implements IUserService {
  constructor(private readonly userRepository: IUserRepository) {}

  /**
   * Create a new user
   */
  public async createUser(user: User): Promise<User> {
    // Check if user with email already exists
    const existingUser = await this.userRepository.findByEmail(user.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    return this.userRepository.save(user);
  }

  /**
   * Get user by email address
   */
  public async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  /**
   * Get user by ID
   */
  public async getUserById(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  /**
   * Authenticate user with email and password
   */
  public async authenticateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      return null;
    }

    const isValidPassword = await user.verifyPassword(password);
    return isValidPassword ? user : null;
  }
}
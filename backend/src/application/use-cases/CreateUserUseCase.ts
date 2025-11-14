import { User } from '../../domain/entities/User';

/**
 * Interface for user service operations.
 */
export interface IUserService {
  createUser(user: User): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;
  getUserById(id: string): Promise<User | null>;
  authenticateUser(email: string, password: string): Promise<User | null>;
}

/**
 * Request interface for creating a user
 */
export interface ICreateUserRequest {
  email: string;
  name: string;
  password: string;
}

/**
 * Response interface for user creation
 */
export interface ICreateUserResponse {
  success: boolean;
  user?: Record<string, unknown>;
  error?: string;
}

/**
 * Use case for creating a new user.
 * Follows Single Responsibility Principle - only handles user creation.
 */
export class CreateUserUseCase {
  constructor(private readonly userService: IUserService) {}

  /**
   * Execute the use case to create a new user
   */
  public async execute(request: ICreateUserRequest): Promise<ICreateUserResponse> {
    try {
      // Check if user already exists
      const existingUser = await this.userService.getUserByEmail(request.email);
      if (existingUser) {
        return {
          success: false,
          error: 'User with this email already exists',
        };
      }

      // Create new user
      const user = await User.createWithPassword(
        request.email,
        request.name,
        request.password,
      );

      const savedUser = await this.userService.createUser(user);

      return {
        success: true,
        user: savedUser.getPublicInfo(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create user',
      };
    }
  }
}
import { IUserService } from './CreateUserUseCase';
import * as jwt from 'jsonwebtoken';

/**
 * Use case for user authentication.
 * Follows Single Responsibility Principle - only handles authentication.
 */
export class AuthenticateUserUseCase {
  constructor(
    private readonly userService: IUserService,
    private readonly jwtSecret: string = 'your-secret-key',
  ) {}

  /**
   * Execute the use case to authenticate a user
   */
  public async execute(request: IAuthenticateUserRequest): Promise<IAuthenticateUserResponse> {
    try {
      const user = await this.userService.authenticateUser(request.email, request.password);
      
      if (!user) {
        return {
          success: false,
          error: 'Invalid credentials',
        };
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        this.jwtSecret,
        { expiresIn: '24h' },
      );

      return {
        success: true,
        token,
        user: user.getPublicInfo(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed',
      };
    }
  }
}

/**
 * Request interface for user authentication
 */
export interface IAuthenticateUserRequest {
  email: string;
  password: string;
}

/**
 * Response interface for authentication
 */
export interface IAuthenticateUserResponse {
  success: boolean;
  token?: string;
  user?: Record<string, unknown>;
  error?: string;
}
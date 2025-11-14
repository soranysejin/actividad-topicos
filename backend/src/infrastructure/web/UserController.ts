import { Router, Request, Response } from 'express';
import { CreateUserUseCase } from '../../application/use-cases/CreateUserUseCase';
import { AuthenticateUserUseCase } from '../../application/use-cases/AuthenticateUserUseCase';
import { ValidationMiddleware } from './middleware/ValidationMiddleware';

/**
 * User controller handling HTTP requests for user operations.
 * Follows Single Responsibility Principle - only handles user-related HTTP operations.
 */
export class UserController {
  private router: Router;
  private validationMiddleware: ValidationMiddleware;

  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly authenticateUserUseCase: AuthenticateUserUseCase,
  ) {
    this.router = Router();
    this.validationMiddleware = new ValidationMiddleware();
    this.setupRoutes();
  }

  /**
   * Get the Express router for this controller
   */
  public getRouter(): Router {
    return this.router;
  }

  /**
   * Setup all routes for user operations
   */
  private setupRoutes(): void {
    // Register a new user
    this.router.post(
      '/register',
      this.validationMiddleware.validateCreateUser.bind(this.validationMiddleware),
      this.register.bind(this),
    );

    // Authenticate a user
    this.router.post(
      '/login',
      this.validationMiddleware.validateAuthentication.bind(this.validationMiddleware),
      this.login.bind(this),
    );
  }

  /**
   * Handle POST /users/register - Register a new user
   */
  private async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, name, password } = req.body;

      const result = await this.createUserUseCase.execute({
        email,
        name,
        password,
      });

      if (result.success) {
        res.status(201).json({
          success: true,
          data: result.user,
          message: 'User registered successfully',
        });
      } else {
        res.status(400).json({
          success: false,
          error: result.error,
        });
      }
    } catch (error) {
      this.handleError(res, error);
    }
  }

  /**
   * Handle POST /users/login - Authenticate a user
   */
  private async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      const result = await this.authenticateUserUseCase.execute({
        email,
        password,
      });

      if (result.success) {
        res.status(200).json({
          success: true,
          data: {
            token: result.token,
            user: result.user,
          },
          message: 'Authentication successful',
        });
      } else {
        res.status(401).json({
          success: false,
          error: result.error,
        });
      }
    } catch (error) {
      this.handleError(res, error);
    }
  }

  /**
   * Handle errors in a consistent way
   */
  private handleError(res: Response, error: unknown): void {
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({
      success: false,
      error: errorMessage,
    });
  }
}
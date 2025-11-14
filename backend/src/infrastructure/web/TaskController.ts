import { Router, Request, Response } from 'express';
import { CreateTaskUseCase } from '../../application/use-cases/CreateTaskUseCase';
import { GetTasksUseCase } from '../../application/use-cases/GetTasksUseCase';
import { UpdateTaskUseCase } from '../../application/use-cases/UpdateTaskUseCase';
import { DeleteTaskUseCase } from '../../application/use-cases/DeleteTaskUseCase';
import { AuthMiddleware } from './middleware/AuthMiddleware';
import { ValidationMiddleware } from './middleware/ValidationMiddleware';

/**
 * Task controller handling HTTP requests for task operations.
 * Follows Single Responsibility Principle - only handles task-related HTTP operations.
 * Follows Dependency Inversion Principle - depends on use case abstractions.
 */
export class TaskController {
  private router: Router;
  private validationMiddleware: ValidationMiddleware;
  private authMiddleware: AuthMiddleware;

  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly getTasksUseCase: GetTasksUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
    private readonly jwtSecret: string,
  ) {
    this.router = Router();
    this.validationMiddleware = new ValidationMiddleware();
    this.authMiddleware = new AuthMiddleware(jwtSecret);
    this.setupRoutes();
  }

  /**
   * Get the Express router for this controller
   */
  public getRouter(): Router {
    return this.router;
  }

  /**
   * Setup all routes for task operations
   */
  private setupRoutes(): void {
    // Get all tasks for authenticated user
    this.router.get(
      '/',
      this.authMiddleware.authenticate.bind(this.authMiddleware),
      this.getTasks.bind(this),
    );

    // Create a new task
    this.router.post(
      '/',
      this.authMiddleware.authenticate.bind(this.authMiddleware),
      this.validationMiddleware.validateCreateTask.bind(this.validationMiddleware),
      this.createTask.bind(this),
    );

    // Update a task
    this.router.put(
      '/:id',
      this.authMiddleware.authenticate.bind(this.authMiddleware),
      this.validationMiddleware.validateUpdateTask.bind(this.validationMiddleware),
      this.updateTask.bind(this),
    );

    // Delete a task
    this.router.delete(
      '/:id',
      this.authMiddleware.authenticate.bind(this.authMiddleware),
      this.deleteTask.bind(this),
    );
  }

  /**
   * Handle GET /tasks - Get all tasks for authenticated user
   */
  private async getTasks(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).userId; // Set by auth middleware
      
      const result = await this.getTasksUseCase.execute({ userId });
      
      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.tasks,
          count: result.count,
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
   * Handle POST /tasks - Create a new task
   */
  private async createTask(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).userId;
      const { title, description } = req.body;

      const result = await this.createTaskUseCase.execute({
        title,
        description,
        userId,
      });

      if (result.success) {
        res.status(201).json({
          success: true,
          data: result.task,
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
   * Handle PUT /tasks/:id - Update a task
   */
  private async updateTask(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).userId;
      const { id } = req.params;
      const { title, description, toggleCompletion } = req.body;

      const result = await this.updateTaskUseCase.execute({
        id,
        userId,
        title,
        description,
        toggleCompletion,
      });

      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.task,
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
   * Handle DELETE /tasks/:id - Delete a task
   */
  private async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).userId;
      const { id } = req.params;

      const result = await this.deleteTaskUseCase.execute({ id, userId });

      if (result.success) {
        res.status(200).json({
          success: true,
          message: 'Task deleted successfully',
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
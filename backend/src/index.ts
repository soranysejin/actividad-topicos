import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { AppConfiguration } from './infrastructure/config/AppConfiguration';
import { TaskController } from './infrastructure/web/TaskController';
import { UserController } from './infrastructure/web/UserController';
import { TaskService } from './application/services/TaskService';
import { UserService } from './application/services/UserService';
import { InMemoryTaskRepository } from './infrastructure/repositories/InMemoryTaskRepository';
import { InMemoryUserRepository } from './infrastructure/repositories/InMemoryUserRepository';
import { CreateTaskUseCase } from './application/use-cases/CreateTaskUseCase';
import { GetTasksUseCase } from './application/use-cases/GetTasksUseCase';
import { UpdateTaskUseCase } from './application/use-cases/UpdateTaskUseCase';
import { DeleteTaskUseCase } from './application/use-cases/DeleteTaskUseCase';
import { CreateUserUseCase } from './application/use-cases/CreateUserUseCase';
import { AuthenticateUserUseCase } from './application/use-cases/AuthenticateUserUseCase';

/**
 * Application entry point following Hexagonal Architecture principles.
 * Demonstrates Dependency Injection and Inversion of Control.
 */
class Application {
  private readonly app: express.Application;
  private readonly config: AppConfiguration;

  constructor() {
    this.app = express();
    this.config = new AppConfiguration();
    this.setupMiddleware();
    this.setupRoutes();
  }

  /**
   * Configure middleware following security best practices
   */
  private setupMiddleware(): void {
    this.app.use(helmet());
    this.app.use(cors({
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }));
    this.app.use(express.json());
  }

  /**
   * Setup routes using Dependency Injection pattern
   */
  private setupRoutes(): void {
    // Repository layer (Infrastructure)
    const taskRepository = new InMemoryTaskRepository();
    const userRepository = new InMemoryUserRepository();

    // Service layer (Application)
    const taskService = new TaskService(taskRepository);
    const userService = new UserService(userRepository);

    // Use cases (Application)
    const createTaskUseCase = new CreateTaskUseCase(taskService);
    const getTasksUseCase = new GetTasksUseCase(taskService);
    const updateTaskUseCase = new UpdateTaskUseCase(taskService);
    const deleteTaskUseCase = new DeleteTaskUseCase(taskService);
    const createUserUseCase = new CreateUserUseCase(userService);
    const authenticateUserUseCase = new AuthenticateUserUseCase(userService, this.config.getJwtSecret());

    // Controllers (Infrastructure - Web adapters)
    const taskController = new TaskController(
      createTaskUseCase,
      getTasksUseCase,
      updateTaskUseCase,
      deleteTaskUseCase,
      this.config.getJwtSecret(),
    );
    const userController = new UserController(createUserUseCase, authenticateUserUseCase);

    // Route configuration
    this.app.use('/api/tasks', taskController.getRouter());
    this.app.use('/api/users', userController.getRouter());
    
    // Health check endpoint
    this.app.get('/api/health', (req, res) => {
      res.json({ status: 'OK', timestamp: new Date().toISOString() });
    });
  }

  /**
   * Start the HTTP server
   */
  public start(): void {
    const port = this.config.getPort();
    this.app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
      console.log(`📊 Health check: http://localhost:${port}/api/health`);
    });
  }
}

// Bootstrap the application
const application = new Application();
application.start();
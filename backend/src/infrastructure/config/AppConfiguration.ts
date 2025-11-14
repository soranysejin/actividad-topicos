/**
 * Application configuration following Single Responsibility Principle.
 * Centralizes all environment and application settings.
 */
export class AppConfiguration {
  private readonly port: number;
  private readonly jwtSecret: string;
  private readonly environment: string;

  constructor() {
    this.port = this.getPortFromEnvironment();
    this.jwtSecret = this.getJwtSecretFromEnvironment();
    this.environment = this.getEnvironmentFromEnvironment();
  }

  /**
   * Get the server port
   */
  public getPort(): number {
    return this.port;
  }

  /**
   * Get JWT secret for token generation
   */
  public getJwtSecret(): string {
    return this.jwtSecret;
  }

  /**
   * Get current environment
   */
  public getEnvironment(): string {
    return this.environment;
  }

  /**
   * Check if running in development mode
   */
  public isDevelopment(): boolean {
    return this.environment === 'development';
  }

  /**
   * Check if running in production mode
   */
  public isProduction(): boolean {
    return this.environment === 'production';
  }

  private getPortFromEnvironment(): number {
    const defaultPort = 3000;
    const portEnv = process.env.PORT;
    
    if (!portEnv) {
      return defaultPort;
    }

    const port = parseInt(portEnv, 10);
    return isNaN(port) ? defaultPort : port;
  }

  private getJwtSecretFromEnvironment(): string {
    return process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  }

  private getEnvironmentFromEnvironment(): string {
    return process.env.NODE_ENV || 'development';
  }
}
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

/**
 * Authentication middleware for protecting routes.
 * Follows Single Responsibility Principle - only handles authentication.
 */
export class AuthMiddleware {
  private readonly jwtSecret: string;

  constructor(jwtSecret: string = 'your-secret-key-change-in-production') {
    this.jwtSecret = jwtSecret;
  }

  /**
   * Authenticate user using JWT token
   */
  public authenticate(req: Request, res: Response, next: NextFunction): void {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        this.sendUnauthorizedResponse(res, 'Missing or invalid authorization header');
        return;
      }

      const token = authHeader.substring(7); // Remove 'Bearer ' prefix
      
      if (!token) {
        this.sendUnauthorizedResponse(res, 'No token provided');
        return;
      }

      const decoded = jwt.verify(token, this.jwtSecret) as any;
      
      if (!decoded.userId) {
        this.sendUnauthorizedResponse(res, 'Invalid token payload');
        return;
      }

      // Attach user ID to request for use in controllers
      (req as any).userId = decoded.userId;
      (req as any).userEmail = decoded.email;

      next();
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        this.sendUnauthorizedResponse(res, 'Token expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        this.sendUnauthorizedResponse(res, 'Invalid token');
      } else {
        this.sendUnauthorizedResponse(res, 'Authentication failed');
      }
    }
  }

  /**
   * Send consistent unauthorized response
   */
  private sendUnauthorizedResponse(res: Response, message: string): void {
    res.status(401).json({
      success: false,
      error: message,
    });
  }
}
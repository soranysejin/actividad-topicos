import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

/**
 * Validation middleware for request validation.
 * Follows Single Responsibility Principle - only handles input validation.
 */
export class ValidationMiddleware {

  /**
   * Validate create task request
   */
  public validateCreateTask(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
      title: Joi.string()
        .min(1)
        .max(100)
        .required()
        .messages({
          'string.empty': 'Title is required',
          'string.min': 'Title must not be empty',
          'string.max': 'Title must not exceed 100 characters',
          'any.required': 'Title is required',
        }),
      description: Joi.string()
        .max(500)
        .allow('')
        .messages({
          'string.max': 'Description must not exceed 500 characters',
        }),
    });

    this.validateRequest(req, res, next, schema);
  }

  /**
   * Validate update task request
   */
  public validateUpdateTask(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
      title: Joi.string()
        .min(1)
        .max(100)
        .optional()
        .messages({
          'string.empty': 'Title cannot be empty',
          'string.min': 'Title must not be empty',
          'string.max': 'Title must not exceed 100 characters',
        }),
      description: Joi.string()
        .max(500)
        .allow('')
        .optional()
        .messages({
          'string.max': 'Description must not exceed 500 characters',
        }),
      toggleCompletion: Joi.boolean()
        .optional()
        .messages({
          'boolean.base': 'toggleCompletion must be a boolean value',
        }),
    }).min(1); // At least one field must be provided

    this.validateRequest(req, res, next, schema);
  }

  /**
   * Validate create user request
   */
  public validateCreateUser(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Please provide a valid email address',
          'any.required': 'Email is required',
        }),
      name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
          'string.min': 'Name must be at least 2 characters long',
          'string.max': 'Name must not exceed 50 characters',
          'any.required': 'Name is required',
        }),
      password: Joi.string()
        .min(8)
        .max(128)
        .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]'))
        .required()
        .messages({
          'string.min': 'Password must be at least 8 characters long',
          'string.max': 'Password must not exceed 128 characters',
          'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
          'any.required': 'Password is required',
        }),
    });

    this.validateRequest(req, res, next, schema);
  }

  /**
   * Validate authenticate user request
   */
  public validateAuthentication(req: Request, res: Response, next: NextFunction): void {
    const schema = Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Please provide a valid email address',
          'any.required': 'Email is required',
        }),
      password: Joi.string()
        .required()
        .messages({
          'any.required': 'Password is required',
        }),
    });

    this.validateRequest(req, res, next, schema);
  }

  /**
   * Generic method to validate request against schema
   */
  private validateRequest(
    req: Request,
    res: Response,
    next: NextFunction,
    schema: Joi.ObjectSchema,
  ): void {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false, // Show all validation errors
      stripUnknown: true, // Remove unknown fields
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors,
      });
      return;
    }

    // Replace request body with validated and sanitized data
    req.body = value;
    next();
  }
}
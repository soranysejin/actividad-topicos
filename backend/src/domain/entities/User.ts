import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

/**
 * User entity representing user business logic.
 * Follows Single Responsibility Principle - handles only user-related operations.
 * Encapsulates password hashing for security.
 */
export class User {
  public readonly id: string;
  public readonly email: string;
  public readonly name: string;
  private readonly passwordHash: string;
  public readonly createdAt: Date;

  constructor(
    email: string,
    name: string,
    passwordHash: string,
    id?: string,
    createdAt?: Date,
  ) {
    this.validateEmail(email);
    this.validateName(name);
    this.validatePasswordHash(passwordHash);

    this.id = id || uuidv4();
    this.email = email.toLowerCase().trim();
    this.name = name.trim();
    this.passwordHash = passwordHash;
    this.createdAt = createdAt || new Date();
  }

  /**
   * Factory method to create user with plain password.
   * Handles password hashing automatically.
   */
  public static async createWithPassword(
    email: string,
    name: string,
    plainPassword: string,
    id?: string,
  ): Promise<User> {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(plainPassword, saltRounds);
    return new User(email, name, passwordHash, id);
  }

  /**
   * Verify if provided password matches user's password
   */
  public async verifyPassword(plainPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, this.passwordHash);
  }

  /**
   * Get user's public information (without sensitive data)
   */
  public getPublicInfo(): Record<string, unknown> {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      createdAt: this.createdAt.toISOString(),
    };
  }

  /**
   * Check if email matches this user
   */
  public hasEmail(email: string): boolean {
    return this.email === email.toLowerCase().trim();
  }

  /**
   * Get password hash for persistence (internal use only)
   */
  public getPasswordHash(): string {
    return this.passwordHash;
  }

  private validateEmail(email: string): void {
    if (!email || email.trim().length === 0) {
      throw new Error('Email is required');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new Error('Invalid email format');
    }
  }

  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('Name is required');
    }

    const maxNameLength = 50;
    if (name.trim().length > maxNameLength) {
      throw new Error(`Name cannot exceed ${maxNameLength} characters`);
    }
  }

  private validatePasswordHash(passwordHash: string): void {
    if (!passwordHash || passwordHash.length === 0) {
      throw new Error('Password hash is required');
    }
  }
}
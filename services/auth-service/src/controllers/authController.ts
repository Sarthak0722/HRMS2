import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/database';
import { createApiResponse, createErrorResponse } from 'shared';
import { User, LoginRequest, RegisterRequest, LoginResponse, UserRole } from 'shared';

export class AuthController {
  register = async (req: Request, res: Response) => {
    try {
      const { email, password, firstName, lastName, role }: RegisterRequest = req.body;

      // Check if user already exists
      const existingUser = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [email]
      );

      if (existingUser.rows.length > 0) {
        return res.status(400).json(createErrorResponse('User already exists'));
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Create user
      const result = await pool.query(
        `INSERT INTO users (email, password_hash, first_name, last_name, role)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, email, first_name, last_name, role, department, created_at, updated_at`,
        [email, passwordHash, firstName, lastName, role]
      );

      const user = result.rows[0];
      const token = this.generateToken(user.id, user.email, user.role);
      const refreshToken = this.generateRefreshToken(user.id);

      // Store refresh token
      await pool.query(
        'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
        [user.id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)]
      );

      const response: LoginResponse = {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          role: user.role as UserRole,
          department: user.department,
          createdAt: user.created_at,
          updatedAt: user.updated_at
        },
        token,
        refreshToken
      };

      res.status(201).json(createApiResponse(response, 'User registered successfully'));
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json(createErrorResponse('Registration failed'));
    }
  }

  login = async (req: Request, res: Response) => {
    try {
      const { email, password }: LoginRequest = req.body;

      // Find user
      const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );

      if (result.rows.length === 0) {
        return res.status(401).json(createErrorResponse('Invalid credentials'));
      }

      const user = result.rows[0];

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password_hash);
      if (!isValidPassword) {
        return res.status(401).json(createErrorResponse('Invalid credentials'));
      }

      const token = this.generateToken(user.id, user.email, user.role);
      const refreshToken = this.generateRefreshToken(user.id);

      // Store refresh token
      await pool.query(
        'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
        [user.id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)]
      );

      const response: LoginResponse = {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          role: user.role as UserRole,
          department: user.department,
          createdAt: user.created_at,
          updatedAt: user.updated_at
        },
        token,
        refreshToken
      };

      res.json(createApiResponse(response, 'Login successful'));
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json(createErrorResponse('Login failed'));
    }
  }

  refreshToken = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(401).json(createErrorResponse('Refresh token required'));
      }

      // Verify refresh token
      const result = await pool.query(
        'SELECT rt.*, u.id, u.email, u.role FROM refresh_tokens rt JOIN users u ON rt.user_id = u.id WHERE rt.token = $1 AND rt.expires_at > NOW()',
        [refreshToken]
      );

      if (result.rows.length === 0) {
        return res.status(401).json(createErrorResponse('Invalid refresh token'));
      }

      const tokenData = result.rows[0];
      const newToken = this.generateToken(tokenData.id, tokenData.email, tokenData.role);

      res.json(createApiResponse({ token: newToken }, 'Token refreshed'));
    } catch (error) {
      console.error('Token refresh error:', error);
      res.status(500).json(createErrorResponse('Token refresh failed'));
    }
  }

  logout = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      if (refreshToken) {
        await pool.query('DELETE FROM refresh_tokens WHERE token = $1', [refreshToken]);
      }

      res.json(createApiResponse(null, 'Logout successful'));
    } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json(createErrorResponse('Logout failed'));
    }
  }

  private generateToken = (userId: string, email: string, role: string): string => {
    const secret = process.env.JWT_SECRET || 'fallback-secret-key-for-development-only';
    return (jwt.sign as any)(
      { userId, email, role },
      secret,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
  }

  private generateRefreshToken = (userId: string): string => {
    const secret = process.env.JWT_REFRESH_SECRET || 'fallback-refresh-secret-key-for-development-only';
    return (jwt.sign as any)(
      { userId },
      secret,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
    );
  }
}

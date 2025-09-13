import { Request, Response } from 'express';
import { pool } from '../config/database';
import { createApiResponse, createErrorResponse, createPaginatedResponse, validatePagination, calculateOffset } from 'shared';
import { Department } from 'shared';

export class DepartmentController {
  async getDepartments(req: Request, res: Response) {
    try {
      const { page, limit } = validatePagination(
        parseInt(req.query.page as string),
        parseInt(req.query.limit as string)
      );
      const offset = calculateOffset(page, limit);

      const countResult = await pool.query('SELECT COUNT(*) FROM departments');
      const total = parseInt(countResult.rows[0].count);

      const result = await pool.query(
        'SELECT * FROM departments ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );

      const departments: Department[] = result.rows.map(row => ({
        id: row.id,
        name: row.name,
        description: row.description,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }));

      res.json(createPaginatedResponse(departments, page, limit, total));
    } catch (error) {
      console.error('Get departments error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch departments'));
    }
  }

  async getDepartmentById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('SELECT * FROM departments WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Department not found'));
      }

      const row = result.rows[0];
      const department: Department = {
        id: row.id,
        name: row.name,
        description: row.description,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(department));
    } catch (error) {
      console.error('Get department error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch department'));
    }
  }

  async createDepartment(req: Request, res: Response) {
    try {
      const { name, description, managerId } = req.body;

      const result = await pool.query(
        `INSERT INTO departments (name, description, manager_id)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [name, description, managerId]
      );

      const row = result.rows[0];
      const department: Department = {
        id: row.id,
        name: row.name,
        description: row.description,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.status(201).json(createApiResponse(department, 'Department created successfully'));
    } catch (error) {
      console.error('Create department error:', error);
      res.status(500).json(createErrorResponse('Failed to create department'));
    }
  }

  async updateDepartment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, managerId } = req.body;

      const result = await pool.query(
        `UPDATE departments 
         SET name = $1, description = $2, manager_id = $3, updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING *`,
        [name, description, managerId, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Department not found'));
      }

      const row = result.rows[0];
      const department: Department = {
        id: row.id,
        name: row.name,
        description: row.description,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(department, 'Department updated successfully'));
    } catch (error) {
      console.error('Update department error:', error);
      res.status(500).json(createErrorResponse('Failed to update department'));
    }
  }

  async deleteDepartment(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('DELETE FROM departments WHERE id = $1 RETURNING *', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Department not found'));
      }

      res.json(createApiResponse(null, 'Department deleted successfully'));
    } catch (error) {
      console.error('Delete department error:', error);
      res.status(500).json(createErrorResponse('Failed to delete department'));
    }
  }
}

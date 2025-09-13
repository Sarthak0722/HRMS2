import { Request, Response } from 'express';
import { pool } from '../config/database';
import { createApiResponse, createErrorResponse, createPaginatedResponse, validatePagination, calculateOffset } from 'shared';
import { Employee, EmployeeStatus } from 'shared';

export class EmployeeController {
  async getEmployees(req: Request, res: Response) {
    try {
      const { page, limit } = validatePagination(
        parseInt(req.query.page as string),
        parseInt(req.query.limit as string)
      );
      const offset = calculateOffset(page, limit);

      const countResult = await pool.query('SELECT COUNT(*) FROM employees');
      const total = parseInt(countResult.rows[0].count);

      const result = await pool.query(
        'SELECT * FROM employees ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );

      const employees: Employee[] = result.rows.map(row => ({
        id: row.id,
        userId: row.user_id,
        employeeId: row.employee_id,
        department: row.department,
        position: row.position,
        salary: parseFloat(row.salary),
        hireDate: row.hire_date,
        status: row.status as EmployeeStatus,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }));

      res.json(createPaginatedResponse(employees, page, limit, total));
    } catch (error) {
      console.error('Get employees error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch employees'));
    }
  }

  async getEmployeeById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('SELECT * FROM employees WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Employee not found'));
      }

      const row = result.rows[0];
      const employee: Employee = {
        id: row.id,
        userId: row.user_id,
        employeeId: row.employee_id,
        department: row.department,
        position: row.position,
        salary: parseFloat(row.salary),
        hireDate: row.hire_date,
        status: row.status as EmployeeStatus,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(employee));
    } catch (error) {
      console.error('Get employee error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch employee'));
    }
  }

  async createEmployee(req: Request, res: Response) {
    try {
      const { userId, employeeId, department, position, salary, hireDate, status, managerId } = req.body;

      const result = await pool.query(
        `INSERT INTO employees (user_id, employee_id, department, position, salary, hire_date, status, manager_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [userId, employeeId, department, position, salary, hireDate, status, managerId]
      );

      const row = result.rows[0];
      const employee: Employee = {
        id: row.id,
        userId: row.user_id,
        employeeId: row.employee_id,
        department: row.department,
        position: row.position,
        salary: parseFloat(row.salary),
        hireDate: row.hire_date,
        status: row.status as EmployeeStatus,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.status(201).json(createApiResponse(employee, 'Employee created successfully'));
    } catch (error) {
      console.error('Create employee error:', error);
      res.status(500).json(createErrorResponse('Failed to create employee'));
    }
  }

  async updateEmployee(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { department, position, salary, status, managerId } = req.body;

      const result = await pool.query(
        `UPDATE employees 
         SET department = $1, position = $2, salary = $3, status = $4, manager_id = $5, updated_at = CURRENT_TIMESTAMP
         WHERE id = $6
         RETURNING *`,
        [department, position, salary, status, managerId, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Employee not found'));
      }

      const row = result.rows[0];
      const employee: Employee = {
        id: row.id,
        userId: row.user_id,
        employeeId: row.employee_id,
        department: row.department,
        position: row.position,
        salary: parseFloat(row.salary),
        hireDate: row.hire_date,
        status: row.status as EmployeeStatus,
        managerId: row.manager_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(employee, 'Employee updated successfully'));
    } catch (error) {
      console.error('Update employee error:', error);
      res.status(500).json(createErrorResponse('Failed to update employee'));
    }
  }

  async deleteEmployee(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('DELETE FROM employees WHERE id = $1 RETURNING *', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Employee not found'));
      }

      res.json(createApiResponse(null, 'Employee deleted successfully'));
    } catch (error) {
      console.error('Delete employee error:', error);
      res.status(500).json(createErrorResponse('Failed to delete employee'));
    }
  }
}

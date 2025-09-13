import { Request, Response } from 'express';
import { pool } from '../config/database';
import { createApiResponse, createErrorResponse, createPaginatedResponse, validatePagination, calculateOffset } from 'shared';

export class LeaveController {
  async getLeaveRequests(req: Request, res: Response) {
    try {
      const { page, limit } = validatePagination(
        parseInt(req.query.page as string),
        parseInt(req.query.limit as string)
      );
      const offset = calculateOffset(page, limit);

      const countResult = await pool.query('SELECT COUNT(*) FROM leave_requests');
      const total = parseInt(countResult.rows[0].count);

      const result = await pool.query(
        'SELECT * FROM leave_requests ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );

      const leaveRequests = result.rows.map(row => ({
        id: row.id,
        employeeId: row.employee_id,
        employeeName: row.employee_name,
        leaveType: row.leave_type,
        startDate: row.start_date,
        endDate: row.end_date,
        reason: row.reason,
        status: row.status,
        submittedAt: row.submitted_at,
        approvedBy: row.approved_by,
        approvedAt: row.approved_at,
        comments: row.comments,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }));

      res.json(createPaginatedResponse(leaveRequests, page, limit, total));
    } catch (error) {
      console.error('Get leave requests error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch leave requests'));
    }
  }

  async getLeaveRequestById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('SELECT * FROM leave_requests WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Leave request not found'));
      }

      const row = result.rows[0];
      const leaveRequest = {
        id: row.id,
        employeeId: row.employee_id,
        employeeName: row.employee_name,
        leaveType: row.leave_type,
        startDate: row.start_date,
        endDate: row.end_date,
        reason: row.reason,
        status: row.status,
        submittedAt: row.submitted_at,
        approvedBy: row.approved_by,
        approvedAt: row.approved_at,
        comments: row.comments,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(leaveRequest));
    } catch (error) {
      console.error('Get leave request error:', error);
      res.status(500).json(createErrorResponse('Failed to fetch leave request'));
    }
  }

  async createLeaveRequest(req: Request, res: Response) {
    try {
      const { employeeId, employeeName, leaveType, startDate, endDate, reason } = req.body;

      const result = await pool.query(
        `INSERT INTO leave_requests (employee_id, employee_name, leave_type, start_date, end_date, reason, status, submitted_at)
         VALUES ($1, $2, $3, $4, $5, $6, 'pending', CURRENT_TIMESTAMP)
         RETURNING *`,
        [employeeId, employeeName, leaveType, startDate, endDate, reason]
      );

      const row = result.rows[0];
      const leaveRequest = {
        id: row.id,
        employeeId: row.employee_id,
        employeeName: row.employee_name,
        leaveType: row.leave_type,
        startDate: row.start_date,
        endDate: row.end_date,
        reason: row.reason,
        status: row.status,
        submittedAt: row.submitted_at,
        approvedBy: row.approved_by,
        approvedAt: row.approved_at,
        comments: row.comments,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.status(201).json(createApiResponse(leaveRequest, 'Leave request created successfully'));
    } catch (error) {
      console.error('Create leave request error:', error);
      res.status(500).json(createErrorResponse('Failed to create leave request'));
    }
  }

  async updateLeaveRequest(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, approvedBy, comments } = req.body;

      const result = await pool.query(
        `UPDATE leave_requests 
         SET status = $1, approved_by = $2, comments = $3, approved_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING *`,
        [status, approvedBy, comments, id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Leave request not found'));
      }

      const row = result.rows[0];
      const leaveRequest = {
        id: row.id,
        employeeId: row.employee_id,
        employeeName: row.employee_name,
        leaveType: row.leave_type,
        startDate: row.start_date,
        endDate: row.end_date,
        reason: row.reason,
        status: row.status,
        submittedAt: row.submitted_at,
        approvedBy: row.approved_by,
        approvedAt: row.approved_at,
        comments: row.comments,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      };

      res.json(createApiResponse(leaveRequest, 'Leave request updated successfully'));
    } catch (error) {
      console.error('Update leave request error:', error);
      res.status(500).json(createErrorResponse('Failed to update leave request'));
    }
  }

  async deleteLeaveRequest(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const result = await pool.query('DELETE FROM leave_requests WHERE id = $1 RETURNING *', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json(createErrorResponse('Leave request not found'));
      }

      res.json(createApiResponse(null, 'Leave request deleted successfully'));
    } catch (error) {
      console.error('Delete leave request error:', error);
      res.status(500).json(createErrorResponse('Failed to delete leave request'));
    }
  }
}

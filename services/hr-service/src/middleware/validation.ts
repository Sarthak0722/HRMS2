import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { createErrorResponse } from 'shared';

const departmentSchema = z.object({
  name: z.string().min(1, 'Department name is required'),
  description: z.string().optional(),
  managerId: z.string().optional()
});

const leaveRequestSchema = z.object({
  employeeId: z.string().min(1, 'Employee ID is required'),
  employeeName: z.string().min(1, 'Employee name is required'),
  leaveType: z.string().min(1, 'Leave type is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  reason: z.string().min(1, 'Reason is required')
});

export const validateDepartment = (req: Request, res: Response, next: NextFunction) => {
  try {
    departmentSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors.map(err => err.message).join(', ');
      return res.status(400).json(createErrorResponse(errorMessage));
    }
    res.status(400).json(createErrorResponse('Invalid request data'));
  }
};

export const validateLeaveRequest = (req: Request, res: Response, next: NextFunction) => {
  try {
    leaveRequestSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors.map(err => err.message).join(', ');
      return res.status(400).json(createErrorResponse(errorMessage));
    }
    res.status(400).json(createErrorResponse('Invalid request data'));
  }
};

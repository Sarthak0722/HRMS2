import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { createErrorResponse } from 'shared';

const employeeSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  employeeId: z.string().min(1, 'Employee ID is required'),
  department: z.string().min(1, 'Department is required'),
  position: z.string().min(1, 'Position is required'),
  salary: z.number().positive('Salary must be positive'),
  hireDate: z.string().min(1, 'Hire date is required'),
  status: z.enum(['active', 'inactive', 'terminated', 'on_leave'], {
    errorMap: () => ({ message: 'Invalid status' })
  }),
  managerId: z.string().optional()
});

export const validateEmployee = (req: Request, res: Response, next: NextFunction) => {
  try {
    employeeSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors.map(err => err.message).join(', ');
      return res.status(400).json(createErrorResponse(errorMessage));
    }
    res.status(400).json(createErrorResponse('Invalid request data'));
  }
};

import { Router } from 'express';
import { LeaveController } from '../controllers/leaveController';
import { validateLeaveRequest } from '../middleware/validation';

const router = Router();
const leaveController = new LeaveController();

router.get('/', leaveController.getLeaveRequests);
router.get('/:id', leaveController.getLeaveRequestById);
router.post('/', validateLeaveRequest, leaveController.createLeaveRequest);
router.put('/:id', leaveController.updateLeaveRequest);
router.delete('/:id', leaveController.deleteLeaveRequest);

export { router as leaveRoutes };

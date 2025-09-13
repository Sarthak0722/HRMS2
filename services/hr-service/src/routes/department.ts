import { Router } from 'express';
import { DepartmentController } from '../controllers/departmentController';
import { validateDepartment } from '../middleware/validation';

const router = Router();
const departmentController = new DepartmentController();

router.get('/', departmentController.getDepartments);
router.get('/:id', departmentController.getDepartmentById);
router.post('/', validateDepartment, departmentController.createDepartment);
router.put('/:id', validateDepartment, departmentController.updateDepartment);
router.delete('/:id', departmentController.deleteDepartment);

export { router as departmentRoutes };

import { Router } from 'express';
import { EmployeeController } from '../controllers/employeeController';
import { validateEmployee } from '../middleware/validation';

const router = Router();
const employeeController = new EmployeeController();

router.get('/', employeeController.getEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.post('/', validateEmployee, employeeController.createEmployee);
router.put('/:id', validateEmployee, employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

export { router as employeeRoutes };

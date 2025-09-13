import { Router } from 'express';
import { QAController } from '../controllers/qaController';

const router = Router();
const qaController = new QAController();

router.post('/', qaController.askQuestion);

export { router as qaRoutes };

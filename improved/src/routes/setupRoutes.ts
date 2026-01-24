// Setup routes
import { Router } from 'express';
import { setupController } from '../controllers/setupController';

const router = Router();

router.get('/setup', setupController.getSetupPage);
router.post('/setup', setupController.initializeDb);

export default router;

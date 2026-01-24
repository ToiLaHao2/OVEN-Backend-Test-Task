import { Router } from 'express';
import { dashboardController } from '../controllers/dashboardController';
import { sourceController } from '../controllers/sourceController';
import { eventController } from '../controllers/eventController';

const router = Router();

// Dashboard
router.get('/dashboard', dashboardController.getDashboard);

// Sources
router.get('/sources', sourceController.list);
router.get('/sources/create', sourceController.getCreateForm);
router.post('/sources', sourceController.create);

// Events
router.get('/events', eventController.list);
router.get('/events/:id', eventController.show);

export default router;

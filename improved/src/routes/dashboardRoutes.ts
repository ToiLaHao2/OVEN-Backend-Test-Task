import { Router } from 'express';
import { dashboardController } from '../controllers/dashboardController';
import { sourceController } from '../controllers/sourceController';

const router = Router();

// Dashboard
router.get('/dashboard', dashboardController.getDashboard);

// Sources
router.get('/sources', sourceController.list);
router.get('/sources/create', sourceController.getCreateForm);
router.post('/sources', sourceController.create);

import { eventController } from '../controllers/eventController';

// ...

// Events
router.get('/events', eventController.list);
router.get('/events/:id', eventController.show);

export default router;

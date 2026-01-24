import { Router } from 'express';
import { webhookController } from '../controllers/webhookController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// Public endpoint (protected by signature)
router.post('/webhooks', authMiddleware, webhookController.receive);

// API Endpoints for retrieving webhooks (JSON)
router.get('/webhooks', webhookController.list);
router.get('/webhooks/:id', webhookController.getById);

export default router;

import { Router } from 'express';
import { webhookController } from '../controllers/webhookController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// Public endpoint (protected by signature)
router.post('/webhooks', authMiddleware, webhookController.receive);

export default router;

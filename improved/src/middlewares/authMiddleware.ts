import { Request, Response, NextFunction } from 'express';
import { sourceService } from '../services/sourceService';

// Middleware to authenticate webhook requests
export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let signature = req.headers['x-webhook-signature'];

        if (!signature) {
            return res.status(401).json({ error: 'Missing signature' });
        }

        // Handle potential duplicate headers (Array or comma-separated string)
        if (Array.isArray(signature)) {
            signature = signature[0];
        } else if (signature.includes(',')) {
            // Take the first one if multiple are sent
            signature = signature.split(',')[0].trim();
        }

        // Use rawBody captured by express.json() verify callback
        // Fallback to JSON.stringify only if rawBody is missing (should verify setup)
        const payloadString = (req as any).rawBody
            ? (req as any).rawBody.toString('utf8')
            : JSON.stringify(req.body);



        // Delegate authentication logic to Service
        const sourceIdHeader = req.headers['x-source-id'] as string;

        const matchedSource = await sourceService.authenticate(signature, payloadString, sourceIdHeader);

        if (!matchedSource) {
            return res.status(401).json({ error: 'Invalid signature or source not found' });
        }

        // Attach source to request for controller to use
        (req as any).webhookSource = matchedSource;
        next();

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Authentication failed' });
    }
};

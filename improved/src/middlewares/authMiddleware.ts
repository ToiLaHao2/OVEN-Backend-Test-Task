import { Request, Response, NextFunction } from 'express';
import { sourceRepository } from '../repositories/sourceRepository';
import { verifySignature } from '../utils/hmac';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const signature = req.headers['x-webhook-signature'] as string;

        if (!signature) {
            return res.status(401).json({ error: 'Missing signature' });
        }

        // Use rawBody captured by express.json() verify callback
        // Fallback to JSON.stringify only if rawBody is missing (should verify setup)
        const payloadString = (req as any).rawBody
            ? (req as any).rawBody.toString('utf8')
            : JSON.stringify(req.body);

        let matchedSource = null;

        // OPTIMIZATION: Check if request includes Source ID
        const sourceIdHeader = req.headers['x-source-id'] as string;

        if (sourceIdHeader) {
            // Fast Path: Direct lookup
            const fastSource = await sourceRepository.findById(sourceIdHeader);
            if (fastSource && verifySignature(payloadString, signature, fastSource.secret)) {
                matchedSource = fastSource;
            }
        }

        // Fallback: Iterate all sources (O(N)) if specific source not found or header missing
        if (!matchedSource) {
            const sources = await sourceRepository.getSecrets();
            for (const source of sources) {
                // If header was provided but ID didn't match, we still try others just in case 
                // (though arguably we shouldn't if header was specific. But let's be robust/permissive).
                if (verifySignature(payloadString, signature, source.secret)) {
                    // Fetch full source for controller
                    matchedSource = await sourceRepository.findById(source.id);
                    break;
                }
            }
        }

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

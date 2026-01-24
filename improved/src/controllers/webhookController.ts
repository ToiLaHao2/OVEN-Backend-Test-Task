import { Request, Response } from 'express';
import { webhookService } from '../services/webhookService';

export const webhookController = {
    async receive(req: Request, res: Response) {
        try {
            const { source, event, payload } = req.body;
            const headers = req.headers;

            // Get the source identified by middleware
            const matchedSource = (req as any).webhookSource;

            // Validation
            if (!event) {
                return res.status(400).json({ error: 'Missing "event" field' });
            }

            const result = await webhookService.processWebhook(
                event,
                req.body, // Store full body as payload for now
                headers,
                matchedSource?.id
            );

            if (result.status === 'duplicate') {
                return res.status(200).json({ message: 'Event already processed' });
            }

            res.status(200).json({ success: true, id: result.event.id });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

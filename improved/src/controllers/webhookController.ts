import { Request, Response } from 'express';
import { eventService } from '../services/eventService';
import { webhookService } from '../services/webhookService';

export const webhookController = {
    // API to receive webhooks from sources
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
    },

    // API to list webhooks
    async list(req: Request, res: Response) {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            const sourceId = req.query.sourceId as string || undefined;

            const result = await eventService.listEvents(page, limit, sourceId);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: 'Error listing webhooks' });
        }
    },

    // API to get webhook by id
    async getById(req: Request, res: Response) {
        try {
            const event = await eventService.getEventById(req.params.id);
            if (!event) {
                return res.status(404).json({ error: 'Webhook not found' });
            }
            res.json(event);
        } catch (error) {
            res.status(500).json({ error: 'Error retrieving webhook' });
        }
    }
};

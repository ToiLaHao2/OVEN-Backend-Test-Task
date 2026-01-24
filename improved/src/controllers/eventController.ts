import { Request, Response } from 'express';
import { eventService } from '../services/eventService';
import { prisma } from '../prisma/client';

export const eventController = {
    async list(req: Request, res: Response) {
        const page = parseInt(req.query.page as string) || 1;
        const limit = 10;
        const sourceId = req.query.sourceId as string || undefined;

        try {
            const result = await eventService.listEvents(page, limit, sourceId);

            // Get sources for filter dropdown
            const sources = await prisma.webhookSource.findMany({ select: { id: true, name: true } });

            res.render('events/index', {
                title: 'Webhook Events',
                events: result.data,
                pagination: result,
                sources,
                currentFilter: sourceId
            });
        } catch (error) {
            res.status(500).send('Error listing events');
        }
    },

    async show(req: Request, res: Response) {
        try {
            const event = await eventService.getEventById(req.params.id);
            if (!event) return res.status(404).send('Event not found');

            res.render('events/show', {
                title: `Event ${event.id}`,
                event
            });
        } catch (error) {
            res.status(500).send('Error retrieving event');
        }
    }
};

import { Request, Response } from 'express';
import { prisma } from '../prisma/client';

export const dashboardController = {
    // API to show dashboard and show to SSR UI
    async getDashboard(req: Request, res: Response) {
        try {
            const [sourceCount, eventCount] = await Promise.all([
                prisma.webhookSource.count(),
                prisma.webhookEvent.count()
            ]);

            const recentEvents = await prisma.webhookEvent.findMany({
                take: 5,
                orderBy: { receivedAt: 'desc' },
                include: { source: true }
            });

            res.render('dashboard/index', {
                title: 'Dashboard',
                stats: {
                    sources: sourceCount,
                    events: eventCount
                },
                recentEvents
            });
        } catch (error) {
            console.error(error);
            res.status(500).send('Error loading dashboard');
        }
    }
};

import { webhookRepository } from '../repositories/webhookRepository';

export const eventService = {
    // List events
    async listEvents(page: number, limit: number, sourceId?: string) {
        const skip = (page - 1) * limit;

        const whereClause = sourceId ? { sourceId } : {};

        const [data, total] = await Promise.all([
            webhookRepository.findMany({
                where: whereClause,
                orderBy: { receivedAt: 'desc' },
                skip,
                take: limit,
                include: { source: true }
            }),
            webhookRepository.count({ where: whereClause })
        ]);

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    },

    // Get event by ID
    async getEventById(id: string) {
        return webhookRepository.findById(id);
    }
};

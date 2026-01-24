// Webhook repository
import { prisma } from '../prisma/client';
import { WebhookEvent } from '../models/types';

export const webhookRepository = {
    // Save a new event
    async save(data: { event: string; payload: string; headers: string; idempotencyKey?: string | null; sourceId?: string | null }) {
        return prisma.webhookEvent.create({ data });
    },

    // Find an event by idempotency key
    async findByIdempotencyKey(key: string) {
        return prisma.webhookEvent.findFirst({ where: { idempotencyKey: key } });
    },

    // Find an event by ID
    async findById(id: string) {
        return prisma.webhookEvent.findUnique({
            where: { id },
            include: { source: true }
        });
    },

    // Count all events
    async count(args?: any) {
        return prisma.webhookEvent.count(args);
    },

    // Find many events
    async findMany(args: any) {
        return prisma.webhookEvent.findMany(args);
    }
};

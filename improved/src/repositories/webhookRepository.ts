import { prisma } from '../prisma/client';
import { WebhookEvent } from '../models/types';

export const webhookRepository = {
    async save(data: { event: string; payload: string; headers: string; idempotencyKey?: string | null; sourceId?: string | null }) {
        return prisma.webhookEvent.create({ data });
    },

    async findByIdempotencyKey(key: string) {
        return prisma.webhookEvent.findFirst({ where: { idempotencyKey: key } });
    },

    async findById(id: string) {
        return prisma.webhookEvent.findUnique({
            where: { id },
            include: { source: true }
        });
    },

    async count(args?: any) {
        return prisma.webhookEvent.count(args);
    },

    async findMany(args: any) {
        return prisma.webhookEvent.findMany(args);
    }
};

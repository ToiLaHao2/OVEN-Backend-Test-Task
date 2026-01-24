import { prisma } from '../prisma/client';
import { WebhookSource } from '../models/types';

export const sourceRepository = {
    async create(name: string, secret: string) {
        return prisma.webhookSource.create({
            data: { name, secret }
        });
    },

    async findAll() {
        return prisma.webhookSource.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                _count: { select: { events: true } }
            }
        });
    },

    async findById(id: string) {
        return prisma.webhookSource.findUnique({ where: { id } });
    },

    async count() {
        return prisma.webhookSource.count();
    },

    // Used by auth middleware to fetch all potential secrets
    // Ideally cached in Redis in production
    async getSecrets() {
        return prisma.webhookSource.findMany({
            select: { id: true, secret: true }
        });
    },

    async delete(id: string) {
        return prisma.webhookSource.delete({ where: { id } });
    }
};

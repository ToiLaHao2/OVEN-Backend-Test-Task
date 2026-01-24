// Source repository
import { prisma } from '../prisma/client';
import { WebhookSource } from '../models/types';

export const sourceRepository = {
    // Create a new source
    async create(name: string, secret: string) {
        return prisma.webhookSource.create({
            data: { name, secret }
        });
    },

    // Find all sources
    async findAll() {
        return prisma.webhookSource.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                _count: { select: { events: true } }
            }
        });
    },

    // Find a source by ID
    async findById(id: string) {
        return prisma.webhookSource.findUnique({ where: { id } });
    },

    // Count all sources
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

    // Delete a source by ID
    async delete(id: string) {
        return prisma.webhookSource.delete({ where: { id } });
    }
};

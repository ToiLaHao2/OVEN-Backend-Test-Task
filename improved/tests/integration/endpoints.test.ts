import request from 'supertest';
import app from '../../src/app';
import { prisma } from '../../src/prisma/client';

describe('System Health Check (Smoke Tests)', () => {
    beforeAll(async () => {
        // Ensure app is "ready" by having at least one source (if DB is empty)
        // This prevents redirect to /setup during tests if DB is fresh
        const count = await prisma.webhookSource.count();
        if (count === 0) {
            await prisma.webhookSource.create({
                data: { name: 'Smoke Test Source', secret: 'smoke_secret' }
            });
        }
    });

    afterAll(async () => {
        await prisma.$disconnect();
    });

    describe('HTML Pages', () => {
        it('should load Dashboard', async () => {
            const res = await request(app).get('/dashboard');
            expect(res.status).toBe(200);
            expect(res.text).toContain('Dashboard');
        });

        it('should load Sources page', async () => {
            const res = await request(app).get('/sources');
            expect(res.status).toBe(200);
            expect(res.text).toContain('Webhook Sources');
        });

        it('should load Events page', async () => {
            const res = await request(app).get('/events');
            expect(res.status).toBe(200);
            expect(res.text).toContain('Webhook Events');
        });

        it('should load Setup page', async () => {
            const res = await request(app).get('/setup');
            expect(res.status).toBe(200);
            expect(res.text).toContain('Setup');
        });
    });

    describe('API Endpoints (JSON)', () => {
        it('should return JSON for GET /webhooks', async () => {
            const res = await request(app).get('/webhooks');
            expect(res.status).toBe(200);
            expect(res.header['content-type']).toMatch(/json/);
            expect(res.body).toHaveProperty('data');
        });
    });
});

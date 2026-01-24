import request from 'supertest';
import app from '../../src/app';
import { prisma } from '../../src/prisma/client';
import crypto from 'crypto';

describe('POST /webhooks Integration Flow', () => {
    let sourceId: string;
    const secret = 'test_secret_123';

    beforeAll(async () => {
        // Clean up database before tests
        await prisma.webhookEvent.deleteMany();
        await prisma.webhookSource.deleteMany();

        // Create a test source
        const source = await prisma.webhookSource.create({
            data: {
                name: 'Integration Test Source',
                secret: secret
            }
        });
        sourceId = source.id;
    });

    afterAll(async () => {
        // Cleanup
        await prisma.webhookEvent.deleteMany();
        await prisma.webhookSource.deleteMany();
        await prisma.$disconnect();
    });

    it('should successfully authenticate and process a valid signed webhook', async () => {
        const payload = {
            event: 'order.created',
            data: {
                id: 123,
                amount: 100
            }
        };

        const payloadString = JSON.stringify(payload);
        const signature = crypto
            .createHmac('sha256', secret)
            .update(payloadString)
            .digest('hex');

        const response = await request(app)
            .post('/webhooks')
            .set('x-webhook-signature', signature)
            .set('Content-Type', 'application/json')
            // Sending object, supertest handles JSON.stringify
            .send(payload);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success', true);

        // Verify event was saved to DB
        const savedEvent = await prisma.webhookEvent.findFirst({
            where: { sourceId: sourceId }
        });

        expect(savedEvent).toBeTruthy();
        expect(JSON.parse(savedEvent!.payload as string)).toEqual(payload);

        // Verify retrieval via API (List)
        const listResponse = await request(app).get('/webhooks');
        expect(listResponse.status).toBe(200);
        expect(Array.isArray(listResponse.body.data)).toBe(true);
        expect(listResponse.body.data.length).toBeGreaterThan(0);
        expect(listResponse.body.data[0].id).toBe(savedEvent!.id);

        // Verify retrieval via API (Get By ID)
        const detailResponse = await request(app).get(`/webhooks/${savedEvent!.id}`);
        expect(detailResponse.status).toBe(200);
        expect(detailResponse.body.id).toBe(savedEvent!.id);
        expect(JSON.parse(detailResponse.body.payload)).toEqual(payload);
    });

    it('should reject a webhook with invalid signature', async () => {
        const payload = { foo: 'bar' };
        const invalidSignature = 'invalid_signature_hash';

        const response = await request(app)
            .post('/webhooks')
            .set('x-webhook-signature', invalidSignature)
            .send(payload);

        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('error', 'Invalid signature or source not found');
    });

    it('should reject a webhook with missing signature', async () => {
        const response = await request(app)
            .post('/webhooks')
            .send({ foo: 'bar' });

        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('error', 'Missing signature');
    });
});

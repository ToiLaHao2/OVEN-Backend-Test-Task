import { webhookService } from '../../src/services/webhookService';
import { webhookRepository } from '../../src/repositories/webhookRepository';

// Mock the repository
jest.mock('../../src/repositories/webhookRepository');

describe('Webhook Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('processWebhook', () => {
        it('should process new webhook successfully', async () => {
            const eventData = {
                event: 'payment.success',
                payload: { amount: 100 },
                headers: { 'content-type': 'application/json' }
            };

            const mockSavedEvent = {
                id: 'evt_123',
                ...eventData,
                payload: JSON.stringify(eventData.payload),
                headers: JSON.stringify(eventData.headers),
                receivedAt: new Date()
            };

            (webhookRepository.findByIdempotencyKey as jest.Mock).mockResolvedValue(null);
            (webhookRepository.save as jest.Mock).mockResolvedValue(mockSavedEvent);

            const result = await webhookService.processWebhook(
                eventData.event,
                eventData.payload,
                eventData.headers
            );

            expect(result.status).toBe('success');
            expect(result.event).toEqual(mockSavedEvent);
            expect(webhookRepository.save).toHaveBeenCalled();
        });

        it('should return duplicate status if idempotency key exists', async () => {
            const existingEvent = { id: 'evt_existing' };
            const headers = { 'idempotency-key': 'unique-key-123' };

            (webhookRepository.findByIdempotencyKey as jest.Mock).mockResolvedValue(existingEvent);

            const result = await webhookService.processWebhook(
                'test',
                {},
                headers
            );

            expect(result.status).toBe('duplicate');
            expect(result.event).toEqual(existingEvent);
            expect(webhookRepository.save).not.toHaveBeenCalled();
        });
    });
});

import { webhookRepository } from '../repositories/webhookRepository';

export const webhookService = {
    // Process webhook
    async processWebhook(event: string, payload: any, headers: any, sourceId?: string) {
        const idempotencyKey = headers['idempotency-key'] || headers['x-idempotency-key'];

        // 1. Idempotency Check
        if (idempotencyKey) {
            const existingEvent = await webhookRepository.findByIdempotencyKey(idempotencyKey);
            if (existingEvent) {
                return { status: 'duplicate', event: existingEvent };
            }
        }

        // 2. Save Event
        const webhookEvent = await webhookRepository.save({
            event,
            payload: JSON.stringify(payload),
            headers: JSON.stringify(headers),
            idempotencyKey,
            sourceId
        });

        return { status: 'success', event: webhookEvent };
    }
};

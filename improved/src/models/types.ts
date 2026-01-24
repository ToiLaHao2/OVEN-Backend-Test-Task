// Types for models
import { WebhookSource as PWebhookSource, WebhookEvent as PWebhookEvent } from '@prisma/client';

export type WebhookSource = PWebhookSource;
export type WebhookEvent = PWebhookEvent;

export interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

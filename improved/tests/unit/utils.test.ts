import { verifySignature } from '../../src/utils/hmac';
import { generateId, generateSecret } from '../../src/utils/idGenerator';
import crypto from 'crypto';

describe('HMAC Utils', () => {
    it('should verify correct signature', () => {
        const secret = 'valid-secret';
        const payload = JSON.stringify({ test: true });
        const signature = crypto.createHmac('sha256', secret).update(payload).digest('hex');

        expect(verifySignature(payload, signature, secret)).toBe(true);
    });

    it('should reject incorrect signature', () => {
        const secret = 'valid-secret';
        const payload = JSON.stringify({ test: true });
        const signature = 'invalid-signature';

        expect(verifySignature(payload, signature, secret)).toBe(false);
    });

    it('should reject signature signed with different secret', () => {
        const secret = 'valid-secret';
        const otherSecret = 'other-secret';
        const payload = JSON.stringify({ test: true });
        const signature = crypto.createHmac('sha256', otherSecret).update(payload).digest('hex');

        expect(verifySignature(payload, signature, secret)).toBe(false);
    });
});

describe('ID Generator Utils', () => {
    it('should generate a UUID', () => {
        const id = generateId();
        expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
    });

    it('should generate a secret starting with whsec_', () => {
        const secret = generateSecret();
        expect(secret).toMatch(/^whsec_[0-9a-f]{48}$/);
    });
});

import crypto from 'crypto';

// Generate ID
export const generateId = (): string => {
    return crypto.randomUUID();
};

// Generate secret
export const generateSecret = (): string => {
    return `whsec_${crypto.randomBytes(24).toString('hex')}`;
};

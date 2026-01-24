import crypto from 'crypto';

export const generateId = (): string => {
    return crypto.randomUUID();
};

export const generateSecret = (): string => {
    return `whsec_${crypto.randomBytes(24).toString('hex')}`;
};

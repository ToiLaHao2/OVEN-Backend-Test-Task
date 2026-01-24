import { sourceRepository } from '../repositories/sourceRepository';
import { generateSecret } from '../utils/idGenerator';
import { verifySignature } from '../utils/hmac';

export const sourceService = {
    async listSources() {
        return sourceRepository.findAll();
    },

    async createSource(name: string) {
        const secret = generateSecret();
        return sourceRepository.create(name, secret);
    },

    async deleteSource(id: string) {
        return sourceRepository.delete(id);
    },

    async authenticate(signature: string, payload: string, sourceIdHeader?: string) {
        // 1. Fast Path: Direct lookup by ID
        if (sourceIdHeader) {
            const fastSource = await sourceRepository.findById(sourceIdHeader);
            if (fastSource && verifySignature(payload, signature, fastSource.secret)) {
                return fastSource;
            }
        }

        // 2. Slow Path: Iterate all sources
        const sources = await sourceRepository.getSecrets();
        for (const source of sources) {
            if (verifySignature(payload, signature, source.secret)) {
                return sourceRepository.findById(source.id);
            }
        }

        return null; // Auth failed
    }
};

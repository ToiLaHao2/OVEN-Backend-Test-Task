import { sourceRepository } from '../repositories/sourceRepository';
import { generateSecret } from '../utils/idGenerator';
import { verifySignature } from '../utils/hmac';

export const sourceService = {
    // List sources
    async listSources() {
        return sourceRepository.findAll();
    },

    // Create a new source
    async createSource(name: string) {
        const secret = generateSecret();
        return sourceRepository.create(name, secret);
    },

    // Delete a source
    async deleteSource(id: string) {
        return sourceRepository.delete(id);
    },

    // Authenticate source
    async authenticate(signature: string, payload: string, sourceIdHeader?: string) {
        // 1. Fast Path: Direct lookup by ID
        if (sourceIdHeader) {
            const fastSource = await sourceRepository.findById(sourceIdHeader);
            if (fastSource) {
                const isValid = verifySignature(payload, signature, fastSource.secret);
                if (isValid) return fastSource;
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

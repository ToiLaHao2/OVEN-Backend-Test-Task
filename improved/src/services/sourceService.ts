import { sourceRepository } from '../repositories/sourceRepository';
import { generateSecret } from '../utils/idGenerator';

export const sourceService = {
    async listSources() {
        return sourceRepository.findAll();
    },

    async createSource(name: string) {
        const secret = generateSecret();
        return sourceRepository.create(name, secret);
    },

    async deleteSource(id: string) {
        // Not implemented in repo yet
        throw new Error('Delete not implemented');
    }
};

import { sourceService } from '../../src/services/sourceService';
import { sourceRepository } from '../../src/repositories/sourceRepository';

// Mock the repository
jest.mock('../../src/repositories/sourceRepository');

describe('Source Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('createSource', () => {
        it('should create a source with generated secret', async () => {
            const mockSource = {
                id: '123',
                name: 'Test Source',
                secret: 'whsec_abc',
                createdAt: new Date()
            };

            (sourceRepository.create as jest.Mock).mockResolvedValue(mockSource);

            const result = await sourceService.createSource('Test Source');

            expect(result).toEqual(mockSource);
            expect(sourceRepository.create).toHaveBeenCalledWith('Test Source', expect.stringMatching(/^whsec_/));
        });
    });

    describe('listSources', () => {
        it('should return list of sources', async () => {
            const mockSources = [
                { id: '1', name: 'S1', _count: { events: 10 } },
                { id: '2', name: 'S2', _count: { events: 5 } }
            ];

            (sourceRepository.findAll as jest.Mock).mockResolvedValue(mockSources);

            const result = await sourceService.listSources();

            expect(result).toEqual(mockSources);
            expect(sourceRepository.findAll).toHaveBeenCalled();
        });
    });


    describe('authenticate', () => {
        const secret = 'valid-secret';
        const rawBody = JSON.stringify({ test: true });

        // We need real crypto for this test to match what verifySignature does
        const crypto = require('crypto');
        const validSignature = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');

        it('should return source if header ID acts as fast path', async () => {
            const mockSource = { id: 's1', secret };
            (sourceRepository.findById as jest.Mock).mockResolvedValue(mockSource);

            const result = await sourceService.authenticate(validSignature, rawBody, 's1');

            expect(result).toEqual(mockSource);
            expect(sourceRepository.findById).toHaveBeenCalledWith('s1');
        });

        it('should fallback to iteration if header missing', async () => {
            const mockSources = [{ id: 's2', secret }];
            (sourceRepository.getSecrets as jest.Mock).mockResolvedValue(mockSources);
            (sourceRepository.findById as jest.Mock).mockResolvedValue(mockSources[0]);

            const result = await sourceService.authenticate(validSignature, rawBody, undefined);

            expect(result).toEqual(mockSources[0]);
            expect(sourceRepository.getSecrets).toHaveBeenCalled();
        });

        it('should fail if signature invalid', async () => {
            const mockSource = { id: 's1', secret };
            (sourceRepository.findById as jest.Mock).mockResolvedValue(mockSource);

            const result = await sourceService.authenticate('bad-sig', rawBody, 's1');

            expect(result).toBeNull();
        });
    });
});

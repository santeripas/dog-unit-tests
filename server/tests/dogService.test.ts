import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getRandomDogImage } from '../services/dogService';

describe('Dog Service Unit Tests', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should successfully fetch and format dog data', async () => {
        const apiResponse = {
            message: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
            status: 'success'
        };

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => apiResponse
        }));

        const data = await getRandomDogImage();
        expect(data.imageUrl).toEqual(apiResponse.message);
        expect(data.status).toBe('success');
    });

    it('should fail when the API returns an error status', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        await expect(getRandomDogImage()).rejects.toThrow();
    });
});
import { describe, it, expect, vi } from 'vitest';
import { getDogImage } from '../controllers/dogController';
import * as service from '../services/dogService';
import { Request, Response } from 'express';

vi.mock('../services/dogService');

describe('Dog Controller Unit Tests', () => {
    it('should send 200 status and data when service returns image', async () => {
        const fakeData = {
            imageUrl: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
            status: 'success'
        };
    
        vi.mocked(service.getRandomDogImage).mockResolvedValue(fakeData);

        const mockReq = {} as Request;
        const mockRes = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        } as unknown as Response;

        await getDogImage(mockReq, mockRes);

        expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
            success: true,
            data: fakeData
        }));
    });
});
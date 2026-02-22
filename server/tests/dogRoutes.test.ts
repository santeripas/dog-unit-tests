import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express, { Request, Response } from 'express';
import dogRoutes from '../routes/dogRoutes';
import * as controller from '../controllers/dogController';

vi.mock('../controllers/dogController');

const testApp = express();
testApp.use(express.json());
testApp.use('/api/dogs', dogRoutes);

describe('Dog API Route Tests', () => {
    it('GET /api/dogs/random returns success status', async () => {
        const imageLink = 'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg';

        vi.mocked(controller.getDogImage).mockImplementation(async (_req: Request, res: Response) => {
            res.status(200).send({
                success: true,
                data: { imageUrl: imageLink, status: 'success' }
            });
        });

        const result = await request(testApp).get('/api/dogs/random');
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data.imageUrl).toBe(imageLink);
    });

    it('GET /api/dogs/random returns 500 on server error', async () => {
        const errorMsg = 'Failed to fetch dog image: Network error';

        vi.mocked(controller.getDogImage).mockImplementation(async (_req: Request, res: Response) => {
            res.status(500).json({ success: false, error: errorMsg });
        });

        const result = await request(testApp).get('/api/dogs/random');
        expect(result.status).toBe(500);
        expect(result.body.success).toBe(false);
        expect(result.body.error).toBe(errorMsg);
    });
});
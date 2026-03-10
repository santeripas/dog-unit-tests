import { describe, test, expect } from 'vitest';
import request from 'supertest';
import express, { Express } from 'express';
import cors from 'cors';
import dogRouter from '../routes/dogRoutes';

const testApp: Express = express();

testApp.use(cors());
testApp.use(express.json());
testApp.use('/api/dogs', dogRouter);

testApp.use((_req, res) => {
  res.status(404).send({
    success: false,
    error: 'Resource not found'
  });
});

testApp.use((error: any, _req: any, res: any, _next: any) => {
  res.status(500).send({
    success: false,
    error: error.message || 'Server Error'
  });
});

describe('Automated Dog API Endpoints', () => {
  
  test('should successfully fetch a random dog image URL', async () => {
    const apiResponse = await request(testApp)
      .get('/api/dogs/random')
      .expect('Content-Type', /json/)
      .expect(200);

    const { body } = apiResponse;

    expect(body.success).toBeTruthy();
    expect(body.data).not.toBeNull();
    expect(body.data.imageUrl).toBeDefined();
    expect(typeof body.data.imageUrl).toBe('string');
  });

  test('should return 404 when requesting an undefined route', async () => {
    const apiErrorResponse = await request(testApp)
      .get('/api/dogs/invalid-path');

    expect(apiErrorResponse.statusCode).toBe(404);
    
    expect(apiErrorResponse.body).toHaveProperty('error');
    expect(apiErrorResponse.body.error).toContain('not found');
  });
});
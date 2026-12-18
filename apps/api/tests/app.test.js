import { describe, expect, it } from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { signAccessToken } from '#core/security/tokens.js';

const app = createApp();
const tokenFor = (role) => signAccessToken({ id: '64b7f0c2a1b2c3d4e5f60718', role, coach: null });

describe('HTTP contract', () => {
  // These tests never connect a database, so health must report it as down
  it('reports unhealthy while the database is down', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(503);
    expect(res.body).toEqual({
      success: false,
      error: { code: 'SERVICE_UNAVAILABLE', message: expect.any(String) },
    });
  });

  it('sets security headers', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('answers unknown routes with the error envelope', async () => {
    const res = await request(app).get('/api/v1/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      error: { code: 'NOT_FOUND', message: expect.any(String) },
    });
  });

  it('rejects malformed JSON', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email":');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('BAD_REQUEST');
  });

  it('returns field-level validation errors', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({ password: '' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ location: 'body', path: 'email' })]),
    );
  });
});

describe('serverless database connection', () => {
  it('connects before handling a request', async () => {
    let calls = 0;
    const serverless = createApp({ ensureDatabase: async () => calls++ });
    const res = await request(serverless).get('/api/v1/users/me');
    expect(calls).toBe(1);
    expect(res.status).toBe(401); // reached the route
  });

  it('answers 503 when the database cannot be reached', async () => {
    const serverless = createApp({
      ensureDatabase: () =>
        Promise.reject(new mongoose.Error.MongooseServerSelectionError('connect ECONNREFUSED')),
    });
    const res = await request(serverless).get('/api/v1/users/me');
    expect(res.status).toBe(503);
    expect(res.body.error.code).toBe('SERVICE_UNAVAILABLE');
  });
});

describe('auth guards', () => {
  it('requires a token', async () => {
    const res = await request(app).get('/api/v1/users/me');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('rejects a forged token', async () => {
    const res = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', 'Bearer abc.def.ghi');
    expect(res.status).toBe(401);
  });

  it('stops clients from creating exercises', async () => {
    const res = await request(app)
      .post('/api/v1/exercises')
      .set('Authorization', `Bearer ${tokenFor('client')}`)
      .send({ name: 'Squat', muscleGroups: ['quads'] });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('validates ids before touching the database', async () => {
    const res = await request(app)
      .get('/api/v1/exercises/not-an-id')
      .set('Authorization', `Bearer ${tokenFor('coach')}`);
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});

import request from 'supertest';
import Fastify from 'fastify';
import { describe } from 'node:test';

describe('Fastify server', () => {
  let app: any;

  beforeAll(async () => {
    app = Fastify();
    app.get('/ping', async () => ({ pong: true }));

    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /ping should return pong', async () => {
    const res = await request(app.server).get('/ping');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ pong: true });
  });
});

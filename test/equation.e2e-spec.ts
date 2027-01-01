import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';

const INVALID_A = "Coefficient 'a' must not be zero.";

describe('Equation (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each([
    ['', 200, 'Equation endpoint is working'],
    ['/seconddegree?a=1&b=-5&c=6', 200, 'Value x1: 3, Value x2: 2'],
    ['/seconddegree?a=1&b=-4&c=4', 200, 'Value x1: 2'],
    ['/seconddegree?a=1&b=1&c=1', 200, 'The equation has no real roots'],
    ['/firstdegree?a=0&b=3', 400, INVALID_A],
    ['/seconddegree?a=0&b=1&c=1', 400, INVALID_A],
    ['/firstdegree', 400, INVALID_A],
  ])('GET /api/equation%s -> %i as text', async (path, status, body) => {
    const response = await request(app.getHttpServer()).get(
      `/api/equation${path}`,
    );

    expect(response.status).toBe(status);
    expect(response.type).toBe('text/plain');
    expect(response.text).toBe(body);
  });

  it.each([
    ['a=2&b=-8', 4],
    ['a=2', 0],
  ])('GET /api/equation/firstdegree?%s -> %d as JSON', async (query, root) => {
    const response = await request(app.getHttpServer()).get(
      `/api/equation/firstdegree?${query}`,
    );

    expect(response.status).toBe(200);
    expect(response.type).toBe('application/json');
    expect(response.body).toBe(root);
  });

  it('rejects a parameter that is not a number', () => {
    return request(app.getHttpServer())
      .get('/api/equation/firstdegree?a=abc&b=1')
      .expect(400);
  });
});

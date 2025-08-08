const request = require('supertest');
const app = require('../index');

describe('Application Health', () => {
  test('GET /health should return 200', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body.status).toBe('healthy');
  });

  // TODO: This test will fail until metrics endpoint is fixed
  test('GET /metrics should return prometheus metrics', async () => {
    const response = await request(app)
      .get('/metrics')
      .expect(200);
    
    expect(response.text).toContain('http_request_duration');
  });

  // TODO: Add database connection tests
  // TODO: Add Redis connection tests
});

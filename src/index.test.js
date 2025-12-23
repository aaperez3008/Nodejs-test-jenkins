const request = require('supertest');
const app = require('./index');

describe('Express App Tests', () => {
  test('GET / should return welcome message', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);
    
    expect(response.body).toHaveProperty('message');
    expect(response.body).toHaveProperty('status', 'running');
    expect(response.body).toHaveProperty('timestamp');
  });

  test('GET /health should return health status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('uptime');
    expect(typeof response.body.uptime).toBe('number');
  });

  test('GET /api/info should return app information', async () => {
    const response = await request(app)
      .get('/api/info')
      .expect(200);
    
    expect(response.body).toHaveProperty('app', 'express-prod-demo');
    expect(response.body).toHaveProperty('version');
    expect(response.body).toHaveProperty('node');
  });

  test('GET /nonexistent should return 404', async () => {
    await request(app)
      .get('/nonexistent')
      .expect(404);
  });
});


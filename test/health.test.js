const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
test('GET /health reports degraded without MongoDB', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 503);
  assert.equal(res.body.status, 'degraded');
  assert.equal(res.body.db, 'down');
});
test('Metrics are not public by default', async () => {
  if (process.env.ENABLE_METRICS !== 'true') {
    const res = await request(app).get('/metrics');
    assert.equal(res.status, 404);
  }
});

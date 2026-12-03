const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

test('GET / returns server information', async () => {
  const res = await request(app).get('/');
  assert.equal(res.status, 201);
  assert.ok(res.body.message);
});
test('GET /notes without token is denied', async () => {
  const res = await request(app).get('/notes');
  assert.equal(res.status, 401);
});
test('Login rejects non-string credentials', async () => {
  const res = await request(app).post('/auth/login').send({ email: { $gt: '' }, password: 'x' });
  assert.equal(res.status, 401);
});
test('Helmet sets security headers', async () => {
  const res = await request(app).get('/');
  assert.equal(res.headers['x-content-type-options'], 'nosniff');
});

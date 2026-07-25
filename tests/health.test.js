// Pruebas del endpoint de monitoreo /health (no requiere base de datos).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('GET / responde con la portada de la API', async () => {
  const res = await request(app).get('/');
  assert.equal(res.status, 200);
  assert.ok(res.body.api.includes('CafeSV'));
});

test('GET /health responde status ok', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(typeof res.body.uptime_segundos, 'number');
});

test('Ruta inexistente responde 404 en JSON', async () => {
  const res = await request(app).get('/ruta-que-no-existe');
  assert.equal(res.status, 404);
  assert.ok(res.body.error);
});

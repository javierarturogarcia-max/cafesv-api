// Pruebas de integracion de /api/fincas (requieren base de datos con esquema cargado).
// En CI, el servicio de PostgreSQL de GitHub Actions provee la base de datos.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import { pool } from '../src/db/pool.js';

after(async () => {
  await pool.end();
});

test('GET /api/fincas devuelve una lista', async () => {
  const res = await request(app).get('/api/fincas');
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(res.body.data));
});

test('POST /api/fincas rechaza datos invalidos (400)', async () => {
  const res = await request(app).post('/api/fincas').send({ nombre: 'ab' });
  assert.equal(res.status, 400);
  assert.ok(Array.isArray(res.body.detalles));
});

test('POST /api/fincas crea una finca valida (201)', async () => {
  const nueva = {
    nombre: 'Finca de Prueba CI',
    region: 'Apaneca-Ilamatepec',
    municipio: 'Apaneca',
    altitud_msnm: 1500,
    variedad: 'Pacamara',
    proceso: 'lavado',
    notas_cata: 'Prueba automatizada.',
    puntaje_taza: 87.5,
  };
  const res = await request(app).post('/api/fincas').send(nueva);
  assert.equal(res.status, 201);
  assert.equal(res.body.data.nombre, nueva.nombre);
  assert.ok(res.body.data.id > 0);
});

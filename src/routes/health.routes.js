// Endpoints de monitoreo.
//  /health     -> liveness: la API esta viva (no depende de la BD).
//  /health/db  -> readiness: la API puede hablar con la base de datos.
import { Router } from 'express';
import { pingDb } from '../db/pool.js';

const router = Router();
const startedAt = Date.now();

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'cafesv-api',
    uptime_segundos: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});

router.get('/db', async (req, res) => {
  try {
    const ok = await pingDb();
    res.json({ status: ok ? 'ok' : 'degraded', database: ok ? 'conectada' : 'sin respuesta' });
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'no disponible', detalle: err.message });
  }
});

export default router;

// Manejador central de errores. Nunca filtra el stack en produccion.
import { isProd } from '../config/env.js';

export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const payload = { error: err.message || 'Error interno del servidor' };
  if (!isProd) payload.stack = err.stack;
  if (status >= 500) console.error('[ERROR]', err);
  res.status(status).json(payload);
}

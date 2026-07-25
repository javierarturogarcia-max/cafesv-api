// Punto de entrada: arranca el servidor HTTP.
import app from './app.js';
import { config } from './config/env.js';
import { pool } from './db/pool.js';

const server = app.listen(config.port, () => {
  console.log(`CafeSV API escuchando en puerto ${config.port} (${config.env})`);
});

// Apagado ordenado: cierra el pool de BD antes de salir.
const shutdown = async (signal) => {
  console.log(`\nRecibida senal ${signal}, cerrando...`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

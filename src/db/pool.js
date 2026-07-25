// Pool de conexiones a PostgreSQL. Un solo pool reutilizable para toda la app.
import pg from 'pg';
import { config } from '../config/env.js';

const { Pool } = pg;

// Si hay connectionString (DATABASE_URL) se prioriza; si no, parámetros individuales.
export const pool = config.db.connectionString
  ? new Pool({ connectionString: config.db.connectionString, ssl: config.db.ssl })
  : new Pool({
      host: config.db.host,
      port: config.db.port,
      user: config.db.user,
      password: config.db.password,
      database: config.db.database,
      ssl: config.db.ssl,
    });

// Helper para lanzar consultas parametrizadas (evita inyección SQL).
export const query = (text, params) => pool.query(text, params);

// Verifica que la base de datos responda (usado por /health/db).
export async function pingDb() {
  const { rows } = await pool.query('SELECT 1 AS ok');
  return rows[0]?.ok === 1;
}

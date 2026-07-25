// Carga y centraliza la configuración desde variables de entorno.
// Nada de credenciales quemadas en el código: todo viene del entorno.
import dotenv from 'dotenv';

dotenv.config();

const bool = (v, def = false) =>
  v === undefined ? def : ['1', 'true', 'yes', 'on'].includes(String(v).toLowerCase());

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  db: {
    // Si existe DATABASE_URL se usa directamente (nube). Si no, se arma con parámetros sueltos.
    connectionString: process.env.DATABASE_URL || undefined,
    host: process.env.PGHOST || '127.0.0.1',
    port: Number(process.env.PGPORT) || 5432,
    user: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD || 'postgres',
    database: process.env.PGDATABASE || 'cafesv',
    ssl: bool(process.env.PGSSL) ? { rejectUnauthorized: false } : false,
  },
};

export const isProd = config.env === 'production';

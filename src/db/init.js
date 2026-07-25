// Inicializa la base de datos: crea el esquema y (opcional) carga datos semilla.
//   node src/db/init.js          -> solo esquema
//   node src/db/init.js --seed   -> esquema + datos semilla
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pool } from './pool.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbDir = join(__dirname, '..', '..', 'database');

async function run() {
  const withSeed = process.argv.includes('--seed');
  try {
    const schema = await readFile(join(dbDir, 'schema.sql'), 'utf8');
    await pool.query(schema);
    console.log('Esquema creado correctamente.');

    if (withSeed) {
      const seed = await readFile(join(dbDir, 'seed.sql'), 'utf8');
      await pool.query(seed);
      console.log('Datos semilla insertados correctamente.');
    }
  } catch (err) {
    console.error('Error al inicializar la base de datos:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

run();

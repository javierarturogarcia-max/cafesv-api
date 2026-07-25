// Controlador de fincas cafetaleras: consultar y agregar registros.
import { query } from '../db/pool.js';

const REGIONES_VALIDAS = [
  'Apaneca-Ilamatepec',
  'Alotepec-Metapan',
  'El Balsamo-Quezaltepec',
  'Cacahuatique',
  'Tecapa-Chinameca',
  'Chichontepec',
];

// GET /api/fincas  (opcional: ?region=...)
export async function listarFincas(req, res, next) {
  try {
    const { region } = req.query;
    let sql = 'SELECT * FROM fincas';
    const params = [];
    if (region) {
      params.push(region);
      sql += ' WHERE region = $1';
    }
    sql += ' ORDER BY puntaje_taza DESC NULLS LAST, id ASC';
    const { rows } = await query(sql, params);
    res.json({ total: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
}

// GET /api/fincas/:id
export async function obtenerFinca(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'El id debe ser un numero entero positivo.' });
    }
    const { rows } = await query('SELECT * FROM fincas WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: `No existe una finca con id ${id}.` });
    }
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}

// POST /api/fincas
export async function crearFinca(req, res, next) {
  try {
    const errores = validarFinca(req.body);
    if (errores.length > 0) {
      return res.status(400).json({ error: 'Datos invalidos', detalles: errores });
    }

    const {
      nombre,
      region,
      municipio = null,
      altitud_msnm = null,
      variedad = null,
      proceso = null,
      notas_cata = null,
      puntaje_taza = null,
    } = req.body;

    const { rows } = await query(
      `INSERT INTO fincas
        (nombre, region, municipio, altitud_msnm, variedad, proceso, notas_cata, puntaje_taza)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [nombre.trim(), region.trim(), municipio, altitud_msnm, variedad, proceso, notas_cata, puntaje_taza],
    );

    res.status(201).json({ mensaje: 'Finca registrada correctamente', data: rows[0] });
  } catch (err) {
    next(err);
  }
}

// Validaciones del lado del servidor.
function validarFinca(body = {}) {
  const errores = [];
  const { nombre, region, altitud_msnm, puntaje_taza } = body;

  if (!nombre || String(nombre).trim().length < 3) {
    errores.push('nombre es obligatorio (minimo 3 caracteres).');
  }
  if (!region || !REGIONES_VALIDAS.includes(String(region).trim())) {
    errores.push(`region es obligatoria y debe ser una de: ${REGIONES_VALIDAS.join(', ')}.`);
  }
  if (altitud_msnm !== undefined && altitud_msnm !== null) {
    const a = Number(altitud_msnm);
    if (!Number.isFinite(a) || a < 0 || a > 3000) {
      errores.push('altitud_msnm debe ser un numero entre 0 y 3000.');
    }
  }
  if (puntaje_taza !== undefined && puntaje_taza !== null) {
    const p = Number(puntaje_taza);
    if (!Number.isFinite(p) || p < 0 || p > 100) {
      errores.push('puntaje_taza debe ser un numero entre 0 y 100.');
    }
  }
  return errores;
}

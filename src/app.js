// Construccion de la aplicacion Express (sin arrancar el servidor).
// Se exporta 'app' para poder probarla con supertest sin abrir un puerto.
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { isProd } from './config/env.js';
import fincasRoutes from './routes/fincas.routes.js';
import healthRoutes from './routes/health.routes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Seguridad y utilidades de produccion.
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan(isProd ? 'combined' : 'dev'));

// Portada de la API.
app.get('/', (req, res) => {
  res.json({
    api: 'CafeSV — Fincas Cafetaleras de El Salvador',
    version: '1.0.0',
    endpoints: {
      salud: '/health',
      salud_bd: '/health/db',
      listar_fincas: 'GET /api/fincas',
      filtrar_por_region: 'GET /api/fincas?region=Apaneca-Ilamatepec',
      obtener_finca: 'GET /api/fincas/:id',
      crear_finca: 'POST /api/fincas',
    },
  });
});

// Monitoreo y recursos.
app.use('/health', healthRoutes);
app.use('/api/fincas', fincasRoutes);

// 404 y manejo de errores (siempre al final).
app.use(notFound);
app.use(errorHandler);

export default app;

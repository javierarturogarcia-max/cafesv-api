import { Router } from 'express';
import { listarFincas, obtenerFinca, crearFinca } from '../controllers/fincas.controller.js';

const router = Router();

router.get('/', listarFincas);
router.get('/:id', obtenerFinca);
router.post('/', crearFinca);

export default router;

const express = require('express');
const viajeController = require('../controllers/viaje.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const {
  crearViajeSchema,
  actualizarViajeSchema,
  cambiarEstadoViajeSchema,
} = require('../schemas/viaje.schema');

const router = express.Router();

router.get('/', viajeController.listar);
router.get('/:id', viajeController.obtenerPorId);
router.post('/', requireAuth, validate(crearViajeSchema), viajeController.crear);
router.patch('/:id', requireAuth, validate(actualizarViajeSchema), viajeController.actualizar);
router.patch('/:id/estado', requireAuth, validate(cambiarEstadoViajeSchema), viajeController.cambiarEstado);
router.delete('/:id', requireAuth, viajeController.eliminar);

module.exports = router;
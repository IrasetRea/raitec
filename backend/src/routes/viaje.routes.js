const express = require('express');
const viajeController = require('../controllers/viaje.controller');
const validate = require('../middlewares/validate');
const {
  crearViajeSchema,
  actualizarViajeSchema,
  cambiarEstadoViajeSchema,
} = require('../schemas/viaje.schema');

const router = express.Router();

router.get('/', viajeController.listar);
router.get('/:id', viajeController.obtenerPorId);
router.post('/', validate(crearViajeSchema), viajeController.crear);
router.patch('/:id', validate(actualizarViajeSchema), viajeController.actualizar);
router.patch('/:id/estado', validate(cambiarEstadoViajeSchema), viajeController.cambiarEstado);
router.delete('/:id', viajeController.eliminar);

module.exports = router;
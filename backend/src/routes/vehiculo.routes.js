const express = require('express');
const vehiculoController = require('../controllers/vehiculo.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const { crearVehiculoSchema, actualizarVehiculoSchema } = require('../schemas/vehiculo.schema');

const router = express.Router();

router.get('/', vehiculoController.listar);
router.get('/:id', vehiculoController.obtenerPorId);
router.post('/', requireAuth, validate(crearVehiculoSchema), vehiculoController.crear);
router.patch('/:id', requireAuth, validate(actualizarVehiculoSchema), vehiculoController.actualizar);
router.delete('/:id', requireAuth, vehiculoController.eliminar);

module.exports = router;
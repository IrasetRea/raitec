const express = require('express');
const vehiculoController = require('../controllers/vehiculo.controller');
const validate = require('../middlewares/validate');
const { crearVehiculoSchema, actualizarVehiculoSchema } = require('../schemas/vehiculo.schema');

const router = express.Router();

router.get('/', vehiculoController.listar);
router.get('/:id', vehiculoController.obtenerPorId);
router.post('/', validate(crearVehiculoSchema), vehiculoController.crear);
router.patch('/:id', validate(actualizarVehiculoSchema), vehiculoController.actualizar);
router.delete('/:id', vehiculoController.eliminar);

module.exports = router;
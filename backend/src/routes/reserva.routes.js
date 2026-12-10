const { Router } = require('express');
const reservaController = require('../controllers/reserva.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const { crearReservaSchema, actualizarReservaSchema } = require('../schemas/reserva.schema');

const router = Router();

router.get('/', reservaController.listar);
router.get('/:id', reservaController.obtenerPorId);
router.post('/', requireAuth, validate(crearReservaSchema), reservaController.crear);
router.patch('/:id', requireAuth, validate(actualizarReservaSchema), reservaController.actualizar);
router.delete('/:id', requireAuth, reservaController.eliminar);

module.exports = router;
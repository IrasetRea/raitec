const { Router } = require('express');
const calificacionController = require('../controllers/calificacion.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const {
  crearCalificacionSchema,
  actualizarCalificacionSchema,
} = require('../schemas/calificacion.schema');

const router = Router();

router.get('/', calificacionController.listar);
router.get('/:id', calificacionController.obtenerPorId);
router.post('/', requireAuth, validate(crearCalificacionSchema), calificacionController.crear);
router.patch('/:id', requireAuth, validate(actualizarCalificacionSchema), calificacionController.actualizar);
router.delete('/:id', requireAuth, calificacionController.eliminar);

module.exports = router;

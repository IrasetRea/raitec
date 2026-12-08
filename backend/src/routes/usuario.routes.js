const { Router } = require('express');
const usuarioController = require('../controllers/usuario.controller');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const { registroSchema } = require('../schemas/auth.schema');
const { actualizarUsuarioSchema } = require('../schemas/usuario.schema');

const router = Router();

router.get('/', usuarioController.listar);
router.get('/:id', usuarioController.obtenerPorId);
// Crear un usuario es lo mismo que registrarse
router.post('/', validate(registroSchema), authController.registrar);
router.patch('/:id', requireAuth, validate(actualizarUsuarioSchema), usuarioController.actualizar);
router.delete('/:id', requireAuth, usuarioController.eliminar);

module.exports = router;

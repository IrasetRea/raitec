const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/auth');
const { registroSchema, loginSchema } = require('../schemas/auth.schema');

const router = Router();

router.post('/registro', validate(registroSchema), authController.registrar);
router.post('/login', validate(loginSchema), authController.login);
router.get('/me', requireAuth, authController.perfil);

module.exports = router;

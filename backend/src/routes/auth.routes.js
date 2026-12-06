const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const { registroSchema, loginSchema } = require('../schemas/auth.schema');

const router = Router();

router.post('/registro', validate(registroSchema), authController.registrar);
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;

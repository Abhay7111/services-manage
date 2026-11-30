const express = require('express');
const authController = require('../controllers/auth.controller');
const authRouter = express.Router();
const authenticate = require('../middlewares/auth.middleware');

authRouter.post('/register', authController.register)
authRouter.post('/login', authController.login)
authRouter.get('/getme', authenticate, authController.GetMe)

module.exports = authRouter
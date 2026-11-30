const express = require('express');
const authController = require('../controllers/auth.controller');
const authRouter = express.Router()

authRouter.post('/register', authController.register)
authRouter.post('/login', authController.login)
// authRouter.get('/getme', authController.GetMe)

module.exports = authRouter
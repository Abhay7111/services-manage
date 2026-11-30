const express = require('express');
const authenticate = require('../middlewares/auth.middleware');
const authorizedRole = require('../middlewares/authorize.middleware');
const serviceController = require('../controllers/services.controller');

const servicesRouter = express.Router()

servicesRouter.post('/newservice', authenticate, authorizedRole('admin'), serviceController.newService)

module.exports = servicesRouter
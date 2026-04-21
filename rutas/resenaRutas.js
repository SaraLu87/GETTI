'use strict'

const express = require('express');
const router = express.Router();
const controller = require('../controladores/resenaControlador');

router.get('/', controller.getResenas);
router.get('/:id?', controller.getResena);
router.post('/crear', controller.saveResena);
router.put('/editar/:id?', controller.updateResena);
router.delete('/eliminar/:id?', controller.deleteResena);

module.exports = router;

'use strict'

const express = require('express');
const router = express.Router();
const controller = require('../controladores/usuarioControlador');

router.get('/', controller.getUsuarios);
router.get('/:id?', controller.getUsuario);
router.post('/crear', controller.saveUsuario);
router.put('/editar/:id?', controller.updateUsuario);
router.delete('/eliminar/:id?', controller.deleteUsuario);

module.exports = router;

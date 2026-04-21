'use strict'

const express = require('express');
const router = express.Router();
const controller = require('../controladores/establecimientoControlador');

router.get('/', controller.getEstablecimientos);
router.get('/:id?', controller.getEstablecimiento);
router.post('/crear', controller.saveEstablecimiento);
router.put('/editar/:id?', controller.updateEstablecimiento);
router.delete('/eliminar/:id?', controller.deleteEstablecimiento);

module.exports = router;

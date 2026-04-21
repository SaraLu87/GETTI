'use strict'

const express = require('express');
const app = express();

app.set('port', process.env.PORT || 3000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usuarioRutas = require('./rutas/usuarioRutas');
const establecimientoRutas = require('./rutas/establecimientoRutas');
const resenaRutas = require('./rutas/resenaRutas');

app.use('/api/usuarios', usuarioRutas);
app.use('/api/establecimientos', establecimientoRutas);
app.use('/api/resenas', resenaRutas);

module.exports = app;

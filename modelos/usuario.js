'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UsuarioSchema = Schema({
  nombre: String,
  correo: String,
  contrasena: String,
  rol: String,
  verificado: Boolean,
  activo: Boolean,
  fechaCreacion: Date
});

module.exports = mongoose.model('Usuario', UsuarioSchema, 'usuarios');

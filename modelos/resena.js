'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;
//relación resena - establecimiento
const ResenaSchema = Schema({
  establecimientoId: { type: Schema.Types.ObjectId, ref: 'Establecimiento' },
  usuarioId: { type: Schema.Types.ObjectId, ref: 'Usuario' },//usuario crea reseña
  comentario: String,
  calificacion: Number,
  activo: Boolean,
  fechaCreacion: Date
});

module.exports = mongoose.model('Resena', ResenaSchema, 'resenas');

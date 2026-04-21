'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EstablecimientoSchema = Schema({
  nombre: String,
  descripcion: String,
  tipo: String,
  tipoComida: String,
  direccion: String,
  horarioAtencion: String,
  ubicacion: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  },
  etiquetas: [String],
  promedioCalificacion: Number,
  cantidadResenas: Number, //emptresario - establec
  creadoPor: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  activo: Boolean,
  fechaCreacion: Date
});

module.exports = mongoose.model('Establecimiento', EstablecimientoSchema, 'establecimientos');

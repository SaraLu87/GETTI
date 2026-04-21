'use strict'

const Establecimiento = require('../modelos/establecimiento');

const controller = {
getEstablecimientos: (req, res) => {
  const { tipo, keyword } = req.query;

  let filtro = {};

  // filtro por tipo
  if (tipo) {
    filtro.tipo = { $regex: tipo, $options: 'i' };
  }

  // filtro por palabra clave
  if (keyword) {
    filtro.$or = [
      { nombre: { $regex: keyword, $options: 'i' } },
      { descripcion: { $regex: keyword, $options: 'i' } },
      { tipo: { $regex: keyword, $options: 'i' } },
      { tipoComida: { $regex: keyword, $options: 'i' } },
      { direccion: { $regex: keyword, $options: 'i' } },
      { etiquetas: { $regex: keyword, $options: 'i' } }
    ];
  }

  Establecimiento.find(filtro)
    .then(establecimientos => {
      res.status(200).json({ establecimientos });
    })
    .catch(err => {
      res.status(500).json({ mensaje: 'Error al obtener establecimientos', error: err });
    });
},

  getEstablecimiento: (req, res) => {
    const id = req.params.id;
    Establecimiento.findById(id)
      .then(establecimiento => {
        if (!establecimiento) return res.status(404).json({ mensaje: 'Establecimiento no encontrado' });
        res.status(200).json({ establecimiento });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al obtener establecimiento', error: err });
      });
  },

  saveEstablecimiento: (req, res) => {
    const establecimiento = new Establecimiento({
      nombre: req.body.nombre,
      descripcion: req.body.descripcion,
      tipo: req.body.tipo,
      tipoComida: req.body.tipoComida,
      direccion: req.body.direccion,
      horarioAtencion: req.body.horarioAtencion,
      ubicacion: req.body.ubicacion,
      promedioCalificacion: 0,
      cantidadResenas: 0,
      creadoPor: req.body.creadoPor,
      activo: true,
      fechaCreacion: new Date()
    });

    establecimiento.save()
      .then(est => {
        res.status(201).json({ mensaje: 'Establecimiento creado', establecimiento: est });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al crear establecimiento', error: err });
      });
  },

  updateEstablecimiento: (req, res) => {
  const id = req.params.id;

  Establecimiento.findByIdAndUpdate(
    id,
    { $set: req.body },//solo actualiza lo que envia
    { new: true }
  )
    .then(establecimiento => {
      if (!establecimiento) return res.status(404).json({ mensaje: 'Establecimiento no encontrado' });
      res.status(200).json({ mensaje: 'Establecimiento actualizado', establecimiento });
    })
    .catch(err => {
      res.status(500).json({ mensaje: 'Error al actualizar establecimiento', error: err });
    });
},

  deleteEstablecimiento: (req, res) => {
    const id = req.params.id;
    Establecimiento.findByIdAndDelete(id)
      .then(establecimiento => {
        if (!establecimiento) return res.status(404).json({ mensaje: 'Establecimiento no encontrado' });
        res.status(200).json({ mensaje: 'Establecimiento eliminado', establecimiento });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al eliminar establecimiento', error: err });
      });
  }
};

module.exports = controller;

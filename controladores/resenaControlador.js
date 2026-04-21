'use strict'

const Resena = require('../modelos/resena');

const Establecimiento = require('../modelos/establecimiento');

const controller = {
  getResenas: async (req, res) => {
  try {
    const nombre = req.query.nombre;

    let filtro = {};

    if (nombre) {
      const establecimientos = await Establecimiento.find({
        nombre: { $regex: new RegExp(nombre.trim(), 'i') }
      });

      const ids = establecimientos.map(e => e._id);

      filtro.establecimientoId = { $in: ids }; //in dentro de la lista
    }

    const resenas = await Resena.find(filtro)
      .populate('establecimientoId', 'nombre tipo direccion')
      .populate('usuarioId', 'nombre');

    res.status(200).json({ resenas });

  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener reseñas', error: err });
  }
},

  getResena: (req, res) => {
    const id = req.params.id;
    Resena.findById(id)
      .then(resena => {
        if (!resena) return res.status(404).json({ mensaje: 'Reseña no encontrada' });
        res.status(200).json({ resena });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al obtener reseña', error: err });
      });
  },

  saveResena: (req, res) => {
    const resena = new Resena({
      establecimientoId: req.body.establecimientoId,
      usuarioId: req.body.usuarioId,
      comentario: req.body.comentario,
      calificacion: req.body.calificacion,
      activo: true,
      fechaCreacion: new Date()
    });

    resena.save()
      .then(r => {
        res.status(201).json({ mensaje: 'Reseña creada', resena: r });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al crear reseña', error: err });
      });
  },

  updateResena: (req, res) => {
    const id = req.params.id;
    Resena.findByIdAndUpdate(id, req.body, { new: true })
      .then(resena => {
        if (!resena) return res.status(404).json({ mensaje: 'Reseña no encontrada' });
        res.status(200).json({ mensaje: 'Reseña actualizada', resena });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al actualizar reseña', error: err });
      });
  },

  deleteResena: (req, res) => {
    const id = req.params.id;
    Resena.findByIdAndDelete(id)
      .then(resena => {
        if (!resena) return res.status(404).json({ mensaje: 'Reseña no encontrada' });
        res.status(200).json({ mensaje: 'Reseña eliminada', resena });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al eliminar reseña', error: err });
      });
  }
};

module.exports = controller;

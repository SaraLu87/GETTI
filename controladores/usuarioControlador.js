'use strict'

const Usuario = require('../modelos/usuario');

const controller = {
  getUsuarios: (req, res) => {
    Usuario.find()
      .then(usuarios => {
        res.status(200).json({ usuarios });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al obtener usuarios', error: err });
      });
  },

  getUsuario: (req, res) => {
    const id = req.params.id;
    Usuario.findById(id)
      .then(usuario => {
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json({ usuario });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al obtener usuario', error: err });
      });
  },

  saveUsuario: (req, res) => {
    const usuario = new Usuario({
      nombre: req.body.nombre,
      correo: req.body.correo,
      contrasena: req.body.contrasena,
      rol: req.body.rol,
      verificado: req.body.verificado,
      activo: req.body.activo,
      fechaCreacion: new Date()
    });

    usuario.save()
      .then(usuarioGuardado => {
        res.status(201).json({ mensaje: 'Usuario creado', usuario: usuarioGuardado });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al crear usuario', error: err });
      });
  },

  updateUsuario: (req, res) => {
    const id = req.params.id;
    Usuario.findByIdAndUpdate(id, req.body, { new: true })
      .then(usuario => {
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json({ mensaje: 'Usuario actualizado', usuario });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al actualizar usuario', error: err });
      });
  },

  deleteUsuario: (req, res) => {
    const id = req.params.id;
    Usuario.findByIdAndDelete(id)
      .then(usuario => {
        if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.status(200).json({ mensaje: 'Usuario eliminado', usuario });
      })
      .catch(err => {
        res.status(500).json({ mensaje: 'Error al eliminar usuario', error: err });
      });
  }
};

module.exports = controller;

const Estado = require('../models/Estado');

// Crear estado (solo admin)
exports.crearEstado = async (req, res) => {
  try {
    const { nombre, descripcion, color } = req.body;

    const estadoExiste = await Estado.findOne({ nombre });
    if (estadoExiste) {
      return res.status(400).json({ mensaje: 'El estado ya existe' });
    }

    const nuevoEstado = new Estado({ nombre, descripcion, color });
    await nuevoEstado.save();

    res.status(201).json({
      mensaje: 'Estado creado exitosamente',
      estado: nuevoEstado
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear estado', error: error.message });
  }
};

// Obtener todos los estados
exports.obtenerEstados = async (req, res) => {
  try {
    const estados = await Estado.find();
    res.json(estados);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estados', error: error.message });
  }
};

// Obtener estado por ID
exports.obtenerEstado = async (req, res) => {
  try {
    const estado = await Estado.findById(req.params.id);
    if (!estado) {
      return res.status(404).json({ mensaje: 'Estado no encontrado' });
    }
    res.json(estado);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estado', error: error.message });
  }
};

// Actualizar estado (solo admin)
exports.actualizarEstado = async (req, res) => {
  try {
    const estado = await Estado.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!estado) {
      return res.status(404).json({ mensaje: 'Estado no encontrado' });
    }

    res.json({ mensaje: 'Estado actualizado', estado });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar estado', error: error.message });
  }
};

// Eliminar estado (solo admin)
exports.eliminarEstado = async (req, res) => {
  try {
    const estado = await Estado.findByIdAndDelete(req.params.id);
    if (!estado) {
      return res.status(404).json({ mensaje: 'Estado no encontrado' });
    }
    res.json({ mensaje: 'Estado eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar estado', error: error.message });
  }
};

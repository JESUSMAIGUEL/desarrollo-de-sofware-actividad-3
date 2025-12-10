const Tipo = require('../models/Tipo');

// Crear tipo (solo admin)
exports.crearTipo = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    const tipoExiste = await Tipo.findOne({ nombre });
    if (tipoExiste) {
      return res.status(400).json({ mensaje: 'El tipo ya existe' });
    }

    const nuevoTipo = new Tipo({ nombre, descripcion });
    await nuevoTipo.save();

    res.status(201).json({
      mensaje: 'Tipo creado exitosamente',
      tipo: nuevoTipo
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear tipo', error: error.message });
  }
};

// Obtener todos los tipos
exports.obtenerTipos = async (req, res) => {
  try {
    const tipos = await Tipo.find();
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener tipos', error: error.message });
  }
};

// Obtener tipo por ID
exports.obtenerTipo = async (req, res) => {
  try {
    const tipo = await Tipo.findById(req.params.id);
    if (!tipo) {
      return res.status(404).json({ mensaje: 'Tipo no encontrado' });
    }
    res.json(tipo);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener tipo', error: error.message });
  }
};

// Actualizar tipo (solo admin)
exports.actualizarTipo = async (req, res) => {
  try {
    const tipo = await Tipo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!tipo) {
      return res.status(404).json({ mensaje: 'Tipo no encontrado' });
    }

    res.json({ mensaje: 'Tipo actualizado', tipo });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar tipo', error: error.message });
  }
};

// Eliminar tipo (solo admin)
exports.eliminarTipo = async (req, res) => {
  try {
    const tipo = await Tipo.findByIdAndDelete(req.params.id);
    if (!tipo) {
      return res.status(404).json({ mensaje: 'Tipo no encontrado' });
    }
    res.json({ mensaje: 'Tipo eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar tipo', error: error.message });
  }
};

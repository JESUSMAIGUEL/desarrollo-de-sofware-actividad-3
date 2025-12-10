const Marca = require('../models/Marca');

// Crear marca (solo admin)
exports.crearMarca = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    const marcaExiste = await Marca.findOne({ nombre });
    if (marcaExiste) {
      return res.status(400).json({ mensaje: 'La marca ya existe' });
    }

    const nuevaMarca = new Marca({ nombre, descripcion });
    await nuevaMarca.save();

    res.status(201).json({
      mensaje: 'Marca creada exitosamente',
      marca: nuevaMarca
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear marca', error: error.message });
  }
};

// Obtener todas las marcas
exports.obtenerMarcas = async (req, res) => {
  try {
    const marcas = await Marca.find();
    res.json(marcas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener marcas', error: error.message });
  }
};

// Obtener marca por ID
exports.obtenerMarca = async (req, res) => {
  try {
    const marca = await Marca.findById(req.params.id);
    if (!marca) {
      return res.status(404).json({ mensaje: 'Marca no encontrada' });
    }
    res.json(marca);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener marca', error: error.message });
  }
};

// Actualizar marca (solo admin)
exports.actualizarMarca = async (req, res) => {
  try {
    const marca = await Marca.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!marca) {
      return res.status(404).json({ mensaje: 'Marca no encontrada' });
    }

    res.json({ mensaje: 'Marca actualizada', marca });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar marca', error: error.message });
  }
};

// Eliminar marca (solo admin)
exports.eliminarMarca = async (req, res) => {
  try {
    const marca = await Marca.findByIdAndDelete(req.params.id);
    if (!marca) {
      return res.status(404).json({ mensaje: 'Marca no encontrada' });
    }
    res.json({ mensaje: 'Marca eliminada' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar marca', error: error.message });
  }
};

const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  descripcion: String,
  precio: {
    type: Number,
    required: true
  },
  cantidad: {
    type: Number,
    default: 0
  },
  marca: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Marca'
  },
  tipo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tipo'
  },
  estado: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Estado'
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Producto', productoSchema);

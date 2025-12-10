const express = require('express');
const productoController = require('../controllers/productoController');
const { autenticar, autorizar } = require('../middleware/auth');

const router = express.Router();

// Crear producto (solo admin)
router.post(
  '/',
  autenticar,
  autorizar(['administrador']),
  productoController.crearProducto
);

// Obtener todos los productos (admin y docente)
router.get(
  '/',
  autenticar,
  autorizar(['administrador', 'docente']),
  productoController.obtenerProductos
);

// Obtener producto por ID (admin y docente)
router.get(
  '/:id',
  autenticar,
  autorizar(['administrador', 'docente']),
  productoController.obtenerProducto
);

// Actualizar producto (solo admin)
router.put(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  productoController.actualizarProducto
);

// Eliminar producto (solo admin)
router.delete(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  productoController.eliminarProducto
);

module.exports = router;

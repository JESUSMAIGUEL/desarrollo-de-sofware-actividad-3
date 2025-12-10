const express = require('express');
const marcaController = require('../controllers/marcaController');
const { autenticar, autorizar } = require('../middleware/auth');

const router = express.Router();

// Crear marca (solo admin)
router.post(
  '/',
  autenticar,
  autorizar(['administrador']),
  marcaController.crearMarca
);

// Obtener todas las marcas (admin y docente)
router.get(
  '/',
  autenticar,
  autorizar(['administrador', 'docente']),
  marcaController.obtenerMarcas
);

// Obtener marca por ID (admin y docente)
router.get(
  '/:id',
  autenticar,
  autorizar(['administrador', 'docente']),
  marcaController.obtenerMarca
);

// Actualizar marca (solo admin)
router.put(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  marcaController.actualizarMarca
);

// Eliminar marca (solo admin)
router.delete(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  marcaController.eliminarMarca
);

module.exports = router;

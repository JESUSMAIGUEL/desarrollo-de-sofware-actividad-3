const express = require('express');
const estadoController = require('../controllers/estadoController');
const { autenticar, autorizar } = require('../middleware/auth');

const router = express.Router();

// Crear estado (solo admin)
router.post(
  '/',
  autenticar,
  autorizar(['administrador']),
  estadoController.crearEstado
);

// Obtener todos los estados (admin y docente)
router.get(
  '/',
  autenticar,
  autorizar(['administrador', 'docente']),
  estadoController.obtenerEstados
);

// Obtener estado por ID (admin y docente)
router.get(
  '/:id',
  autenticar,
  autorizar(['administrador', 'docente']),
  estadoController.obtenerEstado
);

// Actualizar estado (solo admin)
router.put(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  estadoController.actualizarEstado
);

// Eliminar estado (solo admin)
router.delete(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  estadoController.eliminarEstado
);

module.exports = router;

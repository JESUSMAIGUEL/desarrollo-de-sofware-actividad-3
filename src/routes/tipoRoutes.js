const express = require('express');
const tipoController = require('../controllers/tipoController');
const { autenticar, autorizar } = require('../middleware/auth');

const router = express.Router();

// Crear tipo (solo admin)
router.post(
  '/',
  autenticar,
  autorizar(['administrador']),
  tipoController.crearTipo
);

// Obtener todos los tipos (admin y docente)
router.get(
  '/',
  autenticar,
  autorizar(['administrador', 'docente']),
  tipoController.obtenerTipos
);

// Obtener tipo por ID (admin y docente)
router.get(
  '/:id',
  autenticar,
  autorizar(['administrador', 'docente']),
  tipoController.obtenerTipo
);

// Actualizar tipo (solo admin)
router.put(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  tipoController.actualizarTipo
);

// Eliminar tipo (solo admin)
router.delete(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  tipoController.eliminarTipo
);

module.exports = router;

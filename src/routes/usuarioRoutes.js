const express = require('express');
const usuarioController = require('../controllers/usuarioController');
const { autenticar, autorizar } = require('../middleware/auth');

const router = express.Router();

// Login (sin autenticación)
router.post('/login', usuarioController.login);

// Crear usuario (solo admin)
router.post(
  '/',
  autenticar,
  autorizar(['administrador']),
  usuarioController.crearUsuario
);

// Obtener todos los usuarios (solo admin)
router.get(
  '/',
  autenticar,
  autorizar(['administrador']),
  usuarioController.obtenerUsuarios
);

// Obtener usuario por ID (solo admin)
router.get(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  usuarioController.obtenerUsuario
);

// Actualizar usuario (solo admin)
router.put(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  usuarioController.actualizarUsuario
);

// Eliminar usuario (solo admin)
router.delete(
  '/:id',
  autenticar,
  autorizar(['administrador']),
  usuarioController.eliminarUsuario
);

module.exports = router;

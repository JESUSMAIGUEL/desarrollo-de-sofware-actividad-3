require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Conectado a MongoDB'))
.catch(err => console.log('Error de conexión a MongoDB:', err));

// Rutas
app.use('/api/usuarios', require('./src/routes/usuarioRoutes'));
app.use('/api/productos', require('./src/routes/productoRoutes'));
app.use('/api/marcas', require('./src/routes/marcaRoutes'));
app.use('/api/tipos', require('./src/routes/tipoRoutes'));
app.use('/api/estados', require('./src/routes/estadoRoutes'));

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ mensaje: 'API funcionando correctamente' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});

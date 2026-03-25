// Módulo para trabajar con rutas de archivos del sistema
const path = require('path');

// Framework Express para crear el servidor
const express = require('express');

// Importa las rutas principales de la aplicación
const routes = require('./routes');

// Inicializa la aplicación Express
const app = express();

// Middleware para procesar datos enviados desde formularios (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: false }));

// Middleware para procesar datos en formato JSON (API REST)
app.use(express.json());

// Middleware para servir archivos estáticos (HTML, CSS, JS, imágenes)
// Apunta a la carpeta "public"
app.use(express.static(path.resolve(__dirname, '../public')));

// Usa las rutas definidas en ./routes
// Todas las peticiones que lleguen a "/" serán manejadas por ese archivo
app.use('/', routes);

// Middleware de manejo de errores global
// Captura cualquier error no controlado en la aplicación
app.use((err, req, res, next) => {
  
  // Muestra el error en consola (útil para debugging)
  console.error('Error no controlado:', err);

  // Si ya se enviaron headers al cliente, delega al siguiente middleware
  if (res.headersSent) {
    return next(err);
  }

  // Respuesta genérica al cliente (no exponer detalles internos)
  return res.status(500).json({
    mensaje: 'Error interno del servidor',
  });
});

// Exporta la app para ser usada en el archivo server.js
module.exports = app;
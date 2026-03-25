// Importa el framework Express
const express = require('express');

// Importa las rutas específicas del módulo de notas
const notasRoutes = require('./notas.routes');

// Crea una instancia del enrutador principal
const router = express.Router();

// Usa las rutas de notas
// Todas las rutas definidas en notas.routes se montan sobre "/"
// Ejemplo:
// - /notas
// - /insertar
// - /editar
router.use('/', notasRoutes);

// Exporta el router principal para ser usado en app.js
module.exports = router;
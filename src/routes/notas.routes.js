// Importa el framework Express para manejar rutas
const express = require('express');

// Importa el controlador de notas
// Aquí están las funciones que manejan la lógica de request/response
const notasController = require('../controllers/notas.controller');

// Crea una instancia del enrutador de Express
const router = express.Router();

// Ruta para crear una nueva nota
// Método: POST
// Endpoint: /insertar
// Llama a la función crearNota del controlador
router.post('/insertar', notasController.crearNota);

// Ruta para obtener todas las notas
// Método: GET
// Endpoint: /notas
// Llama a la función obtenerNotas del controlador
router.get('/notas', notasController.obtenerNotas);

// Ruta para editar una nota existente
// Método: POST (aunque aquí sería más correcto usar PUT o PATCH)
// Endpoint: /editar
// Llama a la función editarNota del controlador
router.post('/editar', notasController.editarNota);

// Exporta el router para ser usado en app.js
module.exports = router;